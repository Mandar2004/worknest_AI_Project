const axios = require('axios');
const supabase = require('../config/supabase');
const FormData = require('form-data');
const fs = require('fs');

// Environment variable for AI Service URL
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:5001';

exports.verifyProduct = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ msg: 'No image file uploaded' });
        }

        const user_id = req.user ? req.user.id : null; 
        const { serial_number } = req.body;

        // 1. Prepare data for AI Service
        const formData = new FormData();
        formData.append('image', req.file.buffer, req.file.originalname);
        if (serial_number) formData.append('serial_number', serial_number);

        // 2. Call AI Service
        const aiResponse = await axios.post(`${AI_SERVICE_URL}/verify`, formData, {
            headers: {
                ...formData.getHeaders()
            }
        });

        const { trust_score, verdict, details, model_version } = aiResponse.data;

        // 3. Log to Database
        const { data: newLog, error } = await supabase
            .from('verification_logs')
            .insert([{
                user_id: user_id,
                image_reference: req.file.originalname,
                trust_score,
                verdict,
                details,
                meta: { model_version, serial_number }
            }])
            .select()
            .single();
            
        if (error) throw error;

        // 4. Respond to Client
        res.json({
            success: true,
            trust_score,
            verdict,
            details,
            log_id: newLog.id
        });

    } catch (err) {
        console.error('Verification Error:', err.message);
        if (err.response) {
            console.error('AI Service Response:', err.response.data);
            return res.status(502).json({ msg: 'AI Service Error', error: err.response.data });
        }
        res.status(500).json({ msg: 'Server Error', error: err.message });
    }
};
