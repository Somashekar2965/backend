const { db, admin } = require('../firebaseAdmin');

const Score = {
  createOrUpdate: async (userId, communityId, scoreData) => {
    await db.collection('scores').doc(userId).set({
      userId,
      communityId,
      dailyScore: scoreData.dailyScore,
      weeklyScore: scoreData.weeklyScore,
      water: scoreData.water || 0,
      electricity: scoreData.electricity || 0,
      waste: scoreData.waste || 0,
      lastUpdated: admin.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  },

  getByCommunity: async (communityId) => {
    const snapshot = await db.collection('scores')
      .where('communityId', '==', communityId)
      .get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
};

module.exports = Score;