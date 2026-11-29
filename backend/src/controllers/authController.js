// backend/src/controllers/authController.js
// Authentication controller using JSON file storage
const jwt = require('jsonwebtoken');
const { readJSON, writeJSON } = require('../../utils/storage');
const bcrypt = require('bcryptjs');

// Generate JWT token
function generateToken(id, role) {
  if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is not configured');
}
return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

// Find user by email (case‑insensitive)
function findUserByEmail(email) {
  const users = readJSON('users.json');
  return users.find(u => u.email.toLowerCase() === email.toLowerCase());
}

// Register a new user (admin only). Role defaults to 'student'.
async function register(req, res) {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email and password are required' });
  }
  if (role && role === 'admin') {
    return res.status(400).json({ message: 'Cannot register admin via this endpoint' });
  }
  if (findUserByEmail(email)) {
    return res.status(400).json({ message: 'User already exists' });
  }
  const hashed = await bcrypt.hash(password, 10);
  const users = readJSON('users.json');
  const newUser = {
    id: `usr-${Date.now()}`,
    name,
    email,
    password: hashed,
    role: role || 'student'
  };
  users.push(newUser);
  writeJSON('users.json', users);
  const token = generateToken(newUser.id, newUser.role);
  const { password: _, ...rest } = newUser;
  res.status(201).json({ ...rest, token });
}

// Login existing user and issue JWT
async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Please provide email and password' });
  }
  const user = findUserByEmail(email);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const token = generateToken(user.id, user.role);
  const { password: _, ...rest } = user;
  res.json({ ...rest, token });
}

// Return profile of the authenticated user (no password field)
async function getMe(req, res) {
  const users = readJSON('users.json');
  const user = users.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  const { password: _, ...rest } = user;
  res.json(rest);
}

module.exports = { register, login, getMe };
