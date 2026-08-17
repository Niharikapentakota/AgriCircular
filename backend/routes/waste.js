const express = require('express');
const router = express.Router();
const db = require('../data/db');

// List waste entries (all or by userId)
router.get('/', (req, res) => {
  try {
    const userId = req.query.userId;
    const entries = db.getWasteEntries(userId);
    res.json({ success: true, count: entries.length, wasteEntries: entries });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch waste entries' });
  }
});

// Get single waste entry
router.get('/:id', (req, res) => {
  try {
    const entry = db.getWasteEntryById(req.params.id);
    if (!entry) return res.status(404).json({ error: 'Waste entry not found' });
    res.json({ success: true, wasteEntry: entry });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch waste entry' });
  }
});

// Add new waste entry
router.post('/', (req, res) => {
  try {
    const { userId, farmerName, wasteType, quantity, unit, location, date, moistureContent, description, image, aiAnalysis } = req.body;

    if (!wasteType || !quantity) {
      return res.status(400).json({ error: 'Waste type and quantity are required' });
    }

    // Standard sample agricultural images if none provided
    const sampleImages = {
      'Paddy Straw': 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&auto=format&fit=crop&q=80',
      'Paddy Husk': 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&auto=format&fit=crop&q=80',
      'Coconut Waste': 'https://images.unsplash.com/photo-1543362906-acfc16c67564?w=600&auto=format&fit=crop&q=80',
      'Banana Waste': 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=600&auto=format&fit=crop&q=80',
      'Sugarcane Waste': 'https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?w=600&auto=format&fit=crop&q=80',
      'Cotton Stalks': 'https://images.unsplash.com/photo-1600326145359-3a44909d1a39?w=600&auto=format&fit=crop&q=80',
      'Maize Residue': 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600&auto=format&fit=crop&q=80',
      'Fruit Waste': 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600&auto=format&fit=crop&q=80',
      'Vegetable Waste': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80'
    };

    const chosenImage = image || sampleImages[wasteType] || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&auto=format&fit=crop&q=80';

    const newEntry = {
      id: 'w-' + Date.now(),
      userId: userId || 'u-farmer-1',
      farmerName: farmerName || 'Ramesh Patel',
      wasteType,
      quantity: Number(quantity),
      unit: unit || 'kg',
      location: location || 'Punjab, India',
      date: date || new Date().toISOString().split('T')[0],
      moistureContent: moistureContent || '15%',
      description: description || '',
      image: chosenImage,
      status: 'Available',
      aiAnalysis: aiAnalysis || null,
      createdAt: new Date().toISOString()
    };

    db.addWasteEntry(newEntry);
    res.json({ success: true, wasteEntry: newEntry });
  } catch (err) {
    console.error('Add waste entry error:', err);
    res.status(500).json({ error: 'Failed to save waste entry' });
  }
});

// Update waste entry status
router.patch('/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    const updated = db.updateWasteStatus(req.params.id, status);
    if (!updated) return res.status(404).json({ error: 'Waste entry not found' });
    res.json({ success: true, wasteEntry: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update status' });
  }
});

module.exports = router;
