const mongoose = require('mongoose');

const RegistrationSchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event ID is required']
    },
    name: {
      type: String,
      required: [true, 'Attendee name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Attendee email is required'],
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      required: [true, 'Attendee phone number is required'],
      trim: true
    },
    ticketCount: {
      type: Number,
      required: [true, 'Ticket count is required'],
      min: [1, 'Ticket count must be at least 1'],
      default: 1
    },
    registeredAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Registration', RegistrationSchema);
