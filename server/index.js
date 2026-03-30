require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware - Allow requests from frontend (Vercel) + localhost dev
const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:3000',
    process.env.CLIENT_URL, // Set this to your Vercel URL in production
].filter(Boolean);

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (e.g., mobile apps, Postman)
        if (!origin) return callback(null, true);
        if (allowedOrigins.indexOf(origin) !== -1 || allowedOrigins.includes('*')) {
            return callback(null, true);
        }
        return callback(new Error('CORS: Origin not allowed'));
    },
    credentials: true,
}));
app.use(express.json());

// Request logger
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/verify', require('./routes/verificationRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/payment', require('./routes/paymentRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/jobs', require('./routes/jobRoutes'));
app.use('/api/portfolio', require('./routes/portfolioRoutes'));

app.get('/', (req, res) => {
    res.send('WorkNest API is running...');
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('Global Error Handler Caught:', err);
    res.status(500).json({ msg: 'Server Failure', error: err.message });
});

// Initialization
try {
    const supabase = require('./config/supabase');
    global.dbConnected = true;
    console.log('Supabase Initialized');
} catch (err) {
    console.log('Supabase Error:', err.message);
    console.log('Falling back to In-Memory Mock Mode');
    global.dbConnected = false;
}

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
