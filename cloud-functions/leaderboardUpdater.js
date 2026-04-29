const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

exports.updateLeaderboard = functions.firestore
  .document('scores/{userId}')
  .onWrite(async (change, context) => {
    const userId = context.params.userId;
    const newData = change.after.data();
    
    if (!newData.communityId) return null;
    
    // Update community leaderboard cache
    await admin.firestore()
      .collection('leaderboards')
      .doc(newData.communityId)
      .update({
        [`rankings.${userId}`]: newData.dailyScore,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
    
    return null;
  });