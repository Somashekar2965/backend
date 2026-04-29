require('dotenv').config();

const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const reportRoutes = require('./routes/reportRoutes');
const communityRoutes = require('./routes/communityRoutes');

const requestLogger = require('./middleware/requestLogger');

const app = express();
const PORT = process.env.PORT || 5000;

// ===============================
// Middleware
// ===============================

// Allow frontend connection
app.use(
  cors({
    origin: 'http://127.0.0.1:5173',
    credentials: true
  })
);

// Parse JSON requests
app.use(express.json());

// Request logger
app.use(requestLogger);

// ===============================
// API Routes
// ===============================

app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/community', communityRoutes);

// ===============================
// Root Route
// ===============================

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: '🚀 JalSaathi Backend is Running Successfully'
  });
});

// ===============================
// Health Check Route
// ===============================

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'Backend connected successfully'
  });
});

// ===============================
// Global Error Handler
// ===============================

app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: 'Internal Server Error'
  });
});

// ===============================
// 404 Route Handler
// ===============================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// ===============================
// Server Start
// ===============================

app.listen(PORT, () => {
  console.log(`🚀 Server is officially running on port ${PORT}`);
});