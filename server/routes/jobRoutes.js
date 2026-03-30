const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const supabase = require('../config/supabase');

// Create a new job (Customer)
router.post('/', auth, async (req, res) => {
    try {
        const { title, description, budget, location } = req.body;
        
        const { data: job, error } = await supabase
            .from('jobs')
            .insert([{ customer_id: req.user.id, title, description, budget, location }])
            .select()
            .single();
            
        if (error) throw error;
        res.json(job);
    } catch (err) {
        console.error('Job Create Error:', err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// Get all open jobs (Workers)
router.get('/', async (req, res) => {
    try {
        const { data: jobs, error } = await supabase
            .from('jobs')
            .select(`*, customer:customer_id (name)`)
            .eq('status', 'open')
            .order('created_at', { ascending: false });

        if (error) throw error;

        // Demo
        if (!jobs || jobs.length === 0) {
            return res.json([
                { 
                    _id: 'demo-job-1', 
                    title: 'Need a Bricklayer for Garden Wall', 
                    description: 'Small garden wall roughly 15ft long and 4ft high. I have the bricks.', 
                    budget: 800, 
                    location: 'Brooklyn, NY', 
                    status: 'open',
                    customer_id: { name: 'Alice Smith' },
                    created_at: new Date() 
                }
            ]);
        }
        res.json(jobs);
    } catch (err) {
        console.error('Job Get Error:', err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// Submit a bid (Worker)
router.post('/:jobId/bids', auth, async (req, res) => {
    try {
        const { amount, proposal, estimated_days } = req.body;
        
        if (req.params.jobId.startsWith('demo-')) {
            return res.json({ msg: 'Bid submitted' });
        }

        const { data: bid, error } = await supabase
            .from('bids')
            .insert([{
                job_id: req.params.jobId,
                worker_id: req.user.id,
                amount,
                proposal,
                estimated_days
            }])
            .select()
            .single();

        if (error) throw error;
        res.json(bid);
    } catch (err) {
        console.error('Bid Submit Error:', err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// Get bids for a job (Customer)
router.get('/:jobId/bids', auth, async (req, res) => {
    try {
        if (req.params.jobId.startsWith('demo-')) {
             return res.json([
                 { _id: 'demo-bid-1', amount: 750, proposal: 'I have 10 years of experience laying bricks.', estimated_days: 2, worker_id: { name: 'Bob Constructor' }, created_at: new Date() }
             ]);
        }
        
        const { data: bids, error } = await supabase
            .from('bids')
            .select(`*, worker:worker_id (name)`)
            .eq('job_id', req.params.jobId);
            
        if (error) throw error;
        
        const mappedBids = bids.map(b => ({
            ...b,
            worker_id: b.worker // map to original format structurally
        }));
        
        res.json(mappedBids);
    } catch (err) {
        console.error('Bids Get Error:', err);
        res.status(500).json({ error: 'Server Error' });
    }
});

module.exports = router;
