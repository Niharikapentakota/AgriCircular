const express = require('express');
const router = express.Router();
const db = require('../data/db');

// Get marketplace listings (Buyer demands and Farmer offers)
router.get('/', (req, res) => {
  try {
    const { wasteType, type } = req.query;
    const listings = db.getMarketplace({ wasteType, type });
    res.json({ success: true, count: listings.length, listings });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch marketplace listings' });
  }
});

// Post a new buyer demand requirement or farmer listing
router.post('/', (req, res) => {
  try {
    const { title, buyerName, buyerId, wasteType, quantityRequired, unit, offeredPrice, priceUnit, location, urgency, description, contactPhone, type } = req.body;

    if (!wasteType || !quantityRequired || !offeredPrice) {
      return res.status(400).json({ error: 'Waste type, quantity, and price are required' });
    }

    const newItem = {
      id: 'm-' + Date.now(),
      type: type || 'buyer_need',
      title: title || `${wasteType} Procurement Order`,
      buyerName: buyerName || 'Verified Agribusiness Buyer',
      buyerId: buyerId || 'u-buyer-demo',
      wasteType,
      quantityRequired: Number(quantityRequired),
      unit: unit || 'Tons',
      offeredPrice: Number(offeredPrice),
      priceUnit: priceUnit || 'per ton',
      location: location || 'Punjab, India',
      urgency: urgency || 'Normal',
      description: description || 'Seeking quality crop residue for industrial processing.',
      contactPhone: contactPhone || '+91 98000 00000',
      status: 'Active',
      createdAt: new Date().toISOString()
    };

    db.addMarketplaceItem(newItem);
    res.json({ success: true, item: newItem });
  } catch (err) {
    console.error('Marketplace Post Error:', err);
    res.status(500).json({ error: 'Failed to post marketplace item' });
  }
});

module.exports = router;
