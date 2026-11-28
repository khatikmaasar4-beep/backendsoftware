const express = require('express');
const { protect, authorize } = require('../middleware/authMiddleware');
const {
  markAttendance,
  getMyAttendance,
  getClassAttendance,
  submitCorrection,
  getCorrections,
  reviewCorrection,
} = require('../controllers/attendanceController');

const router = express.Router();

// All attendance routes require authentication
router.use(protect);

// Teacher or admin can mark attendance
router.post('/mark', authorize('admin', 'teacher'), markAttendance);

// Student can view own attendance
router.get('/my', authorize('student'), getMyAttendance);

// Admin or teacher of the class can view class attendance
router.get('/class/:classId', authorize('admin', 'teacher'), getClassAttendance);

// Student submits correction request
router.post('/corrections', authorize('student'), submitCorrection);

// Teacher or admin fetch pending corrections
router.get('/corrections', authorize('admin', 'teacher'), getCorrections);

// Teacher or admin review correction request
router.patch('/corrections/:id/review', authorize('admin', 'teacher'), reviewCorrection);

module.exports = router;
