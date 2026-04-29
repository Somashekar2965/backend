const twilioConfig = require('../config/twilio');
const { client, phoneNumber } = twilioConfig;
const ecoScoreService = require('./ecoScoreService');

class IVRService {
  async handleResourceReport(phoneNumber, resourceType) {
    // Store phone number for later quantity input
    // In production, use Redis or Firestore temp storage
    await client.calls.create({
      url: 'http://demo.twilio.com/docs/voice.xml',
      to: phoneNumber,
      from: phoneNumber
    });
  }

  async playEcoScore(phoneNumber) {
    const score = await ecoScoreService.getUserScore(phoneNumber);
    const message = `आपका आज का इको स्कोर ${score} है। अच्छा काम जारी रखें!`;
    
    await client.calls.create({
      twiml: `<Response><Say voice="alice" language="hi-IN">${message}</Say></Response>`,
      to: phoneNumber,
      from: phoneNumber
    });
  }
}

module.exports = new IVRService();