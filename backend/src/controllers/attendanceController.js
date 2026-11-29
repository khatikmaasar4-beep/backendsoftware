// backend/src/controllers/attendanceController.js
// Attendance and correction request controller using JSON file storage
const { readJSON, writeJSON } = require('../../utils/storage');

// Helper to generate simple IDs
const generateId = (prefix) => `${prefix}-${Date.now()}`;

// @desc    Mark attendance for a student in a class on a specific date
// @route   POST /api/attendance/mark
// @access  Private (teacher or admin)
const markAttendance = (req, res) => {
  const { studentId, classId, date, status } = req.body;
  if (!studentId || !classId || !date || !status) {
    return res.status(400).json({ message: 'studentId, classId, date and status are required' });
  }

  // Verify that the class belongs to the teacher if role is teacher
  if (req.user.role === 'teacher') {
    const classes = readJSON('classes.json');
    const classObj = classes.find((c) => c.id === classId);
    if (!classObj) return res.status(404).json({ message: 'Class not found' });
    if (classObj.teacher !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to record attendance for this class' });
    }
  }

  const attendance = readJSON('attendance.json');
  const duplicate = attendance.some(
    (a) => a.studentId === studentId && a.classId === classId && a.date === date
  );
  if (duplicate) {
    return res.status(400).json({ message: 'Attendance already recorded for this student, class and date' });
  }

  const record = {
    id: generateId('att'),
    studentId,
    classId,
    date,
    status,
    createdAt: new Date().toISOString(),
  };
  attendance.push(record);
  writeJSON('attendance.json', attendance);
  res.status(201).json(record);
};

// @desc    Get attendance records for the logged-in student
// @route   GET /api/attendance/my
// @access  Private (student)
const getMyAttendance = (req, res) => {
  const attendance = readJSON('attendance.json');
  const classes = readJSON('classes.json');
  const records = attendance
    .filter((a) => a.studentId === req.user.id)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map((a) => {
      const cls = classes.find((c) => c.id === a.classId);
      return {
        ...a,
        className: cls ? cls.name : null,
      };
    });
  res.json(records);
};

// @desc    Get attendance for a specific class (admin/teacher of that class)
// @route   GET /api/attendance/class/:classId
// @access  Private (admin or teacher of class)
const getClassAttendance = (req, res) => {
  const { classId } = req.params;
  const classes = readJSON('classes.json');
  const classObj = classes.find((c) => c.id === classId);
  if (!classObj) return res.status(404).json({ message: 'Class not found' });
  if (req.user.role === 'teacher' && classObj.teacher !== req.user.id) {
    return res.status(403).json({ message: 'Not authorized to view this class attendance' });
  }

  const attendance = readJSON('attendance.json');
  const students = readJSON('students.json');
  const records = attendance
    .filter((a) => a.classId === classId)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map((a) => {
      const stu = students.find((s) => s.id === a.studentId);
      return {
        ...a,
        studentName: stu ? stu.name : null,
        studentEmail: stu ? stu.email : null,
      };
    });
  res.json(records);
};

// @desc    Submit a correction request (student only)
// @route   POST /api/attendance/corrections
// @access  Private (student)
const submitCorrection = (req, res) => {
  const { attendanceId, reason } = req.body;
  if (!attendanceId || !reason) {
    return res.status(400).json({ message: 'attendanceId and reason are required' });
  }

  const attendance = readJSON('attendance.json');
  const record = attendance.find((a) => a.id === attendanceId);
  if (!record) return res.status(404).json({ message: 'Attendance record not found' });

  // Ensure the student owns the attendance record
  if (record.studentId !== req.user.id) {
    return res.status(403).json({ message: 'Cannot request correction for another student' });
  }

  const corrections = readJSON('corrections.json');
  const newRequest = {
    id: generateId('corr'),
    attendanceId,
    studentId: req.user.id,
    reason,
    status: 'pending',
    reviewedBy: null,
    reviewedAt: null,
    createdAt: new Date().toISOString(),
  };
  corrections.push(newRequest);
  writeJSON('corrections.json', corrections);
  res.status(201).json(newRequest);
};

// @desc    Get pending correction requests (teacher for their classes or admin)
// @route   GET /api/attendance/corrections
// @access  Private (teacher/admin)
const getCorrections = (req, res) => {
  const corrections = readJSON('corrections.json');
  let pending = corrections.filter((c) => c.status === 'pending');

  if (req.user.role === 'teacher') {
    const classes = readJSON('classes.json');
    const attendance = readJSON('attendance.json');
    const myClassIds = classes.filter((c) => c.teacher === req.user.id).map((c) => c.id);
    const myAttendanceIds = attendance
      .filter((a) => myClassIds.includes(a.classId))
      .map((a) => a.id);
    pending = pending.filter((c) => myAttendanceIds.includes(c.attendanceId));
  }

  res.json(pending);
};

// @desc    Review (approve/reject) a correction request
// @route   PATCH /api/attendance/corrections/:id/review
// @access  Private (teacher of class or admin)
const reviewCorrection = (req, res) => {
  const { id } = req.params;
  const { decision } = req.body; // expected 'approved' or 'rejected'
  if (!['approved', 'rejected'].includes(decision)) {
    return res.status(400).json({ message: "Decision must be 'approved' or 'rejected'" });
  }

  const corrections = readJSON('corrections.json');
  const idx = corrections.findIndex((c) => c.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Correction request not found' });

  const request = corrections[idx];
  if (req.user.role === 'teacher') {
    const attendance = readJSON('attendance.json');
    const classes = readJSON('classes.json');
    const attRecord = attendance.find((a) => a.id === request.attendanceId);
    const classObj = attRecord ? classes.find((c) => c.id === attRecord.classId) : null;
    if (!classObj || classObj.teacher !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to review this request' });
    }
  }

  corrections[idx] = {
    ...request,
    status: decision,
    reviewedBy: req.user.id,
    reviewedAt: new Date().toISOString(),
  };
  writeJSON('corrections.json', corrections);
  res.json(corrections[idx]);
};

module.exports = {
  markAttendance,
  getMyAttendance,
  getClassAttendance,
  submitCorrection,
  getCorrections,
  reviewCorrection,
};
