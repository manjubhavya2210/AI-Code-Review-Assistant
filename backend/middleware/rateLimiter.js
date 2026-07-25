const rateLimit = require('express-rate-limit');

// General API rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // Limit each IP to 200 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes.',
  },
});

// Auth endpoints rate limiter
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20, // Limit auth requests
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many login/registration attempts, please try again after 15 minutes.',
  },
});

// AI Review generator rate limiter
const reviewLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // Limit code review submissions to 10 per minute per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'AI Review rate limit reached. Please wait a minute before submitting more code.',
  },
});

module.exports = { apiLimiter, authLimiter, reviewLimiter };
