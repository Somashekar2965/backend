const jwt = require('jsonwebtoken');
const { auth } = require('../firebaseAdmin');

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    
    // Optional: Verify Firebase token
    const firebaseUser = await auth.getUser(decoded.userId);
    req.firebaseUser = firebaseUser;
    
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

module.exports = { authMiddleware };