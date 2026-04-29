const { db } = require('../firebaseAdmin');

const Report = {
  create: async (data) => {
    const reportRef = db.collection('reports').doc();
    const report = {
      id: reportRef.id,
      userId: data.userId,
      communityId: data.communityId,
      resourceType: data.resourceType,
      quantity: data.quantity,
      wasteType: data.wasteType || 'normal',
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
      synced: true
    };
    
    await reportRef.set(report);
    return report;
  },

  findByUser: async (userId) => {
    const snapshot = await db.collection('reports')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'desc')
      .limit(50)
      .get();
    
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  findByCommunity: async (communityId) => {
    const snapshot = await db.collection('reports')
      .where('communityId', '==', communityId)
      .orderBy('timestamp', 'desc')
      .limit(100)
      .get();
    
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
};

module.exports = Report;