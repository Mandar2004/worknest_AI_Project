const express = require('express');
const router = express.Router();
const multer = require('multer');
const verificationController = require('../controllers/verificationController');
const auth = require('../middleware/auth'); // Assuming you have an auth middleware, if not, remove or create dummy

// Multer setup for memory storage (direct buffer transfer to AI service)
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Route: POST /api/verify
// Desc: Verify product image
// Access: Public (or Private if you want to restrict)
router.post('/', upload.single('image'), verificationController.verifyProduct);

module.exports = router;
