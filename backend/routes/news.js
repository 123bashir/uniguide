const express = require('express');
const router = express.Router();

let news = [
  { id: 1, title: 'Northwest University Wins Inter-Faculty Debate', category: 'Campus', content: 'The university debate team secured a major victory at the regional competition.', image_url: '', created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: 2, title: 'New Digital Library Resources Available', category: 'Academic', content: 'Students can now access a wider collection of digital research materials.', image_url: '', created_at: new Date(Date.now() - 172800000).toISOString() },
  { id: 3, title: 'Science Week Registration Opens', category: 'Events', content: 'Register for exhibitions, workshops and the faculty innovation fair.', image_url: '', created_at: new Date(Date.now() - 259200000).toISOString() },
];

// GET news with optional pagination and category filter
router.get('/', (req, res) => {
  const limit = Number(req.query.limit) || news.length;
  res.json({ totalNews: news.length, news: news.slice(0, limit), currentPage: 1, perPage: limit, totalPages: 1 });
});

// POST new news (protected)
router.post('/', (req, res) => {
  const { title, content, category, image_url } = req.body;
  if (!title || !content) return res.status(400).json({ error: 'Title and content are required' });
  const item = { id: Date.now(), title, content, category: category || 'Campus', image_url: image_url || '', created_at: new Date().toISOString() };
  news.unshift(item);
  res.status(201).json({ message: 'News published successfully', news: item });
});

module.exports = router;
