const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401);
      throw new Error('Not authorized, no token provided.');
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      res.status(401);
      throw new Error('Not authorized, token missing.');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select('-passwordHash');
    if (!user) {
      res.status(401);
      throw new Error('Not authorized, user not found.');
    }

    req.user = user;
    next();
  } catch (error) {
    if (res.statusCode === 200) {
      res.status(401);
    }
    next(
      error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError'
        ? new Error('Not authorized, invalid or expired token.')
        : error
    );
  }
};

const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    const hasRole = req.user && req.user.role.some((r) => allowedRoles.includes(r));
    if (!hasRole) {
      res.status(403);
      return next(new Error('Forbidden: you do not have permission for this action.'));
    }
    next();
  };
};

module.exports = { protect, authorizeRoles };