const mongoose = require('mongoose');

const availabilitySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    dayOfWeek: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      required: true,
    },
    startTime: { type: String, required: true }, // "HH:MM" e.g., "14:00"
    endTime: { type: String, required: true },   // "HH:MM" e.g., "17:00"
    sessionMode: {
      type: String,
      enum: ['online', 'in-person', 'flexible'],
      default: 'online',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Availability', availabilitySchema);