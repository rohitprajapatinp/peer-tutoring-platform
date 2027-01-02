const express = require('express');
const router = express.Router();
const {
  getMyProfile,
  updateMyProfile,
  getUserProfileById,
} = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');

router.get('/me', protect, getMyProfile);
router.put('/me', protect, updateMyProfile);
router.get('/:id', protect, getUserProfileById);

module.exports = router;