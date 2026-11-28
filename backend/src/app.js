const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');

// Load environment variables from root .env
dotenv.config({ path: path.join(__dirname, '../../.env') });

const app = express();

// Middleware
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Health check route - public endpoint
const fs = require('fs');
const path = require('path');
app.get('/api/health', (req, res) => {
  // Check if data folder exists relative to project root
  const dataFolder = path.resolve(__dirname, '../../data');
  const folderExists = fs.existsSync(dataFolder);
  res.json({ status: 'OK', dataFolder: folderExists ? 'present' : 'missing' });
});
// Legacy MongoDB health check removed

// Route imports (will be created if missing)
// const authRoutes = require('./routes/authRoutes');
// const studentRoutes = require('./routes/studentRoutes');
// const teacherRoutes = require('./routes/teacherRoutes');
// const classRoutes = require('./routes/classRoutes');
// const attendanceRoutes = require('./routes/attendanceRoutes');

// app.use('/api/auth', authRoutes);
// app.use('/api/students', studentRoutes);
// app.use('/api/teachers', teacherRoutes);
// app.use('/api/classes', classRoutes);
// app.use('/api/attendance', attendanceRoutes);
const studentRoutes = require('./routes/studentRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const classRoutes = require('./routes/classRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');

// app.use('/api/auth', authRoutes);
// app.use('/api/sudents', studentRoutes);
// // app.use('/api/teachers', teacherRoutes);
// app.use('/api/classes', classRoutes);
// app.use('/api/attendance', attendanceRoutes);
// app.use('/api/classes', classRoutes);
// app.use('/api/attendance', attendanceRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/classes', classRoutes);
app.use('/api/attendance', attendanceRoutes);

// Error handling middleware (will be created later)
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
app.use(notFound);
app.use(errorHandler);

module.exports = app;
