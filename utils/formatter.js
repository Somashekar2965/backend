const languageHelper = require('./localLanguageHelper');

/**
 * Message formatting for all channels
 */
const Formatter = {
  // SMS (160 char max)
  formatSMS: (type, data, language = 'hi') => {
    const templates = {
      report: languageHelper.getMessage('confirmation', language, data),
      score: languageHelper.formatEcoScore(data.score, language),
      nudge: languageHelper.getRandomNudge(language),
      community: languageHelper.getMessage('communityStats', language, data)
    };
    
    return templates[type]?.substring(0, 157) + ' #JalSaathi';
  },

  // IVR TwiML
  formatIVR: (promptKey, language, digits = 1) => {
    const message = languageHelper.getMessage(promptKey, language);
    return `
      <Response>
        <Say voice="alice" language="${language}-IN">${message}</Say>
        <Gather numDigits="${digits}" action="/ivr/gather" timeout="10"/>
        <Redirect>/ivr/menu</Redirect>
      </Response>
    `;
  },

  // WhatsApp Markdown
  formatWhatsApp: (type, data, language = 'hi') => {
    const boldScore = languageHelper.formatEcoScore(data.score, language);
    return `*${boldScore}*\n\n${languageHelper.getRandomNudge(language)}`;
  },

  // Dashboard JSON
  formatDashboard: (stats) => ({
    score: Math.round(stats.score),
    grade: languageHelper.getGrade(stats.score),
    water: {
      used: stats.water || 0,
      target: RESOURCE_WEIGHTS.water.maxDaily,
      status: stats.water < RESOURCE_WEIGHTS.water.wasteThreshold ? 'good' : 'warning'
    },
    trend: stats.trend || 'stable',
    nudge: languageHelper.getRandomNudge(stats.language)
  })
};

module.exports = Formatter;