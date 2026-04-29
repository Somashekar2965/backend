const { db } = require('../firebaseAdmin');

class AnalyticsService {
  async calculateTrend(communityId, days = 7) {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    const snapshot = await db.collection('reports')
      .where('communityId', '==', communityId)
      .where('timestamp', '>=', cutoffDate)
      .orderBy('timestamp')
      .get();

    const dailyData = {};
    snapshot.docs.forEach(doc => {
      const data = doc.data();
      const date = data.timestamp.toDate().toDateString();
      if (!dailyData[date]) dailyData[date] = { water: 0, electricity: 0, waste: 0 };
      
      dailyData[date][data.resourceType] += data.quantity;
    });

    return Object.entries(dailyData).map(([date, metrics]) => ({
      date,
      ...metrics,
      total: Object.values(metrics).reduce((a, b) => a + b, 0)
    }));
  }

  async getCommunityInsights(communityId) {
    const [reportsSnapshot, communitySnapshot] = await Promise.all([
      db.collection('reports').where('communityId', '==', communityId).get(),
      db.collection('communities').doc(communityId).get()
    ]);

    const community = communitySnapshot.data();
    const reports = reportsSnapshot.docs.map(doc => doc.data());

    const waterReports = reports.filter(r => r.resourceType === 'water');
    const avgWaterPerReport = waterReports.length ? 
      waterReports.reduce((sum, r) => sum + r.quantity, 0) / waterReports.length : 0;

    return {
      totalReports: reports.length,
      avgReportsPerMember: reports.length / community.members,
      avgWaterUsage: avgWaterPerReport,
      complianceScore: Math.min(100, (reports.length / (community.members * 0.8)) * 100),
      trend: await this.calculateTrend(communityId, 30)
    };
  }
}

module.exports = new AnalyticsService();