const getCommunityStats = async () => {
    return {
        totalWaterSaved: 1200,
        totalWasteReduced: 450,
        totalEnergySaved: 800,
        ecoScore: 87
    };
};

const getLeaderboardData = async () => {
    return [
        { community: 'Zone A', score: 92 },
        { community: 'Zone B', score: 88 },
        { community: 'Zone C', score: 81 }
    ];
};

module.exports = {
    getCommunityStats,
    getLeaderboardData
};