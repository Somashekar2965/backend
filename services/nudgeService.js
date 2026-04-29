const { RESOURCE_WEIGHTS } = require('../config/constants');

class NudgeService {
  generateNudge(userStats) {
    const nudges = [];

    // Water nudge
    if (userStats.water > RESOURCE_WEIGHTS.water.wasteThreshold) {
      nudges.push('💧 आज 1 बाल्टी पानी कम इस्तेमाल करें। लीकेज चेक करें।');
    }

    // Electricity nudge
    if (userStats.electricity > RESOURCE_WEIGHTS.electricity.wasteThreshold) {
      nudges.push('⚡ लाइट्स बंद करना न भूलें। पंखा कम स्पीड पर चलाएं।');
    }

    // General nudge
    if (nudges.length === 0) {
      nudges.push('👍 शानदार! ऐसा ही जारी रखें। पड़ोसियों को प्रेरित करें।');
    }

    return nudges[0] || 'आज भी इको फ्रेंडली रहें!';
  }
}

module.exports = new NudgeService();