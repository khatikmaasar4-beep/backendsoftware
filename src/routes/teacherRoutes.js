const express = require('express');
const { protect, authorize } = require('../middleware/authMiddleware');
const {
  getTeachers,
  getTeacher,
  createTeacher,
  updateTeacher,
  deleteTeacher,
} = require('../controllers/teacherController');

const router = express.Router();

// All teacher routes require authentication and admin role
router.use(protect);
router.use(authorize('admin'));

router.route('/')
  .get(getTeachers)
  .post(createTeacher);

router.route('/:id')
  .get(getTeacher)
  .put(updateTeacher)
  .delete(deleteTeacher);

module.exports = router;
