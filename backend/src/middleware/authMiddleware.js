const jwt = require('jsonwebtoken');
const { readJSON } = require('../../utils/storage');

// Helper to get user by id
const getUserById = (id) => {
  const users = readJSON('users.json');
  return users.find((u) => u.id === id);
};

// Protect routes – verifies JWT and attaches user to req.user
const protect = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }
    if (!token) {
      return res.status(401).json({ message: 'Not authorized, no token' });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'attendease-dev-secret');
    const user = getUserById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }
    // Attach user without password
    const { password, ...rest } = user;
    req.user = rest;
    next();
  } catch (error) {
    console.error(error);
    return res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

// Role based authorization – pass allowed roles e.g., ['admin','teacher']
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'User role not authorized' });
    }
    next();
  };
};

module.exports = { protect, authorize };
