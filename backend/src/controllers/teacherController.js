// backend/src/controllers/teacherController.js
// Teacher CRUD using JSON file storage
const { readJSON, writeJSON } = require('../../utils/storage');

// Helper to generate simple IDs
const generateId = prefix => `${prefix}-${Date.now()}`;

// Get all teachers
function getTeachers(req, res) {
  const teachers = readJSON('teachers.json');
  res.json(teachers);
}

// Get single teacher
function getTeacher(req, res) {
  const teachers = readJSON('teachers.json');
  const teacher = teachers.find(t => t.id === req.params.id);
  if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
  res.json(teacher);
}

// Create teacher (admin only – route already protected)
function createTeacher(req, res) {
  const { name, email, classes } = req.body;
  if (!name || !email) return res.status(400).json({ message: 'Name and email required' });
  const teachers = readJSON('teachers.json');
  if (teachers.some(t => t.email.toLowerCase() === email.toLowerCase())) {
    return res.status(400).json({ message: 'Teacher with this email already exists' });
  }
  const newTeacher = { id: generateId('teach'), name, email, classes: classes || [] };
  teachers.push(newTeacher);
  writeJSON('teachers.json', teachers);
  res.status(201).json(newTeacher);
}

// Update teacher
function updateTeacher(req, res) {
  const updates = req.body;
  const teachers = readJSON('teachers.json');
  const idx = teachers.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Teacher not found' });
  const updated = { ...teachers[idx], ...updates };
  teachers[idx] = updated;
  writeJSON('teachers.json', teachers);
  res.json(updated);
}

// Delete teacher
function deleteTeacher(req, res) {
  let teachers = readJSON('teachers.json');
  const exists = teachers.some(t => t.id === req.params.id);
  if (!exists) return res.status(404).json({ message: 'Teacher not found' });
  teachers = teachers.filter(t => t.id !== req.params.id);
  writeJSON('teachers.json', teachers);
  res.json({ message: 'Teacher removed' });
}

module.exports = { getTeachers, getTeacher, createTeacher, updateTeacher, deleteTeacher };
