const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

const Attendance = require('../models/Attendance');
const CorrectionRequest = require('../models/CorrectionRequest');
const Student = require('../models/Student');
const Class = require('../models/Class');

// @desc    Mark attendance for a student in a class on a specific date
// @route   POST /api/attendance/mark
// @access  Private (teacher or admin)
const markAttendance = asyncHandler(async (req, res) => {
  const { studentId, classId, date, status } = req.body;
  if (!studentId || !classId || !date || !status) {
    return res.status(400).json({ message: 'studentId, classId, date and status are required' });
  }
  // Verify that the class belongs to the teacher if role is teacher
  if (req.user.role === 'teacher') {
    const classObj = await Class.findById(classId);
    if (!classObj) return res.status(404).json({ message: 'Class not found' });
    if (classObj.teacher.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to record attendance for this class' });
    }
  }
  try {
    const attendance = await Attendance.create({
      student: studentId,
      class: classId,
      date: new Date(date),
      status,
    });
    res.status(201).json(attendance);
  } catch (err) {
    // Duplicate key error (unique index)
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Attendance already recorded for this student, class and date' });
    }
    throw err;
  }
});

// @desc    Get attendance records for the logged‑in student
// @route   GET /api/attendance/my
// @access  Private (student)
const getMyAttendance = asyncHandler(async (req, res) => {
  const records = await Attendance.find({ student: req.user._id })
    .populate('class', 'name')
    .sort({ date: -1 });
  res.json(records);
});

// @desc    Get attendance for a specific class (admin/teacher of that class)
// @route   GET /api/attendance/class/:classId
// @access  Private (admin or teacher of class)
const getClassAttendance = asyncHandler(async (req, res) => {
  const { classId } = req.params;
  const classObj = await Class.findById(classId);
  if (!classObj) return res.status(404).json({ message: 'Class not found' });
  if (req.user.role === 'teacher' && classObj.teacher.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Not authorized to view this class attendance' });
  }
  const records = await Attendance.find({ class: classId })
    .populate('student', 'name email')
    .sort({ date: -1 });
  res.json(records);
});

// @desc    Submit a correction request (student only)
// @route   POST /api/attendance/corrections
// @access  Private (student)
const submitCorrection = asyncHandler(async (req, res) => {
  const { attendanceId, reason } = req.body;
  if (!attendanceId || !reason) {
    return res.status(400).json({ message: 'attendanceId and reason are required' });
  }
  const attendance = await Attendance.findById(attendanceId);
  if (!attendance) return res.status(404).json({ message: 'Attendance record not found' });
  // Ensure the student owns the attendance record
  if (attendance.student.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Cannot request correction for another student' });
  }
  const request = await CorrectionRequest.create({
    attendance: attendanceId,
    student: req.user._id,
    reason,
  });
  res.status(201).json(request);
});

// @desc    Get pending correction requests (teacher for their classes or admin)
// @route   GET /api/attendance/corrections
// @access  Private (teacher/admin)
const getCorrections = asyncHandler(async (req, res) => {
  let filter = { status: 'pending' };
  if (req.user.role === 'teacher') {
    // Find classes taught by this teacher
    const myClasses = await Class.find({ teacher: req.user._id }).select('_id');
    const classIds = myClasses.map((c) => c._id);
    // Find attendance records that belong to those classes
    const attendances = await Attendance.find({ class: { $in: classIds } }).select('_id');
    const attendanceIds = attendances.map((a) => a._id);
    filter.attendance = { $in: attendanceIds };
  }
  const requests = await CorrectionRequest.find(filter)
    .populate('attendance')
    .populate('student', 'name email');
  res.json(requests);
});

// @desc    Review (approve/reject) a correction request
// @route   PATCH /api/attendance/corrections/:id/review
// @access  Private (teacher of class or admin)
const reviewCorrection = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { decision } = req.body; // expected 'approved' or 'rejected'
  if (!['approved', 'rejected'].includes(decision)) {
    return res.status(400).json({ message: "Decision must be 'approved' or 'rejected'" });
  }
  const request = await CorrectionRequest.findById(id).populate('attendance');
  if (!request) return res.status(404).json({ message: 'Correction request not found' });
  // Authorization check
  if (req.user.role === 'teacher') {
    const classObj = await Class.findById(request.attendance.class);
    if (!classObj || classObj.teacher.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to review this request' });
    }
  }
  // Update request status
  request.status = decision;
  request.reviewedBy = req.user._id;
  request.reviewedAt = new Date();
  await request.save();
  // If approved, optionally update the attendance status (business rule – we keep original for now)
  if (decision === 'approved') {
    // Example: allow teacher to modify attendance status via additional field (not implemented here)
  }
  res.json(request);
});

module.exports = {
  markAttendance,
  getMyAttendance,
  getClassAttendance,
  submitCorrection,
  getCorrections,
  reviewCorrection,
};
