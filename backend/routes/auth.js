const express = require('express');
const router = express.Router();
const db = require('../data/db');

// Register
router.post('/register', (req, res) => {
  try {
    const { name, email, phone, password, userType, location, company } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const existing = db.getUserByEmail(email);
    if (existing) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const newUser = {
      id: 'u-' + Date.now(),
      name,
      email,
      phone: phone || '',
      userType: userType || 'farmer',
      location: location || 'Punjab, India',
      company: company || '',
      farmSize: userType === 'farmer' ? '10 Acres' : '',
      totalWasteContributed: 0,
      totalEarnings: 0,
      joinedCollections: [],
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name)}`,
      createdAt: new Date().toISOString()
    };

    db.addUser(newUser);
    res.json({ success: true, user: newUser });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Server error registering user' });
  }
});

// Login
router.post('/login', (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    let user = db.getUserByEmail(email);

    // Auto-create or login demo user if not found for easy testing
    if (!user) {
      user = {
        id: 'u-' + Date.now(),
        name: email.split('@')[0].toUpperCase(),
        email: email,
        phone: '+91 98000 11223',
        userType: role || 'farmer',
        location: 'Punjab, India',
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(email)}`,
        createdAt: new Date().toISOString()
      };
      db.addUser(user);
    }

    res.json({ success: true, user });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server error logging in' });
  }
});

// Get User Profile
router.get('/profile/:id', (req, res) => {
  try {
    const user = db.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

module.exports = router;
