const express = require('express');
const router = express.Router();
const db = require('../data/db');

// Get all community bulk collections
router.get('/', (req, res) => {
  try {
    const collections = db.getCollections();
    res.json({ success: true, count: collections.length, collections });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch community collections' });
  }
});

// Join a community bulk collection drive
router.post('/join', (req, res) => {
  try {
    const { collectionId, farmerId, farmerName, quantity } = req.body;

    if (!collectionId || !quantity) {
      return res.status(400).json({ error: 'Collection ID and quantity are required' });
    }

    const updatedCol = db.joinCollection(
      collectionId,
      farmerId || 'u-farmer-1',
      farmerName || 'Ramesh Patel',
      quantity
    );

    if (!updatedCol) {
      return res.status(404).json({ error: 'Community collection pool not found' });
    }

    res.json({ success: true, collection: updatedCol });
  } catch (err) {
    console.error('Join collection error:', err);
    res.status(500).json({ error: 'Failed to join bulk collection' });
  }
});

module.exports = router;
