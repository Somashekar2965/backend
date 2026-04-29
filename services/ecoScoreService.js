const { RESOURCE_WEIGHTS } = require('../config/constants');
const { db } = require('../firebaseAdmin');
const ecoScoreCalculator = require('../utils/ecoScoreCalculator');

class EcoScoreService {
  async updateUserScore(userId, resourceType, quantity) {
    const userRef = db.collection('scores').doc(userId);
    const userDoc = await userRef.get();
    
    const currentScore = userDoc.exists ? userDoc.data().dailyScore || 0 : 0;
    const weight = RESOURCE_WEIGHTS[resourceType];
    const scoreChange = ecoScoreCalculator.calculateScore(weight, quantity);
    
    const newScore = Math.max(0, currentScore + scoreChange);
    
    await userRef.set({
      userId,
      dailyScore: newScore,
      lastUpdated: admin.firestore.FieldValue.serverTimestamp(),
      [resourceType]: (userDoc.data()?.[resourceType] || 0) + quantity
    }, { merge: true });
  }

  async getCommunityScore(communityId) {
    const snapshot = await db.collection('scores')
      .where('communityId', '==', communityId)
      .get();
    
    let totalScore = 0;
    const resourceTotals = { water: 0, electricity: 0, waste: 0 };
    
    snapshot.docs.forEach(doc => {
      const data = doc.data();
      totalScore += data.dailyScore || 0;
      
      Object.keys(resourceTotals).forEach(resource => {
        resourceTotals[resource] += data[resource] || 0;
      });
    });
    
    return { totalScore, resourceTotals, memberCount: snapshot.size };
  }
}

module.exports = new EcoScoreService();