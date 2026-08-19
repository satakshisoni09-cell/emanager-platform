const mongoose = require('mongoose');
const { Event } = require('../models');

/**
 * Escapes special characters for safe regular expression querying
 */
function escapeRegex(text) {
  if (typeof text !== 'string') return '';
  return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
}

/**
 * @desc    Get all events with optional search and category filtering
 * @route   GET /api/events
 * @access  Public
 */
const getEvents = async (req, res) => {
  try {
    const { search, category } = req.query;
    const query = {};

    if (search && typeof search === 'string' && search.trim() !== '') {
      const sanitizedSearch = escapeRegex(search.trim());
      query.$or = [
        { title: { $regex: sanitizedSearch, $options: 'i' } },
        { description: { $regex: sanitizedSearch, $options: 'i' } },
        { venue: { $regex: sanitizedSearch, $options: 'i' } },
        { category: { $regex: sanitizedSearch, $options: 'i' } }
      ];
    }

    if (category && typeof category === 'string' && category !== 'All' && category.trim() !== '') {
      const sanitizedCategory = escapeRegex(category.trim());
      query.category = { $regex: `^${sanitizedCategory}$`, $options: 'i' };
    }

    const events = await Event.find(query).sort({ date: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: events.length,
      data: events
    });
  } catch (error) {
    console.error('[getEvents Error]:', error.message);
    res.status(500).json({
      success: false,
      error: 'Server Error: Failed to fetch events'
    });
  }
};

/**
 * @desc    Get single event by ID
 * @route   GET /api/events/:id
 * @access  Public
 */
const getEventById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid Event ID format'
      });
    }

    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }

    res.status(200).json({
      success: true,
      data: event
    });
  } catch (error) {
    console.error('[getEventById Error]:', error.message);
    res.status(500).json({
      success: false,
      error: 'Server Error: Failed to fetch event details'
    });
  }
};

/**
 * @desc    Create a new event
 * @route   POST /api/events
 * @access  Private (Admin)
 */
const createEvent = async (req, res) => {
  try {
    const { title, description, date, time, venue, category, price, image, seatsAvailable } = req.body;

    // Strict Input Validation & Type Sanitization
    const errors = [];
    if (!title || typeof title !== 'string' || !title.trim()) errors.push('Valid string title is required');
    if (!description || typeof description !== 'string' || !description.trim()) errors.push('Valid string description is required');
    if (!date || isNaN(Date.parse(date))) errors.push('Valid date is required');
    if (!time || typeof time !== 'string' || !time.trim()) errors.push('Valid time is required');
    if (!venue || typeof venue !== 'string' || !venue.trim()) errors.push('Valid venue is required');
    if (!category || typeof category !== 'string' || !category.trim()) errors.push('Valid category is required');

    const numPrice = Number(price);
    if (price === undefined || price === null || isNaN(numPrice) || numPrice < 0) errors.push('Valid non-negative price is required');
    
    const numSeats = Number(seatsAvailable);
    if (seatsAvailable === undefined || seatsAvailable === null || isNaN(numSeats) || numSeats < 0) {
      errors.push('Valid non-negative seatsAvailable is required');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        details: errors
      });
    }

    const event = await Event.create({
      title: title.trim(),
      description: description.trim(),
      date: new Date(date),
      time: time.trim(),
      venue: venue.trim(),
      category: category.trim(),
      price: numPrice,
      image: typeof image === 'string' ? image.trim() : '',
      seatsAvailable: numSeats
    });

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data: event
    });
  } catch (error) {
    console.error('[createEvent Error]:', error.message);
    res.status(500).json({
      success: false,
      error: 'Server Error: Failed to create event'
    });
  }
};

/**
 * @desc    Update an event by ID
 * @route   PUT /api/events/:id
 * @access  Private (Admin)
 */
const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid Event ID format'
      });
    }

    let event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }

    const { title, description, date, time, venue, category, price, image, seatsAvailable } = req.body;

    const updateFields = {};
    if (title && typeof title === 'string') updateFields.title = title.trim();
    if (description && typeof description === 'string') updateFields.description = description.trim();
    if (date && !isNaN(Date.parse(date))) updateFields.date = new Date(date);
    if (time && typeof time === 'string') updateFields.time = time.trim();
    if (venue && typeof venue === 'string') updateFields.venue = venue.trim();
    if (category && typeof category === 'string') updateFields.category = category.trim();
    
    if (price !== undefined) {
      const numPrice = Number(price);
      if (isNaN(numPrice) || numPrice < 0) return res.status(400).json({ success: false, error: 'Price must be a non-negative number' });
      updateFields.price = numPrice;
    }

    if (image && typeof image === 'string') updateFields.image = image.trim();
    
    if (seatsAvailable !== undefined) {
      const numSeats = Number(seatsAvailable);
      if (isNaN(numSeats) || numSeats < 0) return res.status(400).json({ success: false, error: 'seatsAvailable must be a non-negative number' });
      updateFields.seatsAvailable = numSeats;
    }

    event = await Event.findByIdAndUpdate(id, updateFields, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      message: 'Event updated successfully',
      data: event
    });
  } catch (error) {
    console.error('[updateEvent Error]:', error.message);
    res.status(500).json({
      success: false,
      error: 'Server Error: Failed to update event'
    });
  }
};

/**
 * @desc    Delete an event by ID
 * @route   DELETE /api/events/:id
 * @access  Private (Admin)
 */
const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid Event ID format'
      });
    }

    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }

    await event.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Event deleted successfully',
      data: { id }
    });
  } catch (error) {
    console.error('[deleteEvent Error]:', error.message);
    res.status(500).json({
      success: false,
      error: 'Server Error: Failed to delete event'
    });
  }
};

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent
};
