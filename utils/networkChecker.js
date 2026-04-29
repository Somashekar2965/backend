const https = require('https');
const { db } = require('../firebaseAdmin');
const twilioConfig = require('../config/twilio');

/**
 * Service health monitoring
 */
class NetworkChecker {
  async checkInternet() {
    return new Promise(resolve => {
      const req = https.get('https://httpbin.org/status/200', { timeout: 3000 }, res => {
        resolve(res.statusCode === 200);
      });
      req.on('error', () => resolve(false));
      req.on('timeout', () => resolve(false));
      req.timeout = 3000;
    });
  }

  async checkFirebase() {
    try {
      await db.collection('health').doc('ping').set({ ts: Date.now() }, { merge: true });
      return true;
    } catch {
      return false;
    }
  }

  async checkTwilio() {
    try {
      await twilioConfig.client.api.accounts(twilioConfig.accountSid).fetch();
      return true;
    } catch {
      return false;
    }
  }

  async fullHealthCheck() {
    const [internet, firebase, twilio] = await Promise.all([
      this.checkInternet(),
      this.checkFirebase(),
      this.checkTwilio()
    ]);

    return {
      timestamp: new Date().toISOString(),
      internet,
      firebase,
      twilio,
      overall: internet && firebase && twilio,
      servicesUp: [internet, firebase, twilio].filter(Boolean).length
    };
  }
}

module.exports = new NetworkChecker();