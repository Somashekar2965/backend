const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

exports.updateDailyScores = functions.pubsub
  .schedule('0 23 * * *') // Daily at 11 PM
  .timeZone('Asia/Kolkata')
  .onRun(async (context) => {
    const db = admin.firestore();
    
    // Reset daily scores
    const scoresSnapshot = await db.collection('scores').get();
    const batch = db.batch();
    
    scoresSnapshot.docs.forEach(doc => {
      batch.update(doc.ref, {
        dailyScore: 0,
        resetDate: admin.firestore.Timestamp.now()
      });
    });
    
    await batch.commit();
    console.log('Daily scores reset');
    return null;
  });