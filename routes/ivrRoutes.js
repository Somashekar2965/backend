const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/authMiddleware');
const communityController = require('../controllers/communityController');
const { apiLimiter } = require('../middleware/rateLimiter');

/**
 * Community Dashboard Routes
 */
router.get('/:id', communityController.getCommunityStats);
router.get('/:id/leaderboard', communityController.getLeaderboard);
router.get('/:id/trends', communityController.getTrends);
router.post('/:id/nudge', authMiddleware, apiLimiter, communityController.sendNudge);
router.get('/:id/members', communityController.getMembers);

module.exports = router;