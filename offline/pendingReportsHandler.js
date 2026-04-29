const syncService = require('../services/syncService');
const IndexedDBSync = require('./indexedDBSync');

class PendingReportsHandler {
  static async syncAllPending(deviceId = 'default') {
    try {
      // Get pending from IndexedDB
      const pendingReports = await IndexedDBSync.getPendingReports();
      
      for (const report of pendingReports) {
        try {
          // Sync with backend
          await syncService.queueReport(deviceId, report);
          await IndexedDBSync.markSynced(report.id);
          console.log(`✅ Synced report ${report.id}`);
        } catch (error) {
          console.error(`❌ Failed to sync report ${report.id}:`, error);
        }
      }
    } catch (error) {
      console.error('Sync failed:', error);
    }
  }

  static async handleOfflineReport(reportData) {
    await IndexedDBSync.queueReport(reportData);
    console.log('📱 Report queued for sync');
  }
}

module.exports = PendingReportsHandler;