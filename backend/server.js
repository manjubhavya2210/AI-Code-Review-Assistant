const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');
const prisma = require('./config/prisma');
const errorHandler = require('./middleware/errorHandler');
const { apiLimiter } = require('./middleware/rateLimiter');

const path = require('path');

// Load environment variables immediately before any configuration
const result = dotenv.config({ path: path.join(__dirname, '.env') });
if (result.parsed) {
  for (const key of Object.keys(result.parsed)) {
    process.env[key] = result.parsed[key];
  }
}

const app = express();

// Security Middlewares
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Request Logging Middleware
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Body Parsing Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Apply General Rate Limiter to API routes
app.use('/api', apiLimiter);

// Middleware to check database connection and fail fast if disconnected
const checkDbConnection = async (req, res, next) => {
  try {
    await prisma.$connect();
    next();
  } catch (error) {
    return res.status(503).json({
      success: false,
      message:
        'Database connection unavailable. Please verify SQLite database is running or update DATABASE_URL in backend/.env.',
    });
  }
};

// API Health Check Endpoint (Includes DB Status)
app.get('/api/health', async (req, res) => {
  let isDbConnected = false;
  try {
    await prisma.$connect();
    isDbConnected = true;
  } catch (err) {}
  res.status(200).json({
    status: 'online',
    service: 'AI Code Review Assistant API',
    database: isDbConnected ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// Protected API Routes with Database Check
app.use('/api/auth', checkDbConnection, require('./routes/authRoutes'));
app.use('/api/review', checkDbConnection, require('./routes/reviewRoutes'));
app.use('/api/profile', checkDbConnection, require('./routes/profileRoutes'));

// 404 Route Handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint ${req.originalUrl} not found`,
  });
});

// Centralized Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Initialize Database Connection and start server
const startServer = async () => {
  console.log('[Server]: Initializing database connection...');
  
  try {
    await prisma.$connect();
    console.log('[Server]: SQLite database connected via Prisma.');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }

  const server = app.listen(PORT, () => {
    console.log(`
=====================================================
🚀 AI Code Review Assistant API Server running on port ${PORT}
🌍 Environment: ${process.env.NODE_ENV || 'development'}
🔗 Health Check: http://localhost:${PORT}/api/health
=====================================================
    `);
  });

  // Handle unhandled promise rejections gracefully
  process.on('unhandledRejection', (err) => {
    console.error('[Unhandled Rejection]:', err.message);
    server.close(() => process.exit(1));
  });
};

startServer();

module.exports = app;
