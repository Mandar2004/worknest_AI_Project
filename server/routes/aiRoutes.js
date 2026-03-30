const express = require('express');
const router = express.Router();
const { estimateProject } = require('../controllers/aiController');

router.post('/estimator', estimateProject);

module.exports = router;
