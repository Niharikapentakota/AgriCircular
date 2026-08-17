const express = require('express');
const router = express.Router();
const db = require('../data/db');

// Get impact stats
router.get('/', (req, res) => {
  try {
    const stats = db.getImpactStats();
    res.json({ success: true, impact: stats });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch impact stats' });
  }
});

module.exports = router;
