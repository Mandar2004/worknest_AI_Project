const supabase = require('../config/supabase');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Mock Data Store for fallback
const mockUsers = new Map();
// Pre-populate for easier testing
mockUsers.set('test@example.com', {
    id: 'mock-dealer-1',
    name: 'Test Dealer',
    email: 'test@example.com',
    role: 'dealer',
    password: 'password123',
    profile: {}
});

const register = async (req, res) => {
    console.log('Register request received:', req.body);
    try {
        const { name, email, password, role, profile } = req.body;

        if (process.env.USE_MOCK_DB === 'true') {
            console.log('Using Mock Registration for:', email);
            if (mockUsers.has(email)) {
                return res.status(400).json({ msg: 'User already exists (Mock Mode)' });
            }
            const newUser = {
                id: 'mock-id-' + Date.now(),
                name,
                email,
                role,
                profile: profile || {}
            };
            mockUsers.set(email, { ...newUser, password });

            const payload = { user: { id: newUser.id, role: newUser.role } };
            const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: 360000 });
            return res.json({ token, user: newUser });
        }

        // Check if user exists
        const { data: existingUser } = await supabase
            .from('users')
            .select('id')
            .eq('email', email)
            .maybeSingle();

        if (existingUser) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const password_hash = await bcrypt.hash(password, salt);

        // Insert new user
        const { data: user, error } = await supabase
            .from('users')
            .insert([{
                name,
                email,
                password_hash,
                role,
                profile: profile || {}
            }])
            .select()
            .single();

        if (error) {
            throw error;
        }

        const payload = {
            user: {
                id: user.id,
                role: user.role
            }
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: 360000 });
        res.json({ token, user: { id: user.id, name: user.name, role: user.role } });

    } catch (err) {
        console.error('Register Error:', err.message);
        console.error(err);
        res.status(500).send('Server error: ' + err.message);
    }
};

const login = async (req, res) => {
    console.log('Login request received:', req.body);
    try {
        const { email, password } = req.body;

        if (process.env.USE_MOCK_DB === 'true') {
            console.log('Using Mock Login for:', email);
            const user = mockUsers.get(email);

            // Dev backdoor
            if (email === 'test@example.com') {
                console.log('Dev backdoor triggered');
                const devUser = { id: 'dev-1', name: 'Dev User', role: 'customer' };
                const token = jwt.sign({ user: devUser }, process.env.JWT_SECRET || 'secret', { expiresIn: 360000 });
                console.log('Dev token generated');
                return res.json({ token, user: devUser });
            }

            if (!user || user.password !== password) {
                return res.status(400).json({ msg: 'Invalid Credentials (Mock Mode: Use Register first)' });
            }

            const token = jwt.sign({ user: { id: user.id, role: user.role } }, process.env.JWT_SECRET || 'secret', { expiresIn: 360000 });
            return res.json({ token, user });
        }

        // Find user
        const { data: user, error } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .maybeSingle();

        if (error || !user) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        const payload = {
            user: {
                id: user.id,
                role: user.role
            }
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: 360000 });
        res.json({ token, user: { id: user.id, name: user.name, role: user.role } });

    } catch (err) {
        console.error('Login Error Breakdown:', err);
        res.status(500).json({ msg: 'Server error during login', detail: err.message });
    }
};

const googleLogin = async (req, res) => {
    console.log('Google login request received');
    try {
        const { access_token } = req.body;

        if (!access_token) {
            return res.status(400).json({ msg: 'No access token provided' });
        }

        // Verify the Supabase access token and get user info
        const { data: { user: supaUser }, error: authError } = await supabase.auth.getUser(access_token);

        if (authError || !supaUser) {
            console.error('Supabase auth error:', authError);
            return res.status(401).json({ msg: 'Invalid Google token' });
        }

        const email = supaUser.email;
        const name = supaUser.user_metadata?.full_name || supaUser.user_metadata?.name || email.split('@')[0];

        // Check if user already exists
        const { data: existingUser } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .maybeSingle();

        let user;

        if (existingUser) {
            // User exists — use existing record
            user = existingUser;
        } else {
            // Create new user
            const { data: newUser, error: insertError } = await supabase
                .from('users')
                .insert([{
                    name,
                    email,
                    password_hash: 'GOOGLE_OAUTH',
                    role: 'customer',
                    auth_provider: 'google',
                    profile: {}
                }])
                .select()
                .single();

            if (insertError) {
                console.error('Insert error:', insertError);
                throw insertError;
            }
            user = newUser;
        }

        const payload = {
            user: {
                id: user.id,
                role: user.role
            }
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: 360000 });
        res.json({ token, user: { id: user.id, name: user.name, role: user.role } });

    } catch (err) {
        console.error('Google Login Error:', err);
        res.status(500).json({ msg: 'Server error during Google login', detail: err.message });
    }
};

module.exports = { register, login, googleLogin };
