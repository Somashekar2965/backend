const winston = require('winston');
const { format } = winston;

/**
 * Winston + Morgan logger with rotation and colors
 */
const logger = winston.createLogger({
  level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
  format: format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    format.errors({ stack: true }),
    format.splat(),
    format.json()
  ),
  defaultMeta: { service: 'jalsaathi-backend' },
  transports: [
    new winston.transports.File({ 
      filename: 'logs/error.log', 
      level: 'error',
      maxsize: 5242880, // 5MB
      maxFiles: 5 
    }),
    new winston.transports.File({ 
      filename: 'logs/combined.log',
      maxsize: 10485760, // 10MB
      maxFiles: 5 
    }),
    new winston.transports.Console({
      format: format.combine(
        format.colorize(),
        format.simple()
      )
    })
  ]
});

// HTTP request logger
const httpLogger = winston.createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.printf(({ timestamp, level, message }) => 
      `${timestamp} [HTTP] ${level}: ${message}`
    )
  ),
  transports: [
    new winston.transports.File({ filename: 'logs/http.log' })
  ]
});

// Request handler middleware
const requestLogger = (req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    const logEntry = {
      method: req.method,
      url: req.url,
      status: res.statusCode,
      duration,
      ip: req.ip,
      userAgent: req.get('User-Agent'),
      phone: req.body?.From || req.query?.From || 'anonymous'
    };
    httpLogger.info(JSON.stringify(logEntry));
  });
  
  next();
};

// Colored console shortcuts
const colors = {
  info: winston.format.colorize().colorize('info', 'ℹ️'),
  warn: winston.format.colorize().colorize('warn', '⚠️'),
  error: winston.format.colorize().colorize('error', '❌'),
  success: winston.format.colorize().colorize('info', '✅')
};

module.exports = {
  logger,
  httpLogger,
  requestLogger,
  colors
};