const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const STORE_PATH = path.join(__dirname, '../data/store.json');

function getStore() {
  try {
    return JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
  } catch (e) {
    return { users: [], wasteEntries: [], marketplace: [], requests: [] };
  }
}

function saveStore(store) {
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
}

// GET /api/admin/users
router.get('/users', (req, res) => {
  try {
    const store = getStore();
    res.json({ success: true, users: store.users || [] });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// DELETE /api/admin/users/:id
router.delete('/users/:id', (req, res) => {
  try {
    const store = getStore();
    store.users = (store.users || []).filter(u => u.id !== req.params.id);
    saveStore(store);
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// GET /api/admin/listings
router.get('/listings', (req, res) => {
  try {
    const store = getStore();
    res.json({ success: true, listings: store.marketplace || [] });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch listings' });
  }
});

// PUT /api/admin/listings/:id/status
router.put('/listings/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    const store = getStore();
    const item = (store.marketplace || []).find(m => m.id === req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Listing not found' });
    }
    item.status = status;
    saveStore(store);
    res.json({ success: true, listing: item });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update listing' });
  }
});

module.exports = router;
