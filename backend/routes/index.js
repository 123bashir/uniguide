const express = require('express');
const router = express.Router();

// Import individual route modules
const announcements = require('./announcements');
const news = require('./news');
const pdfs = require('./pdfs');
const pastQuestions = require('./pastQuestions');
const utme = require('./utme');
const uploads = require('./uploads');
const auth = require('./auth');
const profile = require('./profile');

// Mount routes
router.use('/', auth); // auth routes like /login, /signup
router.use('/announcements', announcements);
router.use('/news', news);
router.use('/pdfs', pdfs);
router.use('/past-questions', pastQuestions);
router.use('/utme', utme);
router.use('/uploads', uploads);
router.use('/profile', profile);

module.exports = router;
