const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const profileDirectory = path.join(__dirname, '../../uploads/profiles');
const profileFile = path.join(profileDirectory, 'profile.json');
fs.mkdirSync(profileDirectory, { recursive: true });

const defaultProfile = {
  id: 1,
  name: 'Bashir Yusuf Muhammad',
  email: 'salisu.abdul@gmail.com',
  reg_no: 'UG22CSC1026',
  year: '3',
  department: 'Computer Science',
  profile_image: '',
};

let profile = defaultProfile;
if (fs.existsSync(profileFile)) {
  try { profile = { ...defaultProfile, ...JSON.parse(fs.readFileSync(profileFile, 'utf8')) }; } catch (_) {}
}

const saveProfile = () => fs.writeFileSync(profileFile, JSON.stringify(profile, null, 2));

const storage = multer.diskStorage({
  destination: profileDirectory,
  filename(req, file, cb) {
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname).toLowerCase()}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter(req, file, cb) {
    if (/^image\/(jpeg|png|gif|webp)$/.test(file.mimetype)) return cb(null, true);
    cb(new Error('Only JPEG, PNG, GIF or WebP images are allowed'));
  },
});

// GET user profile
router.get('/', (req, res) => res.json({ user: profile }));

// PUT update user profile image
router.put('/image', upload.single('profile_image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Image file is required' });
  profile.profile_image = `${req.protocol}://${req.get('host')}/uploads/profiles/${req.file.filename}`;
  saveProfile();
  res.json({ message: 'Profile image updated successfully', imageUrl: profile.profile_image, user: profile });
});

// PUT update user profile details
router.put('/', (req, res) => {
  const { name, department, year } = req.body;
  profile = { ...profile, name: name || profile.name, department: department || profile.department, year: year || profile.year };
  saveProfile();
  res.json({ message: 'Profile updated successfully', user: profile });
});

module.exports = router;