const rateLimit = require('express-rate-limit');
const logger = require('../utils/logger');

// API Rate Limiter (100 requests per 15 min)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: {
    error: 'Too many requests from this IP, please try again later.',
    retryAfter: 900 // 15 minutes in seconds
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    logger.warn(`Rate limit hit for IP: ${req.ip}`);
    res.status(429).json({
      error: 'Rate limit exceeded',
      retryAfter: Math.ceil((Date.now() + 15 * 60 * 1000 - Date.now()) / 1000)
    });
  }
});

// IVR/SMS stricter limit (50 calls per hour)
const voiceLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 50,
  message: 'Too many calls from this number',
  keyGenerator: (req) => {
    return req.body.From || req.query.From || req.headers['x-forwarded-for'] || req.ip;
  }
});

// SMS specific limiter
const smsLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 30,
  message: 'Too many SMS from this number'
});

module.exports = {
  apiLimiter,
  voiceLimiter,
  smsLimiter
};