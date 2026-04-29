const { RESOURCE_WEIGHTS } = require('../config/constants');
const logger = require('./logger');

/**
 * Eco Score Calculation Engine
 * Converts resource usage to gamified scores
 */
class EcoScoreCalculator {
  /**
   * Calculate daily score change for a resource report
   */
  calculateScore(weight, quantity, userHistory = {}) {
    let score = 0;

    // 1. Base Efficiency Bonus (under target = positive)
    const efficiencyBonus = this.getEfficiencyBonus(weight, quantity);
    score += efficiencyBonus;

    // 2. Waste Penalty (over threshold = negative)
    const wastePenalty = this.getWastePenalty(weight, quantity);
    score += wastePenalty;

    // 3. Consistency Bonus (daily reporting)
    const consistencyBonus = this.getConsistencyBonus(userHistory);
    score += consistencyBonus;

    // 4. Community Impact Multiplier
    const communityMultiplier = this.getCommunityMultiplier();
    score *= communityMultiplier;

    return Math.max(-50, Math.round(score)); // Cap minimum penalty
  }

  getEfficiencyBonus(weight, quantity) {
    const underTarget = Math.max(0, weight.maxDaily - quantity);
    return underTarget * 2; // 2 points per liter saved
  }

  getWastePenalty(weight, quantity) {
    const overThreshold = Math.max(0, quantity - weight.wasteThreshold);
    return -overThreshold * 10; // Heavy penalty for waste
  }

  getConsistencyBonus(userHistory) {
    const daysReported = userHistory.recentDays || 0;
    if (daysReported >= 7) return 20;  // Weekly streak
    if (daysReported >= 3) return 10;  // 3-day streak
    return 0;
  }

  getCommunityMultiplier() {
    // Dynamic multiplier based on community size/activity
    return 1.1; // 10% bonus for community effort
  }

  /**
   * Calculate total daily score from all resources
   */
  calculateDailyScore(reports = []) {
    let totalScore = 0;
    const resourceTotals = {};

    reports.forEach(report => {
      resourceTotals[report.resourceType] = (resourceTotals[report.resourceType] || 0) + report.quantity;
    });

    Object.entries(resourceTotals).forEach(([resourceType, quantity]) => {
      const weight = RESOURCE_WEIGHTS[resourceType];
      if (weight) {
        totalScore += this.calculateScore(weight, quantity);
      }
    });

    return Math.min(100, Math.max(0, totalScore)); // 0-100 range
  }

  /**
   * Get performance grade
   */
  getGrade(score) {
    if (score >= 90) return { emoji: '🌟', label: 'उत्कृष्ट', color: '#4CAF50' };
    if (score >= 70) return { emoji: '👍', label: 'बहुत अच्छा', color: '#8BC34A' };
    if (score >= 50) return { emoji: '📈', label: 'अच्छा', color: '#FF9800' };
    if (score >= 30) return { emoji: '⚠️', label: 'सुधारें', color: '#FF5722' };
    return { emoji: '🔄', label: 'कल फिर कोशिश करें', color: '#F44336' };
  }

  /**
   * Weekly score from daily scores
   */
  calculateWeeklyScore(dailyScores) {
    const avg = dailyScores.reduce((a, b) => a + b, 0) / dailyScores.length;
    return Math.round(avg * 0.8); // Slightly harder weekly target
  }
}

module.exports = new EcoScoreCalculator();