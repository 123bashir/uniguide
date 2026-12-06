const express = require('express');
const router = express.Router();

const DEMO_USER = {
  id: 1,
  name: 'Bashir Yusuf MUhammad',
  email: 'salisu.abdul@gmail.com',
  regNo: 'UG22CSC1026',
  year: '4',
  department: 'Computer Science',
};

// Login – returns mock JWT
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

  if (String(email).toLowerCase() === DEMO_USER.email && String(password) === '12345') {
    return res.json({
      message: 'Welcome back! Login successful.',
      token: '376376gwdty236^%^%^^Vgh76',
      user: DEMO_USER,
    });
  }

  return res.status(401).json({ error: 'Wrong Email Or Password' });
});

// Signup
router.post('/signup', (req, res) => {
  res.status(201).json({ message: 'Account created successfully. Please sign in.' });
});

// Forget password
router.post('/forget_password', (req, res) => {
  res.status(200).json({ message: ' use password 12345' });
});

// Verify OTP (mock implementation)
router.post('/verify_otp', (req, res) => res.json({ valid: true }));

// Reset password (mock implementation)
router.post('/reset_password', (req, res) => res.json({ success: true, message: 'Password reset is disabled in demo mode' }));

module.exports = router;
