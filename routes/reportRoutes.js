const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

// Test route
router.get('/', (req, res) => {
    res.send('Report route working');
});

// Get all reports
router.get('/all', (req, res) => {
    res.json({
        message: 'All reports fetched successfully',
        reports: []
    });
});

// Submit report
router.post('/submit', (req, res) => {
    res.json({
        message: 'Report submitted successfully',
        reportData: req.body
    });
});

module.exports = router;