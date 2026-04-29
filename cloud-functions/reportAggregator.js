const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

exports.aggregateReports = functions.firestore
  .document('reports/{reportId}')
  .onCreate(async (snap, context) => {
    const report = snap.data();
    
    // Update community aggregates
    await admin.firestore()
      .collection('communities')
      .doc(report.communityId)
      .update({
        [`${report.resourceType}Total`]: admin.firestore.FieldValue.increment(report.quantity),
        totalReports: admin.firestore.FieldValue.increment(1),
        lastReport: admin.firestore.FieldValue.serverTimestamp()
      });
    
    return null;
  });