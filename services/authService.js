const { auth, db } = require('../firebaseAdmin');
const bcrypt = require('bcryptjs');

class AuthService {
  async registerUser(phoneNumber, name, communityId, language = 'hi') {
    // Create Firebase Auth user
    const userRecord = await auth.createUser({
      phoneNumber: `+91${phoneNumber}`, // Assuming India
      displayName: name
    });

    // Create user document
    await db.collection('users').doc(userRecord.uid).set({
      uid: userRecord.uid,
      phoneNumber,
      name,
      communityId,
      language,
      joinedAt: admin.firestore.FieldValue.serverTimestamp(),
      ecoScore: 0
    });

    return userRecord;
  }

  async sendOTP(phoneNumber) {
    // In production, integrate with Twilio Verify or Firebase Phone Auth
    console.log(`OTP sent to ${phoneNumber}`);
    return true;
  }

  async verifyOTP(phoneNumber, otp) {
    // Verify OTP logic here
    const userDoc = await db.collection('users')
      .where('phoneNumber', '==', phoneNumber)
      .limit(1)
      .get();

    if (userDoc.empty) {
      throw new Error('User not found');
    }

    return userDoc.docs[0].data();
  }
}

module.exports = new AuthService();