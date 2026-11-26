const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: {
      type: [String],
      enum: ['learner', 'tutor'],
      default: ['learner'],
    },
    profilePicURL: { type: String, default: '' },
    bio: { type: String, default: '' },
    averageRating: { type: Number, default: 0 },
    totalRatings: { type: Number, default: 0 },
  },
  { timestamps: true } // automatically adds the createdAt and updatedAt
);

module.exports = mongoose.model('User', userSchema);