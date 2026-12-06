const express = require('express');
const router = express.Router();

let announcements = [
  { id: 1, title: 'Second Semester Registration', content: 'Course registration closes Friday at 5:00 PM.', created_at: new Date().toISOString() },
  { id: 2, title: 'Library Maintenance', content: 'The central library will undergo maintenance this Saturday.', created_at: new Date().toISOString() },
];

// GET all announcements
router.get('/announcements', (req, res) => {
  res.json(announcements);
});

// POST new announcement
router.post('/announcements', (req, res) => {
  const content = req.body.content?.trim();
  if (!content) return res.status(400).json({ error: 'Content is required' });
  const item = { id: Date.now(), title: req.body.title || 'Campus update', content, created_at: new Date().toISOString() };
  announcements.unshift(item);
  res.status(201).json({ message: 'Announcement published successfully', announcement: item });
});

// DELETE announcement by id
router.delete('/announcements/:id', (req, res) => {
  announcements = announcements.filter((item) => String(item.id) !== req.params.id);
  res.json({ success: true, message: 'Announcement deleted successfully' });
});

module.exports = router;
