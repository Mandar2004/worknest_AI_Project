const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const supabase = require('../config/supabase');
const multer = require('multer');
const { storage } = require('../config/cloudinary');
const upload = multer({ storage });

// @route   POST api/users/verification-request
// @desc    Upload verification document
// @access  Private
router.post('/verification-request', auth, upload.single('document'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ msg: 'No file uploaded' });
        }

        const { data: user, error: fetchError } = await supabase
            .from('users')
            .select('verification_documents')
            .eq('id', req.user.id)
            .single();

        if (fetchError || !user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        const updatedDocs = user.verification_documents ? [...user.verification_documents, req.file.path] : [req.file.path];

        const { data: updatedUser, error: updateError } = await supabase
            .from('users')
            .update({ 
                verification_documents: updatedDocs,
                verification_status: 'pending' 
            })
            .eq('id', req.user.id)
            .select('verification_status, verification_documents')
            .single();

        if (updateError) throw updateError;

        res.json({ 
            msg: 'Verification request submitted', 
            verificationStatus: updatedUser.verification_status, 
            documents: updatedUser.verification_documents 
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/users/me
// @desc    Get current user profile
// @access  Private
router.get('/me', auth, async (req, res) => {
    try {
        if (process.env.USE_MOCK_DB === 'true') {
            return res.json({
                _id: req.user.id,
                name: 'Mock User', 
                email: 'mock@example.com',
                role: req.user.role,
                isVerified: false,
                verificationStatus: 'none'
            });
        }

        const { data: user, error } = await supabase
            .from('users')
            .select('id, name, email, role, profile, is_verified, verification_documents, verification_status, created_at')
            .eq('id', req.user.id)
            .single();

        if (error) throw error;
        
        // Front-end formatting mapping
        const mappedUser = {
            ...user,
            _id: user.id,
            isVerified: user.is_verified,
            verificationStatus: user.verification_status,
            verificationDocuments: user.verification_documents
        };

        res.json(mappedUser);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
