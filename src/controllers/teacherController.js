const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

const Teacher = require('../models/Teacher');

// @desc    Get all teachers
// @route   GET /api/teachers
// @access  Private/Admin
const getTeachers = asyncHandler(async (req, res) => {
  const teachers = await Teacher.find().populate('classes');
  res.json(teachers);
});

// @desc    Get single teacher
// @route   GET /api/teachers/:id
// @access  Private/Admin
const getTeacher = asyncHandler(async (req, res) => {
  const teacher = await Teacher.findById(req.params.id).populate('classes');
  if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
  res.json(teacher);
});

// @desc    Create teacher
// @route   POST /api/teachers
// @access  Private/Admin
const createTeacher = asyncHandler(async (req, res) => {
  const { name, email, classes } = req.body;
  if (!name || !email) return res.status(400).json({ message: 'Name and email required' });
  const exists = await Teacher.findOne({ email });
  if (exists) return res.status(400).json({ message: 'Teacher with this email already exists' });
  const teacher = await Teacher.create({ name, email, classes });
  res.status(201).json(teacher);
});

// @desc    Update teacher
// @route   PUT /api/teachers/:id
// @access  Private/Admin
const updateTeacher = asyncHandler(async (req, res) => {
  const updates = req.body;
  const teacher = await Teacher.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
  res.json(teacher);
});

// @desc    Delete teacher
// @route   DELETE /api/teachers/:id
// @access  Private/Admin
const deleteTeacher = asyncHandler(async (req, res) => {
  const teacher = await Teacher.findByIdAndDelete(req.params.id);
  if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
  res.json({ message: 'Teacher removed' });
});

module.exports = {
  getTeachers,
  getTeacher,
  createTeacher,
  updateTeacher,
  deleteTeacher,
};
