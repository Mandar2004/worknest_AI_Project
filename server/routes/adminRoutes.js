const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/adminMiddleware');
const supabase = require('../config/supabase');

// @route   GET /api/admin/stats
// @desc    Get dashboard statistics
// @access  Private/Admin
router.get('/stats', [auth, admin], async (req, res) => {
    try {
        const [{ count: totalUsers }, { count: customerCount }, { count: workerCount }, { count: verifications }] = await Promise.all([
            supabase.from('users').select('*', { count: 'exact', head: true }),
            supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'customer'),
            supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'worker'),
            supabase.from('verification_logs').select('*', { count: 'exact', head: true })
        ]);

        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        
        const { data: recentLogs, error: trendError } = await supabase
            .from('verification_logs')
            .select('request_timestamp')
            .gte('request_timestamp', sevenDaysAgo.toISOString());
            
        if (trendError) throw trendError;
        
        const trendMap = {};
        recentLogs.forEach(log => {
            const dateStr = new Date(log.request_timestamp).toISOString().split('T')[0];
            trendMap[dateStr] = (trendMap[dateStr] || 0) + 1;
        });
        
        const verificationTrend = Object.keys(trendMap).sort().reverse().slice(0, 7).map(date => ({
            _id: date,
            count: trendMap[date]
        }));

        res.json({
            users: { total: totalUsers || 0, customers: customerCount || 0, workers: workerCount || 0 },
            verifications: { total: verifications || 0, trend: verificationTrend }
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/admin/users
// @desc    Get all users
// @access  Private/Admin
router.get('/users', [auth, admin], async (req, res) => {
    try {
        const { data: users, error } = await supabase
            .from('users')
            .select('id, name, email, role, profile, is_verified, verification_documents, verification_status, created_at')
            .order('created_at', { ascending: false });
            
        if (error) throw error;
        
        // Front-end formatting expectation mapping
        const mappedUsers = users.map(u => ({
            ...u,
            _id: u.id,
            isVerified: u.is_verified,
            verificationStatus: u.verification_status,
            verificationDocuments: u.verification_documents
        }));
        
        res.json(mappedUsers);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/admin/verifications
// @desc    Get all verification logs
// @access  Private/Admin
router.get('/verifications', [auth, admin], async (req, res) => {
    try {
        const { data: logs, error } = await supabase
            .from('verification_logs')
            .select(`*, user_id (name, email)`)
            .order('request_timestamp', { ascending: false });

        if (error) throw error;
        res.json(logs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/admin/pending-verifications
// @desc    Get users with pending verification
// @access  Private/Admin
router.get('/pending-verifications', [auth, admin], async (req, res) => {
    try {
        const { data: users, error } = await supabase
            .from('users')
            .select('id, name, email, verification_documents, verification_status')
            .eq('verification_status', 'pending');

        if (error) throw error;
        res.json(users);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/admin/verify-user/:id
// @desc    Approve or Reject verification
// @access  Private/Admin
router.put('/verify-user/:id', [auth, admin], async (req, res) => {
    try {
        const { status } = req.body; // 'approved' or 'rejected'
        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ msg: 'Invalid status' });
        }

        const { data: user, error } = await supabase
            .from('users')
            .update({ 
                verification_status: status, 
                is_verified: status === 'approved' 
            })
            .eq('id', req.params.id)
            .select()
            .single();

        if (error || !user) {
            return res.status(404).json({ msg: 'User not found or error occurred' });
        }

        res.json({ msg: `User verification ${status}`, user });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
