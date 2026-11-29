// backend/src/initData.js
// Initialise mock JSON data if files are missing
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const dataDir = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.resolve(__dirname, '../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const writeIfMissing = (filename, generator) => {
  const filePath = path.join(dataDir, filename);
  let shouldWrite = !fs.existsSync(filePath);
  if (!shouldWrite) {
    try {
      const content = fs.readFileSync(filePath, 'utf-8').trim();
      if (!content || content === '[]') {
        shouldWrite = true;
      }
    } catch {
      shouldWrite = true;
    }
  }
  if (shouldWrite) {
    const data = generator();
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    console.log(`Initialized ${filename}`);
  }
};

// Users – demo admin, teacher, student (password: 123456)
writeIfMissing('users.json', () => {
  const hash = bcrypt.hashSync('123456', 10);
  return [
    { id: 'user-1', name: 'Admin User', email: 'admin@test.com', password: hash, role: 'admin' },
    { id: 'user-2', name: 'Teacher User', email: 'teacher@test.com', password: hash, role: 'teacher' },
    { id: 'user-3', name: 'Student User', email: 'student@test.com', password: hash, role: 'student' }
  ];
});

// Students – 30 mock students
writeIfMissing('students.json', () => {
  const arr = [];
  for (let i = 1; i <= 30; i++) {
    arr.push({ id: `stu-${i}`, name: `Student ${i}`, email: `student${i}@example.com`, class: null });
  }
  return arr;
});

// Teachers – 8 mock teachers
writeIfMissing('teachers.json', () => {
  const arr = [];
  for (let i = 1; i <= 8; i++) {
    arr.push({ id: `teach-${i}`, name: `Teacher ${i}`, email: `teacher${i}@example.com`, classes: [] });
  }
  return arr;
});

// Classes – 6 B.Tech classes, assign each to first six teachers
writeIfMissing('classes.json', () => {
  const arr = [];
  const subjects = ['CSE', 'ECE', 'ME', 'CE', 'EE', 'IT'];
  for (let i = 1; i <= 6; i++) {
    arr.push({
      id: `class-${i}`,
      name: `B.Tech ${subjects[i - 1]} Year ${i}`,
      teacher: `teach-${i}`,
      description: `B.Tech ${subjects[i - 1]} class`
    });
  }
  return arr;
});

// Attendance – 100 random records
writeIfMissing('attendance.json', () => {
  const arr = [];
  const statuses = ['present', 'absent', 'late'];
  for (let i = 1; i <= 100; i++) {
    const studentId = `stu-${Math.ceil(Math.random() * 30)}`;
    const classId = `class-${Math.ceil(Math.random() * 6)}`;
    const date = new Date(Date.now() - Math.floor(Math.random() * 30) * 86400000)
      .toISOString()
      .split('T')[0];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    arr.push({ id: `att-${i}`, studentId, classId, date, status });
  }
  return arr;
});

// Correction Requests – 5 demo pending requests
writeIfMissing('corrections.json', () => {
  const arr = [];
  for (let i = 1; i <= 5; i++) {
    arr.push({
      id: `corr-${i}`,
      attendanceId: `att-${i}`,
      studentId: `stu-${i}`,
      reason: `Reason ${i}`,
      status: 'pending',
      reviewedBy: null,
      reviewedAt: null
    });
  }
  return arr;
});

module.exports = {};
