const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Helper: Generate a signed JWT token valid for 7 days (FR-05, FR-10)
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// @desc    Register a new student
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    // 1. Validate required inputs (NFR-03, NFR-12)
    if (!name || !email || !password) {
      res.status(400);
      throw new Error('Please enter your full name, email, and password.');
    }

    if (password.length < 8) {
      res.status(400);
      throw new Error('Password must be at least 8 characters long.');
    }

    // 2. Check if email already exists (FR-02)
    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      res.status(400);
      throw new Error('An account with this email already exists.');
    }

    // 3. Handle role selection: learner, tutor, or both (FR-01)
    let userRoles = ['learner'];
    if (Array.isArray(role) && role.length > 0) {
      userRoles = role;
    } else if (role === 'both') {
      userRoles = ['learner', 'tutor'];
    } else if (role === 'learner' || role === 'tutor') {
      userRoles = [role];
    }

    const validRoles = userRoles.every((r) => r === 'learner' || r === 'tutor');
    if (!validRoles) {
      res.status(400);
      throw new Error('Invalid role selected. Choose learner, tutor, or both.');
    }

    // 4. Hash password with Bcrypt before saving (FR-03, NFR-01)
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // 5. Create user in MongoDB Atlas
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      role: userRoles,
    });

    // 6. Return user info (without passwordHash) + JWT token (FR-05)
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user),
    });
  } catch (error) {
    next(error); // Passes error cleanly to errorMiddleware.js
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  res.status(200).json({ message: 'Login endpoint ready for implementation' });
};

module.exports = {
  registerUser,
  loginUser,
};