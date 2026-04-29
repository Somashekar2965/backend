const Report = require('../models/Report');
const Community = require('../models/Community');

class ReportService {
  async createReport(data) {
    const report = await Report.create(data);
    
    // Update community stats
    await this.updateCommunityStats(data.communityId, data.resourceType, data.quantity);
    
    return report;
  }

  async getUserReports(userId) {
    return await Report.findByUser(userId);
  }

  async getCommunityReports(communityId) {
    return await Report.findByCommunity(communityId);
  }

  async updateCommunityStats(communityId, resourceType, quantity) {
    const community = await Community.findById(communityId);
    if (!community) return;

    const updates = {};
    updates[`${resourceType}Total`] = (community[`${resourceType}Total`] || 0) + quantity;
    updates[`totalReports`] = (community.totalReports || 0) + 1;

    await Community.updateStats(communityId, updates);
  }
}

module.exports = new ReportService();