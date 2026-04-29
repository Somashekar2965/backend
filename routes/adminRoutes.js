const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { adminMiddleware } = require('../middleware/authMiddleware');

/**
 * Admin Dashboard Routes
 * Global stats + resets
 */
router.get('/stats', adminMiddleware, adminController.getGlobalStats);
router.get('/communities', adminMiddleware, adminController.listCommunities);
router.post('/community/:id/reset', adminMiddleware, adminController.resetCommunity);
router.get('/ivr-calls', adminMiddleware, adminController.getIVRStats);
router.post('/broadcast', adminMiddleware, adminController.broadcastMessage);

module.exports = router;