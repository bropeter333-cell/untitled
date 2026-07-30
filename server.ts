import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { createServer as createViteServer } from 'vite';
import { db } from './server/db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'metco_secret_jwt_key_2026_akyem_asene';
const PORT = 3000;

const app = express();
app.use(express.json());

// Helper to generate JWT token
const generateToken = (user: any) => {
  return jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
      studentId: user.studentId,
      staffId: user.staffId,
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Authentication Middleware
const authenticateToken = (req: any, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token missing' });
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Role Check Middleware
const requireRole = (roles: string[]) => {
  return (req: any, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Unauthorized access for your role' });
    }
    next();
  };
};

// ==========================================
// API ROUTES
// ==========================================

// Health Check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', college: 'Methodist College of Education (METCO)', location: 'Akyem Asene Aboabo' });
});

// AUTHENTICATION ENDPOINTS
app.post('/api/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const users = db.get('users');
  const user = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials. User not found.' });
  }

  const isPasswordValid = bcrypt.compareSync(password, user.passwordHash);
  if (!isPasswordValid) {
    return res.status(401).json({ error: 'Invalid credentials. Incorrect password.' });
  }

  const token = generateToken(user);
  const { passwordHash, ...userWithoutPassword } = user;
  res.json({ token, user: userWithoutPassword });
});

app.post('/api/auth/register', (req: Request, res: Response) => {
  const { name, email, password, role, phone, department } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  const users = db.get('users');
  const existing = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ error: 'User with this email already exists' });
  }

  const newUserRole = role && ['admin', 'lecturer', 'student'].includes(role) ? role : 'student';
  const salt = bcrypt.genSaltSync(10);
  const passwordHash = bcrypt.hashSync(password, salt);
  const userId = 'usr_' + Date.now();

  const newUser = {
    id: userId,
    name,
    email,
    passwordHash,
    role: newUserRole,
    phone: phone || '',
    department: department || 'General Studies',
    studentId: newUserRole === 'student' ? `MET/${new Date().getFullYear()}/${Math.floor(1000 + Math.random() * 9000)}` : undefined,
    staffId: newUserRole !== 'student' ? `MET/STAFF/${Math.floor(100 + Math.random() * 900)}` : undefined,
    status: 'active',
    createdAt: new Date().toISOString().split('T')[0],
  };

  db.addItem('users', newUser);

  // If student role, create student record as well
  if (newUserRole === 'student') {
    db.addItem('students', {
      id: 'std_' + Date.now(),
      userId: newUser.id,
      indexNumber: newUser.studentId,
      fullName: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      programme: 'B.Ed. Upper Primary Education (Mathematics & Science)',
      level: '100',
      cgpa: 3.5,
      feePaid: 4500,
      feeTotal: 4500,
      status: 'Active'
    });
  }

  const token = generateToken(newUser);
  const { passwordHash: _, ...userClean } = newUser;
  res.status(201).json({ token, user: userClean });
});

app.get('/api/auth/me', authenticateToken, (req: any, res: Response) => {
  const users = db.get('users');
  const user = users.find((u: any) => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  const { passwordHash, ...userClean } = user;
  res.json({ user: userClean });
});

// PUBLIC DATA ENDPOINTS

// Website Settings
app.get('/api/settings', (req: Request, res: Response) => {
  res.json(db.get('settings'));
});

app.put('/api/settings', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  db.set('settings', { ...db.get('settings'), ...req.body });
  res.json(db.get('settings'));
});

// Departments & Programmes
app.get('/api/departments', (req: Request, res: Response) => {
  res.json(db.get('departments'));
});

app.post('/api/departments', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  const newDept = { id: 'dept_' + Date.now(), ...req.body, programmesCount: 0 };
  db.addItem('departments', newDept);
  res.status(201).json(newDept);
});

app.delete('/api/departments/:id', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  db.deleteItem('departments', req.params.id);
  res.json({ success: true });
});

app.get('/api/programmes', (req: Request, res: Response) => {
  res.json(db.get('programmes'));
});

app.post('/api/programmes', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  const newProg = { id: 'prg_' + Date.now(), ...req.body };
  db.addItem('programmes', newProg);
  res.status(201).json(newProg);
});

// Courses
app.get('/api/courses', (req: Request, res: Response) => {
  res.json(db.get('courses'));
});

app.post('/api/courses', authenticateToken, requireRole(['admin', 'lecturer']), (req: Request, res: Response) => {
  const newCourse = { id: 'crs_' + Date.now(), ...req.body };
  db.addItem('courses', newCourse);
  res.status(201).json(newCourse);
});

app.delete('/api/courses/:id', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  db.deleteItem('courses', req.params.id);
  res.json({ success: true });
});

// News
app.get('/api/news', (req: Request, res: Response) => {
  res.json(db.get('news'));
});

app.post('/api/news', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  const newItem = { id: 'news_' + Date.now(), date: new Date().toISOString().split('T')[0], ...req.body };
  db.addItem('news', newItem);
  res.status(201).json(newItem);
});

app.put('/api/news/:id', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  const updated = db.updateItem('news', req.params.id, req.body);
  res.json(updated);
});

app.delete('/api/news/:id', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  db.deleteItem('news', req.params.id);
  res.json({ success: true });
});

// Events
app.get('/api/events', (req: Request, res: Response) => {
  res.json(db.get('events'));
});

app.post('/api/events', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  const newEvt = { id: 'evt_' + Date.now(), isUpcoming: true, ...req.body };
  db.addItem('events', newEvt);
  res.status(201).json(newEvt);
});

app.delete('/api/events/:id', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  db.deleteItem('events', req.params.id);
  res.json({ success: true });
});

// Gallery
app.get('/api/gallery', (req: Request, res: Response) => {
  res.json(db.get('gallery'));
});

app.post('/api/gallery', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  const newItem = { id: 'gal_' + Date.now(), date: new Date().toISOString().split('T')[0], ...req.body };
  db.addItem('gallery', newItem);
  res.status(201).json(newItem);
});

app.delete('/api/gallery/:id', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  db.deleteItem('gallery', req.params.id);
  res.json({ success: true });
});

// Hero Media
app.get('/api/hero', (req: Request, res: Response) => {
  res.json(db.get('heroMedia'));
});

app.post('/api/hero', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  const newItem = { id: 'hm_' + Date.now(), active: true, ...req.body };
  db.addItem('heroMedia', newItem);
  res.status(201).json(newItem);
});

app.delete('/api/hero/:id', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  db.deleteItem('heroMedia', req.params.id);
  res.json({ success: true });
});

// Admissions Applications
app.get('/api/admissions', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  res.json(db.get('admissions'));
});

app.post('/api/admissions/apply', (req: Request, res: Response) => {
  const { fullName, email, phone, programme, wassceAggregate, address } = req.body;
  if (!fullName || !email || !phone || !programme) {
    return res.status(400).json({ error: 'Please provide all required application details' });
  }
  const appNo = `MET/ADM/2026/${Math.floor(100 + Math.random() * 900)}`;
  const newApp = {
    id: 'adm_' + Date.now(),
    applicationNo: appNo,
    fullName,
    email,
    phone,
    programme,
    wassceAggregate: wassceAggregate || 14,
    status: 'Pending',
    dateApplied: new Date().toISOString().split('T')[0],
    address: address || 'N/A'
  };
  db.addItem('admissions', newApp);
  res.status(201).json({ message: 'Application submitted successfully', applicationNo: appNo, application: newApp });
});

app.get('/api/admissions/status/:appNo', (req: Request, res: Response) => {
  const admissions = db.get('admissions');
  const appItem = admissions.find((a: any) => a.applicationNo.toUpperCase() === req.params.appNo.toUpperCase());
  if (!appItem) {
    return res.status(404).json({ error: 'Application record not found. Please verify your Application Serial Number.' });
  }
  res.json(appItem);
});

app.put('/api/admissions/:id/status', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  const { status } = req.body;
  const updated = db.updateItem('admissions', req.params.id, { status });
  res.json(updated);
});

// Contact Messages
app.post('/api/contact', (req: Request, res: Response) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }
  const newMsg = {
    id: 'msg_' + Date.now(),
    name,
    email,
    phone: phone || '',
    subject: subject || 'General Inquiry',
    message,
    date: new Date().toISOString().split('T')[0],
    status: 'Unread'
  };
  db.addItem('contactMessages', newMsg);
  res.status(201).json({ message: 'Message submitted successfully. METCO will get back to you shortly.' });
});

app.get('/api/contact', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  res.json(db.get('contactMessages'));
});

// STUDENT & LECTURER SPECIFIC DASHBOARD DATA

// Students List (Admin)
app.get('/api/students', authenticateToken, requireRole(['admin', 'lecturer']), (req: Request, res: Response) => {
  res.json(db.get('students'));
});

app.post('/api/students', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  const newStudent = { id: 'std_' + Date.now(), ...req.body };
  db.addItem('students', newStudent);
  res.status(201).json(newStudent);
});

// Lecturers List (Admin)
app.get('/api/lecturers', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  res.json(db.get('lecturers'));
});

// Timetable
app.get('/api/timetables', (req: Request, res: Response) => {
  res.json(db.get('timetables'));
});

// Academic Results
app.get('/api/results', authenticateToken, (req: any, res: Response) => {
  const results = db.get('results');
  if (req.user.role === 'student') {
    return res.json(results.filter((r: any) => r.studentId === req.user.id || r.studentName.includes(req.user.name)));
  }
  res.json(results);
});

app.post('/api/results', authenticateToken, requireRole(['admin', 'lecturer']), (req: Request, res: Response) => {
  const newResult = { id: 'res_' + Date.now(), ...req.body };
  db.addItem('results', newResult);
  res.status(201).json(newResult);
});

// Attendance
app.get('/api/attendance', authenticateToken, (req: any, res: Response) => {
  const attendance = db.get('attendance');
  if (req.user.role === 'student') {
    return res.json(attendance.filter((a: any) => a.studentId === req.user.id || a.studentName.includes(req.user.name)));
  }
  res.json(attendance);
});

app.post('/api/attendance', authenticateToken, requireRole(['admin', 'lecturer']), (req: Request, res: Response) => {
  const record = { id: 'att_' + Date.now(), date: new Date().toISOString().split('T')[0], ...req.body };
  db.addItem('attendance', record);
  res.status(201).json(record);
});

// Fees
app.get('/api/fees', authenticateToken, (req: any, res: Response) => {
  const fees = db.get('fees');
  if (req.user.role === 'student') {
    return res.json(fees.filter((f: any) => f.studentId === req.user.id || f.studentName.includes(req.user.name)));
  }
  res.json(fees);
});

// Assignments
app.get('/api/assignments', (req: Request, res: Response) => {
  res.json(db.get('assignments'));
});

app.post('/api/assignments', authenticateToken, requireRole(['admin', 'lecturer']), (req: Request, res: Response) => {
  const newAsg = { id: 'asg_' + Date.now(), submittedCount: 0, totalStudents: 45, ...req.body };
  db.addItem('assignments', newAsg);
  res.status(201).json(newAsg);
});

// Announcements
app.get('/api/announcements', (req: Request, res: Response) => {
  res.json(db.get('announcements'));
});

app.post('/api/announcements', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  const newAnc = { id: 'anc_' + Date.now(), date: new Date().toISOString().split('T')[0], ...req.body };
  db.addItem('announcements', newAnc);
  res.status(201).json(newAnc);
});

// Overview Stats (Dashboard)
app.get('/api/stats', authenticateToken, (req: Request, res: Response) => {
  const students = db.get('students');
  const lecturers = db.get('lecturers');
  const departments = db.get('departments');
  const programmes = db.get('programmes');
  const admissions = db.get('admissions');
  const courses = db.get('courses');

  res.json({
    totalStudents: students.length + 2450, // Real Ghanaian College total scale
    totalLecturers: lecturers.length + 118,
    totalDepartments: departments.length,
    totalProgrammes: programmes.length,
    totalCourses: courses.length,
    pendingAdmissions: admissions.filter((a: any) => a.status === 'Pending' || a.status === 'Under Review').length,
    acceptedAdmissions: admissions.filter((a: any) => a.status === 'Accepted').length,
    academicYear: db.get('settings').academicYear,
  });
});

// Users List (Admin)
app.get('/api/users', authenticateToken, requireRole(['admin']), (req: Request, res: Response) => {
  const users = db.get('users').map(({ passwordHash, ...u }: any) => u);
  res.json(users);
});

// ==========================================
// VITE MIDDLEWARE & SERVING
// ==========================================
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[METCO Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
