const express = require('express');
const router = express.Router();
const {
  createRegistration,
  getRegistrationsByEvent
} = require('../controllers/registrationController');
const { requireAuth } = require('../middleware/auth');

// Public registration submission endpoint
router.post('/', createRegistration);

// Admin protected route to fetch registrations for an event
router.get('/:eventId', requireAuth, getRegistrationsByEvent);

module.exports = router;
