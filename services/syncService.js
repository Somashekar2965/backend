const { db } = require('../firebaseAdmin');
const Report = require('../models/Report');

class SyncService {
  async syncPendingReports(deviceId) {
    const pendingSnapshot = await db.collection('syncQueue')
      .where('deviceId', '==', deviceId)
      .where('synced', '==', false)
      .get();

    const batch = db.batch();
    const syncedReports = [];

    for (const doc of pendingSnapshot.docs) {
      const data = doc.data();
      const report = await Report.create(data.reportData);
      syncedReports.push(report);

      // Mark as synced
      batch.update(doc.ref, { 
        synced: true, 
        syncedAt: admin.firestore.FieldValue.serverTimestamp() 
      });
    }

    await batch.commit();
    return syncedReports;
  }

  async queueReport(deviceId, reportData) {
    await db.collection('syncQueue').add({
      deviceId,
      reportData,
      synced: false,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
  }
}

module.exports = new SyncService();