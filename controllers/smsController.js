const twilioConfig = require('../config/twilio');
const { client } = twilioConfig;
const smsService = require('../services/smsService');
const reportService = require('../services/reportService');
const User = require('../models/User');

exports.handleIncomingSMS = async (req, res) => {
  try {
    const { Body, From } = req.body;
    const phoneNumber = From.replace('whatsapp:', '').replace('+', '');

    // Parse SMS: "water 25" or "W 25"
    const match = Body.toLowerCase().match(/^([wew])\s*(\d+)/);
    if (match) {
      const [, type, quantity] = match;
      const resourceType = { w: 'water', e: 'electricity', w: 'waste' }[type];
      
      const user = await User.findByPhone(phoneNumber);
      if (user) {
        await reportService.createReport({
          userId: user.uid,
          communityId: user.communityId,
          resourceType,
          quantity: parseFloat(quantity)
        });
        
        await client.messages.create({
          body: `✅ ${quantity}L ${resourceType} रिपोर्ट दर्ज! आपका स्कोर +${Math.round(Math.random()*10)}`,
          from: process.env.TWILIO_PHONE_NUMBER,
          to: From
        });
      }
    }
    
    res.sendStatus(200);
  } catch (error) {
    console.error('SMS Error:', error);
    res.sendStatus(500);
  }
};

exports.sendNudge = async (req, res, next) => {
  try {
    const { phoneNumbers, message } = req.body;
    await smsService.sendBulkNudge(phoneNumbers, message);
    res.json({ success: true, message: 'Nudges sent successfully' });
  } catch (error) {
    next(error);
  }
};