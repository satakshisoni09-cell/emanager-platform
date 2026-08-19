const express = require('express');
const router = express.Router();

/**
 * GET /api/health
 * Health-check route to verify backend service operational status
 */
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Event Management Backend API is running smoothly',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

module.exports = router;
