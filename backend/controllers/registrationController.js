const mongoose = require('mongoose');
const { Event, Registration } = require('../models');

/**
 * @desc    Submit a registration for an event
 * @route   POST /api/registrations
 * @access  Public
 */
const createRegistration = async (req, res) => {
  try {
    const { eventId, name, email, phone, ticketCount } = req.body;

    const errors = [];
    if (!eventId || !mongoose.Types.ObjectId.isValid(eventId)) {
      errors.push('Valid Event ID is required');
    }
    if (!name || !name.trim()) errors.push('Full name is required');
    
    // Email regex validation
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!email || !email.trim() || !emailRegex.test(email.trim())) {
      errors.push('Valid email address is required');
    }

    if (!phone || !phone.trim() || phone.trim().length < 7) {
      errors.push('Valid phone number (at least 7 digits/characters) is required');
    }

    const tickets = Number(ticketCount);
    if (!ticketCount || isNaN(tickets) || tickets < 1) {
      errors.push('Ticket count must be at least 1');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        details: errors
      });
    }

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }

    // Check seat availability
    if (event.seatsAvailable < tickets) {
      return res.status(400).json({
        success: false,
        error: `Only ${event.seatsAvailable} seats available for this event`
      });
    }

    // Create registration
    const registration = await Registration.create({
      eventId,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      ticketCount: tickets
    });

    // Update remaining seats available on the event
    event.seatsAvailable -= tickets;
    await event.save();

    res.status(201).json({
      success: true,
      message: 'Registration successful!',
      data: {
        registration,
        event: {
          id: event._id,
          title: event.title,
          seatsAvailable: event.seatsAvailable
        }
      }
    });
  } catch (error) {
    console.error('[createRegistration Error]:', error.message);
    res.status(500).json({
      success: false,
      error: 'Server Error: Failed to complete registration'
    });
  }
};

/**
 * @desc    Get all registrations for a specific event
 * @route   GET /api/registrations/:eventId
 * @access  Private (Admin)
 */
const getRegistrationsByEvent = async (req, res) => {
  try {
    const { eventId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid Event ID format'
      });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }

    const registrations = await Registration.find({ eventId })
      .sort({ registeredAt: -1 });

    res.status(200).json({
      success: true,
      event: {
        id: event._id,
        title: event.title,
        date: event.date,
        venue: event.venue,
        seatsAvailable: event.seatsAvailable
      },
      count: registrations.length,
      data: registrations
    });
  } catch (error) {
    console.error('[getRegistrationsByEvent Error]:', error.message);
    res.status(500).json({
      success: false,
      error: 'Server Error: Failed to fetch registrations'
    });
  }
};

module.exports = {
  createRegistration,
  getRegistrationsByEvent
};
