const fs = require('fs');
const path = require('path');

const STORE_PATH = path.join(__dirname, 'store.json');

// Read JSON store
function readStore() {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return {
        users: [],
        wasteEntries: [],
        marketplace: [],
        communityCollections: [],
        impactStats: {}
      };
    }
    const data = fs.readFileSync(STORE_PATH, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading store:', err);
    return {
      users: [],
      wasteEntries: [],
      marketplace: [],
      communityCollections: [],
      impactStats: {}
    };
  }
}

// Write JSON store
function writeStore(data) {
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing store:', err);
    return false;
  }
}

module.exports = {
  readStore,
  writeStore,

  // User helpers
  getUsers: () => readStore().users,
  getUserById: (id) => readStore().users.find(u => u.id === id),
  getUserByEmail: (email) => readStore().users.find(u => u.email.toLowerCase() === email.toLowerCase()),
  addUser: (user) => {
    const store = readStore();
    store.users.push(user);
    writeStore(store);
    return user;
  },

  // Waste Entries helpers
  getWasteEntries: (userId) => {
    const store = readStore();
    if (userId) {
      return store.wasteEntries.filter(w => w.userId === userId);
    }
    return store.wasteEntries;
  },
  getWasteEntryById: (id) => readStore().wasteEntries.find(w => w.id === id),
  addWasteEntry: (entry) => {
    const store = readStore();
    store.wasteEntries.unshift(entry);
    
    // Update aggregate stats
    const qtyInTons = entry.unit === 'kg' ? entry.quantity / 1000 : entry.quantity;
    if (store.impactStats) {
      store.impactStats.totalWasteReusedTons = (store.impactStats.totalWasteReusedTons || 0) + qtyInTons;
      store.impactStats.stubbleBurningAvoidedTons = (store.impactStats.stubbleBurningAvoidedTons || 0) + qtyInTons;
      store.impactStats.co2OffsetTons = (store.impactStats.co2OffsetTons || 0) + (qtyInTons * 1.4);
    }

    writeStore(store);
    return entry;
  },
  updateWasteStatus: (id, status) => {
    const store = readStore();
    const item = store.wasteEntries.find(w => w.id === id);
    if (item) {
      item.status = status;
      writeStore(store);
    }
    return item;
  },

  // Marketplace helpers
  getMarketplace: (filters = {}) => {
    const store = readStore();
    let list = store.marketplace;
    if (filters.wasteType && filters.wasteType !== 'All') {
      list = list.filter(m => m.wasteType.toLowerCase().includes(filters.wasteType.toLowerCase()));
    }
    if (filters.type) {
      list = list.filter(m => m.type === filters.type);
    }
    return list;
  },
  addMarketplaceItem: (item) => {
    const store = readStore();
    store.marketplace.unshift(item);
    writeStore(store);
    return item;
  },

  // Community Collections helpers
  getCollections: () => readStore().communityCollections,
  getCollectionById: (id) => readStore().communityCollections.find(c => c.id === id),
  joinCollection: (collectionId, farmerId, farmerName, qty) => {
    const store = readStore();
    const col = store.communityCollections.find(c => c.id === collectionId);
    if (!col) return null;

    if (!col.participants) col.participants = [];
    const existing = col.participants.find(p => p.farmerId === farmerId);
    if (existing) {
      existing.committedQty += parseFloat(qty);
    } else {
      col.participants.push({
        farmerId,
        farmerName,
        committedQty: parseFloat(qty),
        joinedAt: new Date().toISOString()
      });
      col.farmersCount = (col.farmersCount || 0) + 1;
    }
    col.currentQuantity = parseFloat((col.currentQuantity + parseFloat(qty)).toFixed(2));
    
    // Also update user joinedCollections
    const user = store.users.find(u => u.id === farmerId);
    if (user) {
      if (!user.joinedCollections) user.joinedCollections = [];
      if (!user.joinedCollections.includes(collectionId)) {
        user.joinedCollections.push(collectionId);
      }
    }

    writeStore(store);
    return col;
  },

  // Impact Stats helpers
  getImpactStats: () => readStore().impactStats
};
