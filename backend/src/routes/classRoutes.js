const express = require('express');
const { protect, authorize } = require('../middleware/authMiddleware');
const {
  getClasses,
  getClass,
  createClass,
  updateClass,
  deleteClass,
} = require('../controllers/classController');

const router = express.Router();

// All class routes require authentication and admin role
router.use(protect);
router.use(authorize('admin'));

router.route('/')
  .get(getClasses)
  .post(createClass);

router.route('/:id')
  .get(getClass)
  .put(updateClass)
  .delete(deleteClass);

module.exports = router;
