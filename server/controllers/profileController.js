const mongoose = require('mongoose');
const User = require('../models/User');
const Skill = require('../models/Skill');
const Availability = require('../models/Availability');

// GET /api/profile/me - View logged-in student's own profile
const getMyProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-passwordHash');
    if (!user) {
      res.status(404);
      throw new Error('User profile not found.');
    }

    const skillsCount = await Skill.countDocuments({ userId: user._id });
    const availabilityCount = await Availability.countDocuments({ userId: user._id });

    // Simple profile completeness percentage
    let readiness = 40; // Account + role created
    if (user.bio && user.bio.trim().length > 0) readiness += 20;
    if (skillsCount > 0) readiness += 20;
    if (availabilityCount > 0) readiness += 20;

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      bio: user.bio,
      profilePicURL: user.profilePicURL,
      averageRating: user.averageRating,
      totalRatings: user.totalRatings,
      skillsCount,
      availabilityCount,
      readiness,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/profile/me - Update logged-in student's name, bio, role, or avatar URL
const updateMyProfile = async (req, res, next) => {
  try {
    const { name, bio, role, profilePicURL } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error('User profile not found.');
    }

    if (name !== undefined) {
      if (!name.trim()) {
        res.status(400);
        throw new Error('Name cannot be empty.');
      }
      user.name = name.trim();
    }

    if (bio !== undefined) {
      if (typeof bio !== 'string' || bio.trim().length > 500) {
        res.status(400);
        throw new Error('Bio must be 500 characters or fewer.');
      }
      user.bio = bio.trim();
    }

    if (role !== undefined) {
      if (!Array.isArray(role) || role.length === 0) {
        res.status(400);
        throw new Error('Please select at least one role (learner or tutor).');
      }
      const validRoles = role.every((r) => r === 'learner' || r === 'tutor');
      if (!validRoles) {
        res.status(400);
        throw new Error('Invalid role selected. Choose learner, tutor, or both.');
      }
      user.role = [...new Set(role)];
    }

    if (profilePicURL !== undefined) {
      user.profilePicURL = String(profilePicURL).trim();
    }

    const updatedUser = await user.save();

    res.status(200).json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      bio: updatedUser.bio,
      profilePicURL: updatedUser.profilePicURL,
      averageRating: updatedUser.averageRating,
      totalRatings: updatedUser.totalRatings,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/profile/:id - View another student's public profile
const getUserProfileById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(404);
      throw new Error('Student profile not found.');
    }

    const user = await User.findById(req.params.id).select(
      'name role bio profilePicURL averageRating totalRatings'
    );

    if (!user) {
      res.status(404);
      throw new Error('Student profile not found.');
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMyProfile,
  updateMyProfile,
  getUserProfileById,
};