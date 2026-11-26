const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    subjectName: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true }, // e.g. Programming, Databases
    type: {
      type: String,
      enum: ['offered', 'wanted'],
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', skillSchema);