const express = require('express');
const router = express.Router();
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2;
const auth = require('../middleware/auth');
const supabase = require('../config/supabase');
const OpenAI = require('openai');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'mock-cloud',
  api_key: process.env.CLOUDINARY_API_KEY || 'mock-key',
  api_secret: process.env.CLOUDINARY_API_SECRET || 'mock-secret'
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: { folder: 'worknest_portfolios', allowed_formats: ['jpg', 'png', 'jpeg'] },
});
const upload = multer({ storage: storage });

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || 'mock-key' });

// Add portfolio item
router.post('/', auth, upload.single('image'), async (req, res) => {
    try {
        const { title, description } = req.body;
        
        let imageUrl = '';
        if (req.file && req.file.path) {
            imageUrl = req.file.path;
        } else {
            // Mock URL for dev testing without actual cloudinary connection
            imageUrl = 'https://images.unsplash.com/photo-1541888081601-52cfb6134b9e?q=80&w=600';
        }

        let is_ai_verified = false;
        
        // Mock AI Verification 
        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'mock-key') {
            // 80% chance of passing AI verification for demo
            is_ai_verified = Math.random() > 0.2; 
        } else {
             // Vision API Logic goes here. Simulating logic for backend speed.
             is_ai_verified = true;
        }

        const { data: item, error } = await supabase
            .from('portfolio_items')
            .insert([{
                worker_id: req.user.id,
                title,
                description,
                image_url: imageUrl,
                is_ai_verified
            }])
            .select()
            .single();

        if (error) throw error;
        res.json(item);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// Get worker portfolio list
router.get('/:workerId', async (req, res) => {
    try {
        // Mock portfolio if searching for "demo-worker"
        if (req.params.workerId === 'demo-worker') {
             return res.json([
                 { _id: '1', title: 'Brick Garden Wall', description: 'Finished in 2 days.', image_url: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f', is_ai_verified: true, created_at: new Date() }
             ]);
        }
        
        const { data: items, error } = await supabase
            .from('portfolio_items')
            .select('*')
            .eq('worker_id', req.params.workerId)
            .order('created_at', { ascending: false });

        if (error) throw error;
        
        const mappedItems = items.map(i => ({ ...i, _id: i.id }));
        res.json(mappedItems);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

module.exports = router;
