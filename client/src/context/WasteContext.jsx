import React, { createContext, useState, useEffect, useContext } from 'react';

const WasteContext = createContext();

export const WasteProvider = ({ children }) => {
  const [wasteEntries, setWasteEntries] = useState([]);
  const [marketplaceListings, setMarketplaceListings] = useState([]);
  const [collections, setCollections] = useState([]);
  const [impactStats, setImpactStats] = useState(null);
  const [selectedEntryForAnalysis, setSelectedEntryForAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Fetch initial data from backend API
  const fetchAllData = async () => {
    setLoading(true);
    try {
      // Waste entries
      const wasteRes = await fetch('/api/waste');
      if (wasteRes.ok) {
        const data = await wasteRes.json();
        if (data.wasteEntries) setWasteEntries(data.wasteEntries);
      }

      // Marketplace
      const marketRes = await fetch('/api/marketplace');
      if (marketRes.ok) {
        const data = await marketRes.json();
        if (data.listings) setMarketplaceListings(data.listings);
      }

      // Collections
      const colRes = await fetch('/api/collections');
      if (colRes.ok) {
        const data = await colRes.json();
        if (data.collections) setCollections(data.collections);
      }

      // Impact
      const impRes = await fetch('/api/impact');
      if (impRes.ok) {
        const data = await impRes.json();
        if (data.impact) setImpactStats(data.impact);
      }
    } catch (err) {
      console.warn('API fetch error, using local fallback state if backend unavailable:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Add new agricultural waste entry
  const addWasteEntry = async (entryData) => {
    try {
      const response = await fetch('/api/waste', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entryData)
      });
      const data = await response.json();
      if (data.success && data.wasteEntry) {
        setWasteEntries(prev => [data.wasteEntry, ...prev]);
        showToast(`🌱 ${entryData.wasteType} entry saved successfully!`);
        return data.wasteEntry;
      }
    } catch (err) {
      console.error('Failed to add waste entry via API:', err);
      // Fallback local update
      const localEntry = {
        id: 'w-' + Date.now(),
        ...entryData,
        status: 'Available',
        createdAt: new Date().toISOString()
      };
      setWasteEntries(prev => [localEntry, ...prev]);
      showToast(`🌱 ${entryData.wasteType} entry saved locally!`);
      return localEntry;
    }
  };

  // Run AI analysis for waste entry
  const analyzeWasteWithAI = async (wasteInput) => {
    try {
      const response = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(wasteInput)
      });
      const data = await response.json();
      if (data.success && data.analysis) {
        return {
          analysis: data.analysis,
          isLiveAI: data.isLiveAI,
          note: data.note
        };
      }
    } catch (err) {
      console.error('AI Analysis API failed:', err);
    }
    // Fallback response if API offline
    return {
      isLiveAI: false,
      analysis: {
        overallScore: 92,
        recommendations: [
          {
            method: "Biomass Pellets / Biofuel",
            suitability: "High",
            suitabilityScore: 95,
            estimatedValue: "₹2,800 - ₹3,500 / ton",
            processing: "Shredding & Baling",
            benefits: "Replaces coal in boilers",
            difficulty: "Easy"
          },
          {
            method: "Biochar Soil Amendment",
            suitability: "High",
            suitabilityScore: 90,
            estimatedValue: "₹4,000 - ₹5,500 / ton",
            processing: "Pyrolysis",
            benefits: "Carbon capture and moisture retention",
            difficulty: "Medium"
          }
        ],
        co2OffsetKg: 1400,
        burningAvoidedPercent: 100,
        aiSummary: "High commercial value for bioenergy and soil amendment."
      }
    };
  };

  // Post new requirement to marketplace
  const addMarketplaceItem = async (itemData) => {
    try {
      const response = await fetch('/api/marketplace', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(itemData)
      });
      const data = await response.json();
      if (data.success && data.item) {
        setMarketplaceListings(prev => [data.item, ...prev]);
        showToast('🛒 Procurement demand posted to Marketplace!');
        return data.item;
      }
    } catch (err) {
      console.error('Add marketplace error:', err);
    }
  };

  // Join community bulk collection
  const joinCollectionPool = async (collectionId, farmerId, farmerName, quantity) => {
    try {
      const response = await fetch('/api/collections/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collectionId, farmerId, farmerName, quantity })
      });
      const data = await response.json();
      if (data.success && data.collection) {
        setCollections(prev => prev.map(c => c.id === collectionId ? data.collection : c));
        showToast(`🤝 Successfully joined bulk collection with ${quantity} Tons!`);
        return data.collection;
      }
    } catch (err) {
      console.error('Join collection error:', err);
      // Fallback local update
      setCollections(prev => prev.map(c => {
        if (c.id === collectionId) {
          const qtyNum = parseFloat(quantity);
          return {
            ...c,
            currentQuantity: parseFloat((c.currentQuantity + qtyNum).toFixed(2)),
            farmersCount: (c.farmersCount || 0) + 1
          };
        }
        return c;
      }));
      showToast(`🤝 Joined bulk collection locally!`);
    }
  };

  return (
    <WasteContext.Provider value={{
      wasteEntries,
      marketplaceListings,
      collections,
      impactStats,
      selectedEntryForAnalysis,
      setSelectedEntryForAnalysis,
      loading,
      toastMessage,
      showToast,
      addWasteEntry,
      analyzeWasteWithAI,
      addMarketplaceItem,
      joinCollectionPool,
      refreshData: fetchAllData
    }}>
      {children}
    </WasteContext.Provider>
  );
};

export const useWaste = () => useContext(WasteContext);
