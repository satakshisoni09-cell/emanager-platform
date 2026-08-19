const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const rateLimit = require('express-rate-limit');
const { toNodeHandler } = require('better-auth/node');
const connectDB = require('./config/db');
const { getAuth } = require('./config/auth');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// Trust reverse proxy if running behind one (Nginx/Render/Railway)
app.set('trust proxy', 1);

// Strict CORS Configuration (No wildcard '*')
app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Cookie']
  })
);

// Global API Rate Limiter
const globalApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // Limit each IP to 200 requests per window
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests from this IP, please try again later.' }
});

// Authentication Rate Limiter (Brute-force protection)
const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30, // Limit 30 auth requests per 15 mins
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'Too many authentication attempts, please try again after 15 minutes.' }
});

// Registration Rate Limiter (Spam protection)
const registrationRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15, // Limit 15 registrations per IP per 15 mins
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'Too many registrations submitted from this IP, please wait before trying again.' }
});

// Apply global rate limiter
app.use('/api', globalApiLimiter);

// Better Auth API Route Handler with Rate Limiting
app.all('/api/auth/*', authRateLimiter, (req, res, next) => {
  try {
    const auth = getAuth();
    return toNodeHandler(auth)(req, res, next);
  } catch (err) {
    console.error('[BetterAuth Error]:', err.message);
    res.status(500).json({ error: 'Auth service uninitialized or unavailable' });
  }
});

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// Routes
const healthRoutes = require('./routes/health');
const eventRoutes = require('./routes/events');
const registrationRoutes = require('./routes/registrations');

app.use('/api', healthRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRateLimiter, registrationRoutes);

// Root Endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Event Management API',
    status: 'Healthy & Secure',
    endpoints: {
      health: '/api/health',
      events: '/api/events',
      registrations: '/api/registrations',
      auth: '/api/auth'
    }
  });
});

// Connect to Database and Start Server
const startServer = async () => {
  try {
    await connectDB();
    getAuth();
    console.log('[BetterAuth] Initialized successfully with MongoDB adapter');

    app.listen(PORT, () => {
      console.log(`[Server] Event Management Backend listening on port ${PORT}`);
      console.log(`[Security] CORS restricted to origin: ${CLIENT_URL}`);
      console.log(`[Security] Rate limiters active on /api/auth and /api/registrations`);
    });
  } catch (error) {
    console.error('[Server Error] Failed to start server:', error.message);
  }
};

startServer();
