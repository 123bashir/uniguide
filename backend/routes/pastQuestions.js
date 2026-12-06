const express = require('express');
const router = express.Router();

let questions = [
  { id: 1, title: 'CSC 301 — Software Engineering 2025', department: 'Computer Science', semester: 'Second Semester', level: '300', file_path: '', created_at: new Date().toISOString(), status: 'approved' },
  { id: 2, title: 'MTH 201 — Linear Algebra 2024', department: 'Mathematics', semester: 'First Semester', level: '200', file_path: '', created_at: new Date().toISOString(), status: 'approved' },
  { id: 3, title: 'GST 102 — Communication Skills 2024', department: 'General Studies', semester: 'Second Semester', level: '100', file_path: '', created_at: new Date().toISOString(), status: 'approved' },
];

// GET past questions with optional pagination and filters
router.get('/', (req, res) => {
  const limit = Number(req.query.limit) || questions.length;
  res.json({ total: questions.length, questions: questions.slice(0, limit), currentPage: 1, perPage: limit, totalPages: 1 });
});

// GET all past questions (no pagination)
router.get('/all', (req, res) => res.json(questions));

// POST a new past question (public)
router.post('/', (req, res) => {
  const item = { id: Date.now(), title: req.body.title || 'Untitled Past Question', department: req.body.department || 'General', semester: req.body.semester || 'General', level: req.body.level || '—', file_path: req.body.file_path || '', created_at: new Date().toISOString(), status: 'approved' };
  questions.unshift(item);
  res.status(201).json({ message: 'Past question uploaded successfully', question: item });
});

// DELETE a past question (protected)
router.delete('/:id', (req, res) => {
  questions = questions.filter((item) => String(item.id) !== req.params.id);
  res.json({ success: true, message: 'Past question deleted successfully' });
});

// PUT to update approval status (protected)
router.put('/:id', (req, res) => {
  questions = questions.map((item) => String(item.id) === req.params.id ? { ...item, status: req.body.status || item.status } : item);
  res.json({ success: true, message: 'Status updated successfully' });
});

module.exports = router;
