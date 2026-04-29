const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json'); // Add your service account

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: process.env.FIREBASE_PROJECT_ID,
});

const db = admin.firestore();
const auth = admin.auth();

module.exports = { db, auth };