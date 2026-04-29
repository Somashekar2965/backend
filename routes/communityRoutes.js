const express = require('express');
const router = express.Router();
const communityController = require('../controllers/communityController');

router.get('/', communityController.getCommunityDashboard);
router.get('/leaderboard', communityController.getLeaderboard);

module.exports = router;