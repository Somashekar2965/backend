const { db } = require('../firebaseAdmin');

const SyncQueue = {
  addPending: async (deviceId, reportData) => {
    await db.collection('syncQueue').add({
      deviceId,
      reportData,
      synced: false,
      attempts: 0,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
  },

  markSynced: async (docId) => {
    await db.collection('syncQueue').doc(docId).update({
      synced: true,
      syncedAt: admin.firestore.FieldValue.serverTimestamp()
    });
  }
};

module.exports = SyncQueue;