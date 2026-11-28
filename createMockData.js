// Ensure data directory exists
const fs = require('fs');
const path = require('path');
const dataDir = path.resolve('backend', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// users.json – demo admin, teacher, student (password: 123456, hashed)
const bcrypt = require('bcryptjs');
const hash = bcrypt.hashSync('123456', 10);
const users = [
  { id: 'user-1', name: 'Admin User', email: 'admin@test.com', password: hash, role: 'admin' },
  { id: 'user-2', name: 'Teacher User', email: 'teacher@test.com', password: hash, role: 'teacher' },
  { id: 'user-3', name: 'Student User', email: 'student@test.com', password: hash, role: 'student' }
];
fs.writeFileSync(path.join(dataDir, 'users.json'), JSON.stringify(users, null, 2));

// students.json – 30 mock students (only a few shown for brevity)
const students = [];
for (let i = 1; i <= 30; i++) {
  students.push({
    id: `stu-${i}`,
    name: `Student ${i}`,
    email: `student${i}@example.com`,
    class: null
  });
}
fs.writeFileSync(path.join(dataDir, 'students.json'), JSON.stringify(students, null, 2));

// teachers.json – 8 mock teachers
const teachers = [];
for (let i = 1; i <= 8; i++) {
  teachers.push({
    id: `teach-${i}`,
    name: `Teacher ${i}`,
    email: `teacher${i}@example.com`,
    classes: []
  });
}
fs.writeFileSync(path.join(dataDir, 'teachers.json'), JSON.stringify(teachers, null, 2));

// classes.json – 6 B.Tech classes, each assigned to a teacher
const classes = [];
for (let i = 1; i <= 6; i++) {
  classes.push({
    id: `class-${i}`,
    name: `B.Tech ${['CSE', 'ECE', 'ME', 'CE', 'EE', 'IT'][i-1]} Year ${i}`,
    teacher: `teach-${i}`,
    description: `B.Tech ${i} class`
  });
}
fs.writeFileSync(path.join(dataDir, 'classes.json'), JSON.stringify(classes, null, 2));

// attendance.json – generate 100 random attendance records across students/classes
const attendance = [];
const statuses = ['present', 'absent', 'late'];
for (let i = 1; i <= 100; i++) {
  const studentId = `stu-${Math.ceil(Math.random() * 30)}`;
  const classId = `class-${Math.ceil(Math.random() * 6)}`;
  const date = new Date(Date.now() - Math.floor(Math.random() * 30) * 86400000).toISOString().split('T')[0];
  const status = statuses[Math.floor(Math.random() * statuses.length)];
  attendance.push({ id: `att-${i}`, studentId, classId, date, status });
}
fs.writeFileSync(path.join(dataDir, 'attendance.json'), JSON.stringify(attendance, null, 2));

// correctionRequests.json – 5 demo requests
const correctionRequests = [];
for (let i = 1; i <= 5; i++) {
  correctionRequests.push({
    id: `corr-${i}`,
    attendanceId: `att-${i}`,
    studentId: `stu-${i}`,
    reason: `Reason ${i}`,
    status: 'pending',
    reviewedBy: null,
    reviewedAt: null
  });
}
fs.writeFileSync(path.join(dataDir, 'correctionRequests.json'), JSON.stringify(correctionRequests, null, 2));

console.log('Mock data files created in backend/data');
