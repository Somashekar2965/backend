const express = require('express');
const router = express.Router();

// Test route
router.get('/', (req, res) => {
    res.send('Auth route working');
});

router.post('/login', (req, res) => {
    res.json({
        message: 'Login endpoint working',
        data: req.body
    });
});

router.post('/signup', (req, res) => {
    res.json({
        message: 'Signup endpoint working',
        data: req.body
    });
});

module.exports = router;