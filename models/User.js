const { db, admin } = require('../firebaseAdmin');

const User = {
  findByPhone: async (phoneNumber) => {
    const snapshot = await db.collection('users')
      .where('phoneNumber', '==', phoneNumber)
      .limit(1)
      .get();
    
    if (snapshot.empty) return null;
    return snapshot.docs[0].data();
  },

  updateScore: async (userId, score) => {
    await db.collection('users').doc(userId).update({
      ecoScore: score,
      lastScoreUpdate: admin.firestore.FieldValue.serverTimestamp()
    });
  }
};

module.exports = User;