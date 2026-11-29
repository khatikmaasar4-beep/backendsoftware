// backend/src/controllers/classController.js
// Class CRUD using JSON file storage
const { readJSON, writeJSON } = require('../../utils/storage');

// Helper to generate simple IDs
const generateId = (prefix) => `${prefix}-${Date.now()}`;

// @desc    Get all classes
// @route   GET /api/classes
// @access  Private/Admin
const getClasses = (req, res) => {
  const classes = readJSON('classes.json');
  res.json(classes);
};

// @desc    Get single class
// @route   GET /api/classes/:id
// @access  Private/Admin
const getClass = (req, res) => {
  const classes = readJSON('classes.json');
  const classObj = classes.find((c) => c.id === req.params.id);
  if (!classObj) return res.status(404).json({ message: 'Class not found' });
  res.json(classObj);
};

// @desc    Create new class
// @route   POST /api/classes
// @access  Private/Admin
const createClass = (req, res) => {
  const { name, teacher, description } = req.body;
  if (!name || !teacher) {
    return res.status(400).json({ message: 'Name and teacher are required' });
  }
  const classes = readJSON('classes.json');
  const newClass = {
    id: generateId('class'),
    name,
    teacher,
    description: description || '',
  };
  classes.push(newClass);
  writeJSON('classes.json', classes);
  res.status(201).json(newClass);
};

// @desc    Update class
// @route   PUT /api/classes/:id
// @access  Private/Admin
const updateClass = (req, res) => {
  const updates = req.body;
  const classes = readJSON('classes.json');
  const idx = classes.findIndex((c) => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Class not found' });
  const updated = { ...classes[idx], ...updates, id: classes[idx].id };
  classes[idx] = updated;
  writeJSON('classes.json', classes);
  res.json(updated);
};

// @desc    Delete class
// @route   DELETE /api/classes/:id
// @access  Private/Admin
const deleteClass = (req, res) => {
  let classes = readJSON('classes.json');
  const exists = classes.some((c) => c.id === req.params.id);
  if (!exists) return res.status(404).json({ message: 'Class not found' });
  classes = classes.filter((c) => c.id !== req.params.id);
  writeJSON('classes.json', classes);
  res.json({ message: 'Class removed' });
};

module.exports = {
  getClasses,
  getClass,
  createClass,
  updateClass,
  deleteClass,
};
