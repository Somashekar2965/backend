class IndexedDBSync {
  constructor() {
    this.dbName = 'JalSaathiOffline';
    this.version = 1;
  }

  async openDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
      
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains('pendingReports')) {
          db.createObjectStore('pendingReports', { keyPath: 'id', autoIncrement: true });
        }
      };
    });
  }

  async queueReport(reportData) {
    const db = await this.openDB();
    const tx = db.transaction('pendingReports', 'readwrite');
    const store = tx.objectStore('pendingReports');
    reportData.timestamp = Date.now();
    reportData.synced = false;
    
    return new Promise((resolve, reject) => {
      const request = store.add(reportData);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getPendingReports() {
    const db = await this.openDB();
    const tx = db.transaction('pendingReports', 'readonly');
    const store = tx.objectStore('pendingReports');
    
    return new Promise((resolve, reject) => {
      const request = store.getAll(IDBKeyRange.bound(0, Date.now()));
      request.onsuccess = () => resolve(request.result.filter(r => !r.synced));
      request.onerror = () => reject(request.error);
    });
  }

  async markSynced(reportId) {
    const db = await this.openDB();
    const tx = db.transaction('pendingReports', 'readwrite');
    const store = tx.objectStore('pendingReports');
    
    return new Promise((resolve, reject) => {
      const request = store.get(reportId);
      request.onsuccess = () => {
        const report = request.result;
        report.synced = true;
        report.syncedAt = Date.now();
        store.put(report);
        resolve();
      };
      request.onerror = () => reject(request.error);
    });
  }
}

module.exports = new IndexedDBSync();