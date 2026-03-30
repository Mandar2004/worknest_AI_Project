const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const auth = require('../middleware/auth');
const multer = require('multer');
const { storage } = require('../config/cloudinary');
const upload = multer({ storage });

// Public routes
const aiController = require('../controllers/aiController');

// ... (existing imports)

// Public routes
router.get('/', productController.getProducts);
router.get('/:id', productController.getProductById);

// AI Routes
router.post('/summary', auth, aiController.generateReviewSummary);

// Protected routes (Create listing)
// Expecting a single file upload with field name 'image'
router.post('/', auth, upload.single('image'), productController.createProduct);

// Review Routes
router.post('/:id/reviews', auth, productController.addReview);
router.get('/:id/reviews', productController.getReviews);

module.exports = router;
