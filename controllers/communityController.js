exports.getCommunityDashboard = (req, res) => {
    res.json({
        message: 'Community dashboard working successfully',
        totalWaterSaved: 0,
        totalWasteReduced: 0,
        ecoScore: 100
    });
};

exports.getLeaderboard = (req, res) => {
    res.json({
        message: 'Community leaderboard working successfully',
        leaderboard: []
    });
};