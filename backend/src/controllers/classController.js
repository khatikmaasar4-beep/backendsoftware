const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

const Class = require('../models/Class');

// @desc    Get all classes
// @route   GET /api/classes
// @access  Private/Admin
const getClasses = asyncHandler(async (req, res) => {
  const classes = await Class.find().populate('teacher');
  res.json(classes);
});

// @desc    Get single class
// @route   GET /api/classes/:id
// @access  Private/Admin
const getClass = asyncHandler(async (req, res) => {
  const classObj = await Class.findById(req.params.id).populate('teacher');
  if (!classObj) return res.status(404).json({ message: 'Class not found' });
  res.json(classObj);
});

// @desc    Create new class
// @route   POST /api/classes
// @access  Private/Admin
const createClass = asyncHandler(async (req, res) => {
  const { name, teacher, description } = req.body;
  if (!name || !teacher) return res.status(400).json({ message: 'Name and teacher are required' });
  const classObj = await Class.create({ name, teacher, description });
  res.status(201).json(classObj);
});

// @desc    Update class
// @route   PUT /api/classes/:id
// @access  Private/Admin
const updateClass = asyncHandler(async (req, res) => {
  const updates = req.body;
  const classObj = await Class.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  if (!classObj) return res.status(404).json({ message: 'Class not found' });
  res.json(classObj);
});

// @desc    Delete class
// @route   DELETE /api/classes/:id
// @access  Private/Admin
const deleteClass = asyncHandler(async (req, res) => {
  const classObj = await Class.findByIdAndDelete(req.params.id);
  if (!classObj) return res.status(404).json({ message: 'Class not found' });
  res.json({ message: 'Class removed' });
});

module.exports = {
  getClasses,
  getClass,
  createClass,
  updateClass,
  deleteClass,
};
