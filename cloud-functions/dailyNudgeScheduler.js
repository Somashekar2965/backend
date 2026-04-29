const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

const twilioConfig = {
  client: require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
};

exports.sendDailyNudges = functions.pubsub
  .schedule('9 8 * * *') // 8:09 AM daily
  .timeZone('Asia/Kolkata')
  .onRun(async (context) => {
    const db = admin.firestore();
    const nudgeService = require('../services/nudgeService');
    
    const usersSnapshot = await db.collection('users').get();
    
    for (const userDoc of usersSnapshot.docs) {
      const user = userDoc.data();
      const scoreDoc = await db.collection('scores').doc(userDoc.id).get();
      const nudge = nudgeService.generateNudge(scoreDoc.data() || {});
      
      await twilioConfig.client.messages.create({
        body: nudge,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: `+91${user.phoneNumber}`
      });
    }
    
    return null;
  });