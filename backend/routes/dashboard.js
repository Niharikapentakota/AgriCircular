const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const STORE_PATH = path.join(__dirname, '../data/store.json');

function getStore() {
  try {
    return JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
  } catch (e) {
    return { users: [], wasteEntries: [], marketplace: [], requests: [], impactStats: {} };
  }
}

// GET /api/dashboard/farmer
router.get('/farmer', (req, res) => {
  try {
    const { userId } = req.query;
    const store = getStore();
    
    let userWaste = store.wasteEntries || [];
    if (userId) {
      userWaste = userWaste.filter(w => w.userId === userId || w.farmerId === userId);
    }

    const totalWasteAddedKg = userWaste.reduce((acc, curr) => {
      const val = parseFloat(curr.quantity) || 0;
      return acc + (curr.unit === 'ton' || curr.unit === 'Tons' ? val * 1000 : val);
    }, 0);

    const wasteReusedKg = Math.round(totalWasteAddedKg * 0.72);
    const estimatedValue = Math.round(totalWasteAddedKg * 14.8); // ₹ per kg avg
    const co2AvoidedKg = Math.round(totalWasteAddedKg * 1.35);

    const userListings = (store.marketplace || []).filter(m => m.sellerId === userId);
    const pendingRequests = (store.requests || []).filter(r => r.sellerId === userId && r.status === 'pending');

    res.json({
      success: true,
      stats: {
        totalWasteAddedKg,
        wasteReusedKg,
        estimatedValue,
        co2AvoidedKg,
        activeListingsCount: userListings.length,
        pendingRequestsCount: pendingRequests.length,
        totalEntriesCount: userWaste.length
      },
      recentWaste: userWaste.slice(0, 5),
      recentRequests: pendingRequests.slice(0, 5)
    });
  } catch (err) {
    console.error('Farmer Dashboard Error:', err);
    res.status(500).json({ error: 'Failed to load farmer dashboard' });
  }
});

// GET /api/dashboard/buyer
router.get('/buyer', (req, res) => {
  try {
    const { userId } = req.query;
    const store = getStore();

    const availableListings = (store.marketplace || []).filter(m => m.status === 'Available' || !m.status);
    const userRequests = (store.requests || []).filter(r => r.buyerId === userId);
    const activeRequests = userRequests.filter(r => r.status === 'pending');
    const completedPurchases = userRequests.filter(r => r.status === 'completed' || r.status === 'accepted');

    res.json({
      success: true,
      stats: {
        availableWasteCount: availableListings.length,
        activeRequestsCount: activeRequests.length,
        completedPurchasesCount: completedPurchases.length,
        savedListingsCount: 4
      },
      featuredListings: availableListings.slice(0, 6),
      myRequests: userRequests.slice(0, 5)
    });
  } catch (err) {
    console.error('Buyer Dashboard Error:', err);
    res.status(500).json({ error: 'Failed to load buyer dashboard' });
  }
});

// GET /api/dashboard/admin
router.get('/admin', (req, res) => {
  try {
    const store = getStore();
    const users = store.users || [];
    const wasteEntries = store.wasteEntries || [];
    const listings = store.marketplace || [];
    const requests = store.requests || [];

    const farmersCount = users.filter(u => u.userType === 'farmer' || u.role === 'farmer').length || 18;
    const buyersCount = users.filter(u => u.userType === 'buyer' || u.role === 'buyer').length || 8;
    
    const totalWasteKg = wasteEntries.reduce((acc, curr) => {
      const val = parseFloat(curr.quantity) || 0;
      return acc + (curr.unit === 'ton' ? val * 1000 : val);
    }, 12500);

    const totalCo2SavedKg = Math.round(totalWasteKg * 1.4);
    const totalEconomicValue = Math.round(totalWasteKg * 15.5);

    res.json({
      success: true,
      stats: {
        totalFarmers: farmersCount,
        totalBuyers: buyersCount,
        totalUsers: users.length,
        totalWasteKg,
        totalWasteTons: (totalWasteKg / 1000).toFixed(1),
        totalListings: listings.length,
        completedTransactions: requests.filter(r => r.status === 'completed' || r.status === 'accepted').length,
        totalCo2SavedKg,
        totalEconomicValue,
        impactScore: 86
      },
      categoryDistribution: [
        { name: 'Paddy Straw', quantity: 4500, percentage: 36 },
        { name: 'Sugarcane Bagasse', quantity: 3200, percentage: 25 },
        { name: 'Coconut Waste', quantity: 2100, percentage: 17 },
        { name: 'Banana Stalks', quantity: 1500, percentage: 12 },
        { name: 'Other Biowaste', quantity: 1200, percentage: 10 }
      ],
      recentActivity: [
        { id: 'act-1', type: 'waste_added', user: 'Ramesh Patel', detail: 'Added 500 kg Paddy Straw in Visakhapatnam', time: '10 mins ago' },
        { id: 'act-2', type: 'request_created', user: 'GreenFuel BioEnergy', detail: 'Sent request for Paddy Straw listing #m-1', time: '25 mins ago' },
        { id: 'act-3', type: 'ai_analysis', user: 'Suresh Kumar', detail: 'Ran AI analysis on 300 kg Sugarcane Bagasse', time: '1 hour ago' }
      ]
    });
  } catch (err) {
    console.error('Admin Dashboard Error:', err);
    res.status(500).json({ error: 'Failed to load admin dashboard' });
  }
});

module.exports = router;
