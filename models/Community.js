const { db, admin } = require('../firebaseAdmin');

const Community = {
  findById: async (communityId) => {
    const doc = await db.collection('communities').doc(communityId).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() };
  },

  updateStats: async (communityId, stats) => {
    await db.collection('communities').doc(communityId).update({
      ...stats,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });
  },

  create: async (data) => {
    const communityRef = db.collection('communities').doc();
    const community = {
      id: communityRef.id,
      name: data.name,
      location: data.location,
      members: 0,
      waterTotal: 0,
      electricityTotal: 0,
      wasteTotal: 0,
      totalReports: 0,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    };
    
    await communityRef.set(community);
    return community;
  },

  incrementMember: async (communityId) => {
    await db.collection('communities').doc(communityId).update({
      members: admin.firestore.FieldValue.increment(1)
    });
  }
};

module.exports = Community;