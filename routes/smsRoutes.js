const express = require('express');
const router = express.Router();
const smsController = require('../controllers/smsController');
const { smsLimiter } = require('../middleware/rateLimiter');

/**
 * SMS Webhooks + Bulk Send
 */
router.post('/webhook', smsLimiter, smsController.handleIncomingSMS);
router.post('/send-nudge', smsLimiter, smsController.sendBulkNudge);
router.post('/status', smsController.smsStatusCallback);

module.exports = router;