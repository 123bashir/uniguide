const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDirectory = path.join(__dirname, '../../uploads/documents');
const catalogFile = path.join(uploadDirectory, 'documents.json');
fs.mkdirSync(uploadDirectory, { recursive: true });

const defaultPdfs = [
  { id: 1, title: 'Introduction to Algorithms', department: 'Computer Science', level: '300', semester: 'First Semester', file_path: '', created_at: new Date().toISOString() },
  { id: 2, title: 'Database Systems Lecture Guide', department: 'Computer Science', level: '400', semester: 'First Semester', file_path: '', created_at: new Date().toISOString() },
  { id: 3, title: 'Calculus II Revision Pack', department: 'Mathematics', level: '200', semester: 'Second Semester', file_path: '', created_at: new Date().toISOString() },
];

let pdfs = defaultPdfs;
if (fs.existsSync(catalogFile)) {
  try { pdfs = JSON.parse(fs.readFileSync(catalogFile, 'utf8')); } catch (_) {}
}

const saveCatalog = () => fs.writeFileSync(catalogFile, JSON.stringify(pdfs, null, 2));

const storage = multer.diskStorage({
  destination: uploadDirectory,
  filename(req, file, cb) {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname).toLowerCase()}`;
    cb(null, unique);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter(req, file, cb) {
    const allowed = /pdf|msword|vnd\.openxmlformats-officedocument\.wordprocessingml\.document|text\/plain|zip|vnd\.ms-powerpoint|vnd\.openxmlformats-officedocument\.presentationml\.presentation/;
    if (allowed.test(file.mimetype) || /\.pdf$|\.docx?$|\.txt$|\.pptx?$|\.zip$/i.test(file.originalname)) return cb(null, true);
    cb(new Error('Only PDF, Word, text, presentation or ZIP documents are allowed'));
  },
});

// GET PDFs with optional filters
router.get('/', (req, res) => {
  const limit = Number(req.query.limit) || pdfs.length;
  res.json({ total: pdfs.length, pdfs: pdfs.slice(0, limit), currentPage: 1, perPage: limit, totalPages: 1 });
});

// POST new PDF (file upload)
router.post('/', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Document file is required' });
  const item = {
    id: Date.now(),
    title: req.body.title || path.parse(req.file.originalname).name,
    department: req.body.department || 'General',
    level: req.body.level || 'All levels',
    semester: req.body.semester || 'General',
    file_path: `documents/${req.file.filename}`,
    original_name: req.file.originalname,
    uploaded_by: req.body.uploadedBy || 'Student',
    created_at: new Date().toISOString(),
  };
  pdfs.unshift(item);
  saveCatalog();
  res.status(201).json({ message: 'Document uploaded successfully', document: item });
});

module.exports = router;
