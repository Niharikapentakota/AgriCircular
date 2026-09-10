const express = require('express');
const router = express.Router();
const db = require('../data/db');

// Read helper for store
const fs = require('fs');
const path = require('path');
const STORE_PATH = path.join(__dirname, '../data/store.json');

function getStore() {
  try {
    return JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
  } catch (e) {
    return { requests: [] };
  }
}

function saveStore(store) {
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
}

// Ensure requests array exists in store
function ensureRequestsStore() {
  const store = getStore();
  if (!store.requests) {
    store.requests = [
      {
        id: 'req-101',
        listingId: 'm-1',
        wasteId: 'w-1786721101692',
        buyerId: 'u-buyer-1',
        buyerName: 'GreenFuel BioEnergy Ltd',
        sellerId: 'u-farmer-1',
        sellerName: 'Ramesh Patel',
        wasteType: 'Paddy Straw',
        quantity: 500,
        unit: 'kg',
        offeredPrice: 1500,
        message: 'Interested in buying your paddy straw for biomass briquette production. Can arrange logistics.',
        status: 'pending',
        location: 'Ludhiana, Punjab',
        createdAt: new Date().toISOString()
      }
    ];
    saveStore(store);
  }
  return store;
}

// GET /api/requests - Get requests for user (as buyer or seller)
router.get('/', (req, res) => {
  try {
    const { userId, role } = req.query;
    const store = ensureRequestsStore();
    let userRequests = store.requests || [];

    if (userId) {
      if (role === 'buyer') {
        userRequests = userRequests.filter(r => r.buyerId === userId);
      } else if (role === 'farmer' || role === 'seller') {
        userRequests = userRequests.filter(r => r.sellerId === userId);
      } else {
        userRequests = userRequests.filter(r => r.buyerId === userId || r.sellerId === userId);
      }
    }

    res.json({ success: true, requests: userRequests });
  } catch (err) {
    console.error('Error fetching requests:', err);
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
});

// POST /api/requests - Create new purchase request
router.post('/', (req, res) => {
  try {
    const { listingId, wasteId, buyerId, buyerName, sellerId, sellerName, wasteType, quantity, unit, offeredPrice, message, location } = req.body;

    if (!listingId || !buyerId || !sellerId) {
      return res.status(400).json({ error: 'Missing required fields: listingId, buyerId, sellerId' });
    }

    const store = ensureRequestsStore();

    const newRequest = {
      id: 'req-' + Date.now(),
      listingId,
      wasteId: wasteId || '',
      buyerId,
      buyerName: buyerName || 'Interested Buyer',
      sellerId,
      sellerName: sellerName || 'Farmer Seller',
      wasteType: wasteType || 'Agricultural Waste',
      quantity: parseFloat(quantity) || 100,
      unit: unit || 'kg',
      offeredPrice: parseFloat(offeredPrice) || 0,
      message: message || 'Hello, I am interested in purchasing this agricultural waste listing.',
      status: 'pending',
      location: location || 'India',
      createdAt: new Date().toISOString()
    };

    store.requests.unshift(newRequest);
    saveStore(store);

    res.json({ success: true, request: newRequest });
  } catch (err) {
    console.error('Error creating request:', err);
    res.status(500).json({ error: 'Failed to create request' });
  }
});

// PUT /api/requests/:id - Update request status (accept / reject / complete)
router.put('/:id', (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    if (!['pending', 'accepted', 'rejected', 'completed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    const store = ensureRequestsStore();
    const requestIndex = store.requests.findIndex(r => r.id === id);

    if (requestIndex === -1) {
      return res.status(404).json({ error: 'Request not found' });
    }

    store.requests[requestIndex].status = status;
    store.requests[requestIndex].updatedAt = new Date().toISOString();

    // If request completed/accepted, update listing status or farmer earnings
    if (status === 'accepted' || status === 'completed') {
      const listing = store.marketplace ? store.marketplace.find(m => m.id === store.requests[requestIndex].listingId) : null;
      if (listing) {
        listing.status = status === 'completed' ? 'Sold' : 'Reserved';
      }
      
      // Update impact stats
      if (store.impactStats) {
        const qtyTons = store.requests[requestIndex].unit === 'kg' ? store.requests[requestIndex].quantity / 1000 : store.requests[requestIndex].quantity;
        store.impactStats.totalWasteReusedTons = (store.impactStats.totalWasteReusedTons || 0) + qtyTons;
        store.impactStats.co2OffsetTons = (store.impactStats.co2OffsetTons || 0) + (qtyTons * 1.4);
      }
    }

    saveStore(store);

    res.json({ success: true, request: store.requests[requestIndex] });
  } catch (err) {
    console.error('Error updating request:', err);
    res.status(500).json({ error: 'Failed to update request' });
  }
});

module.exports = router;
