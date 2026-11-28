const express = require('express');
const { register, login, getMe } = require('../controllers/authController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// Public login route
router.post('/login', login);

// Register route – only admin can create new users (teacher or student)
router.post('/register', protect, authorize('admin'), register);

// Get current logged‑in user profile
router.get('/me', protect, getMe);

module.exports = router;
