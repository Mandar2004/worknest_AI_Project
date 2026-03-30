const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const supabase = require('../config/supabase');

// @route   POST /api/payment/create-payment-intent
// @desc    Create a payment intent
// @access  Private
router.post('/create-payment-intent', auth, async (req, res) => {
    try {
        const { amount, currency = 'usd' } = req.body;

        const paymentIntent = await stripe.paymentIntents.create({
            amount, // Amount in cents
            currency,
            metadata: { integration_check: 'accept_a_payment' },
        });

        res.json({ clientSecret: paymentIntent.client_secret });
    } catch (err) {
        console.error('Stripe Error:', err.message);
        res.status(500).json({ error: err.message });
    }
});

// @route   GET /api/payment/transactions
// @desc    Get user's transactions
// @access  Private
router.get('/transactions', auth, async (req, res) => {
    try {
        const { data: transactions, error } = await supabase
            .from('transactions')
            .select('*')
            .or(`buyer_id.eq.${req.user.id},seller_id.eq.${req.user.id}`)
            .order('created_at', { ascending: false });
            
        if (error) throw error;
        
        // Return dummy transactions if db empty for frontend demo purposes
        if (!transactions || transactions.length === 0) {
            return res.json([
                {
                    _id: "demo-tx-1",
                    item_ref: "demo-item-1",
                    amount: 450,
                    status: "pending",
                    escrow_status: "held",
                    created_at: new Date(Date.now() - 86400000).toISOString()
                }
            ]);
        }
        res.json(transactions.map(t => ({ ...t, _id: t.id })));
    } catch (err) {
        console.error('Fetch Tx Error:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// @route   POST /api/payment/release-escrow/:txnId
// @desc    Release escrow funds for a transaction
// @access  Private
router.post('/release-escrow/:txnId', auth, async (req, res) => {
    try {
        const txnId = req.params.txnId;
        
        // Handle demo transactions
        if (txnId.startsWith('demo-')) {
            return res.json({ msg: 'Escrow released successfully', status: 'released' });
        }

        const { data: transaction, error: getError } = await supabase
            .from('transactions')
            .select('*')
            .eq('id', txnId)
            .single();
            
        if (getError || !transaction) return res.status(404).json({ msg: 'Transaction not found' });

        // Verify user is buyer
        if (transaction.buyer_id !== req.user.id) {
            return res.status(401).json({ msg: 'Unauthorized to release these funds' });
        }

        if (transaction.escrow_status === 'released') {
            return res.status(400).json({ msg: 'Funds already released' });
        }

        const { data: updatedTransaction, error: updateError } = await supabase
            .from('transactions')
            .update({ 
                escrow_status: 'released',
                status: 'completed'
            })
            .eq('id', txnId)
            .select()
            .single();

        if (updateError) throw updateError;

        res.json({ msg: 'Escrow released successfully', transaction: { ...updatedTransaction, _id: updatedTransaction.id } });
    } catch (err) {
        console.error('Release Escrow Error:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
