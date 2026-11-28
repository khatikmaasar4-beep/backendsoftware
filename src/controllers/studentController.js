// src/controllers/studentController.js
const { readJSON, writeJSON } = require('../../utils/storage');

// Helper to generate simple incremental IDs
const generateId = (prefix) => `${prefix}-${Date.now()}`;

// @desc Get all students
const getStudents = (req, res) => {
  const students = readJSON('students.json');
  res.json(students);
};

// @desc Get single student
const getStudent = (req, res) => {
  const students = readJSON('students.json');
  const student = students.find((s) => s.id === req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
};

// @desc Create new student
const createStudent = (req, res) => {
  const { name, email, class: classId } = req.body;
  if (!name || !email) return res.status(400).json({ message: 'Name and email required' });
  const students = readJSON('students.json');
  if (students.some((s) => s.email === email)) {
    return res.status(400).json({ message: 'Student with this email already exists' });
  }
  const newStudent = { id: generateId('stu'), name, email, class: classId || null };
  students.push(newStudent);
  writeJSON('students.json', students);
  res.status(201).json(newStudent);
};

// @desc Update student
const updateStudent = (req, res) => {
  const updates = req.body;
  const students = readJSON('students.json');
  const idx = students.findIndex((s) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Student not found' });
  const updated = { ...students[idx], ...updates };
  students[idx] = updated;
  writeJSON('students.json', students);
  res.json(updated);
};

// @desc Delete student
const deleteStudent = (req, res) => {
  let students = readJSON('students.json');
  const exists = students.some((s) => s.id === req.params.id);
  if (!exists) return res.status(404).json({ message: 'Student not found' });
  students = students.filter((s) => s.id !== req.params.id);
  writeJSON('students.json', students);
  res.json({ message: 'Student removed' });
};

module.exports = { getStudents, getStudent, createStudent, updateStudent, deleteStudent };
