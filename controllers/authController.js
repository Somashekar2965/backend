const { auth } = require('../firebaseAdmin');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const authService = require('../services/authService');
const logger = require('../utils/logger');

exports.register = async (req, res, next) => {
  try {
    const { phoneNumber, name, communityId, language } = req.body;
    const user = await authService.registerUser(phoneNumber, name, communityId, language);
    res.status(201).json({
      success: true,
      user: { id: user.uid, phoneNumber, name, communityId }
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { phoneNumber, otp } = req.body;
    const user = await authService.verifyOTP(phoneNumber, otp);
    
    const token = jwt.sign(
      { userId: user.uid, phoneNumber },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      user: { id: user.uid, phoneNumber: user.phoneNumber }
    });
  } catch (error) {
    next(error);
  }
};

exports.verifyPhone = async (req, res, next) => {
  try {
    const { phoneNumber } = req.body;
    await authService.sendOTP(phoneNumber);
    res.json({ success: true, message: 'OTP sent' });
  } catch (error) {
    next(error);
  }
};