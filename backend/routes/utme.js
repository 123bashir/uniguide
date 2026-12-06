const express = require('express');
const router = express.Router();

const mockUser = {
  id: 1,
  name: 'EduGuide Student',
  email: 'student@eduguide.com',
  reg_no: 'NWU/CS/2026/001',
  department: 'Computer Science',
  year: '3',
};

// Mock data
const mockDepartments = [
  { department: 'Computer Science' },
  { department: 'Mathematics' },
  { department: 'General Studies' },
];

const mockSemesters = [
  { semester: 'First Semester' },
  { semester: 'Second Semester' },
];

const mockSessions = [
  { session: '2025/2026' },
  { session: '2024/2025' },
];

const mockUtmeData = [
  { id: 1, title: 'UTME Mock Paper 2025', session: '2025/2026', created_at: new Date().toISOString() },
  { id: 2, title: 'UTME Practice Paper 2024', session: '2024/2025', created_at: new Date().toISOString() },
];

// GET departments
router.get('/departments', (req, res) => {
  res.json(mockDepartments);
});

// GET semesters
router.get('/semesters', (req, res) => {
  res.json(mockSemesters);
});

// GET sessions
router.get('/sessions', (req, res) => {
  res.json(mockSessions);
});

// GET user info (requires auth)
router.get('/user_info', (req, res) => {
  const { email } = req.query;
  res.json(email ? mockUser : {});
});

// GET past UTME list with pagination
router.get('/past-utme', (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const offset = (page - 1) * limit;
  const paginatedUtme = mockUtmeData.slice(offset, offset + limit);
  res.json({
    total: mockUtmeData.length,
    utme: paginatedUtme,
    currentPage: Number(page),
    perPage: Number(limit),
    totalPages: Math.ceil(mockUtmeData.length / limit),
  });
});

// POST upload past UTME (protected, file upload)
// For brevity, not implementing file handling here
router.post('/past-utme', (req, res) => {
  res.status(501).json({ message: 'Use the Lecture Notes upload option' });
});

module.exports = router;
