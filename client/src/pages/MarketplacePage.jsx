import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useWaste } from '../context/WasteContext';
import { 
  Store, 
  Search, 
  Filter, 
  MapPin, 
  Phone, 
  Building2, 
  PlusCircle, 
  X, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck,
  Send
} from 'lucide-react';

export const MarketplacePage = () => {
  const { user, setIsAuthModalOpen } = useAuth();
  const { marketplaceListings, wasteEntries, addMarketplaceItem, showToast } = useWaste();

  const [activeTab, setActiveTab] = useState('buyer_needs'); // 'buyer_needs' or 'farmer_waste'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCropFilter, setSelectedCropFilter] = useState('All');

  // Contact Buyer Modal state
  const [contactModalItem, setContactModalItem] = useState(null);
  const [offerQty, setOfferQty] = useState('');
  const [offerMsg, setOfferMsg] = useState('');

  // Post New Buyer Order Modal
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [postFormData, setPostFormData] = useState({
    title: '',
    wasteType: 'Paddy Straw',
    quantityRequired: 20,
    unit: 'Tons',
    offeredPrice: 3200,
    location: user?.location || 'Ludhiana, Punjab',
    urgency: 'Normal',
    description: '',
    contactPhone: user?.phone || '+91 98000 00000'
  });

  const cropTypes = ['All', 'Paddy Straw', 'Coconut Waste', 'Sugarcane Waste', 'Banana Waste', 'Cotton Stalks', 'Maize Residue'];

  // Filter listings
  const filteredMarketplace = marketplaceListings.filter(item => {
    const matchesCrop = selectedCropFilter === 'All' || item.wasteType.toLowerCase() === selectedCropFilter.toLowerCase();
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.wasteType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCrop && matchesSearch;
  });

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    const payload = {
      ...postFormData,
      buyerName: user.company || user.name,
      buyerId: user.id,
      type: 'buyer_need'
    };

    await addMarketplaceItem(payload);
    setIsPostModalOpen(false);
  };

  const handleSendOffer = (e) => {
    e.preventDefault();
    showToast(`📩 Offer of ${offerQty || '1'} Ton submitted to ${contactModalItem.buyerName}!`);
    setContactModalItem(null);
    setOfferQty('');
    setOfferMsg('');
  };

  return (
    <div style={{ padding: '3rem 0', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <div className="container">
        
        {/* Header Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 0.75rem', borderRadius: '9999px', backgroundColor: '#fef3c7', color: '#b45309', fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.4rem' }}>
              <Store size={14} /> B2B Agricultural Waste Exchange
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a' }}>
              Agricultural Waste Marketplace
            </h1>
            <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
              Direct trade connection between farmers selling crop residues and industrial procurement buyers.
            </p>
          </div>

          <button
            onClick={() => {
              if (!user) setIsAuthModalOpen(true);
              else setIsPostModalOpen(true);
            }}
            className="btn-accent"
            style={{ borderRadius: '12px', padding: '0.75rem 1.4rem' }}
          >
            <PlusCircle size={18} /> Post Buyer Procurement Order
          </button>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="card" style={{ padding: '1.25rem', marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Tab Switcher */}
          <div style={{ display: 'flex', gap: '0.5rem', backgroundColor: '#f1f5f9', padding: '0.25rem', borderRadius: '10px' }}>
            <button
              onClick={() => setActiveTab('buyer_needs')}
              style={{
                padding: '0.55rem 1.1rem',
                borderRadius: '8px',
                fontSize: '0.875rem',
                fontWeight: '700',
                backgroundColor: activeTab === 'buyer_needs' ? '#1b4332' : 'transparent',
                color: activeTab === 'buyer_needs' ? 'white' : '#64748b'
              }}
            >
              🏭 Buyer Demand Posts ({marketplaceListings.length})
            </button>
            <button
              onClick={() => setActiveTab('farmer_waste')}
              style={{
                padding: '0.55rem 1.1rem',
                borderRadius: '8px',
                fontSize: '0.875rem',
                fontWeight: '700',
                backgroundColor: activeTab === 'farmer_waste' ? '#1b4332' : 'transparent',
                color: activeTab === 'farmer_waste' ? 'white' : '#64748b'
              }}
            >
              🌾 Available Farmer Listings ({wasteEntries.length})
            </button>
          </div>

          {/* Search & Crop Filter */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', flex: 1, justifyContent: 'flex-end' }}>
            <div style={{ position: 'relative', minWidth: '220px' }}>
              <Search size={16} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Search crop or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '100%', padding: '0.55rem 0.75rem 0.55rem 2.2rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.875rem' }}
              />
            </div>

            <select
              value={selectedCropFilter}
              onChange={(e) => setSelectedCropFilter(e.target.value)}
              style={{ padding: '0.55rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.875rem', fontWeight: '600', backgroundColor: 'white' }}
            >
              {cropTypes.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

        </div>

        {/* Feature 7: Marketplace Grid View */}
        {activeTab === 'buyer_needs' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {filteredMarketplace.map((item) => (
              <div key={item.id} className="card" style={{ padding: '1.5rem', borderRadius: '18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <span className="badge badge-amber">
                      <Building2 size={13} /> {item.wasteType} Needed
                    </span>
                    <span style={{ fontSize: '0.75rem', fontWeight: '700', color: item.urgency === 'High' ? '#dc2626' : '#64748b' }}>
                      Urgency: {item.urgency}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.4rem', lineHeight: '1.3' }}>
                    {item.title}
                  </h3>

                  <p style={{ fontSize: '0.85rem', color: '#2d6a4f', fontWeight: '700', marginBottom: '0.75rem' }}>
                    Buyer: {item.buyerName} <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: 'middle', color: '#10b981' }} />
                  </p>

                  {/* Pricing Box */}
                  <div style={{ backgroundColor: '#f8fafc', padding: '0.85rem', borderRadius: '12px', marginBottom: '1rem', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>Offered Price</span>
                        <p style={{ fontSize: '1.35rem', fontWeight: '800', color: '#15803d' }}>
                          ₹{item.offeredPrice.toLocaleString()} <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '400' }}>/{item.priceUnit}</span>
                        </p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>Required Qty</span>
                        <p style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a' }}>
                          {item.quantityRequired} {item.unit}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.85rem', color: '#64748b', display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <MapPin size={15} color="#94a3b8" />
                      <span>{item.location}</span>
                    </div>
                    <p style={{ fontSize: '0.825rem', color: '#475569', lineHeight: '1.4' }}>
                      {item.description}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setContactModalItem(item)}
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', padding: '0.65rem', borderRadius: '10px', fontSize: '0.875rem' }}
                >
                  <Phone size={16} /> Contact Buyer / Submit Offer
                </button>
              </div>
            ))}
          </div>
        ) : (
          /* Farmer Waste Listings Tab */
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {wasteEntries.map((entry) => (
              <div key={entry.id} className="card" style={{ padding: '1.5rem', borderRadius: '18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ position: 'relative', marginBottom: '1rem', height: '140px', borderRadius: '12px', overflow: 'hidden' }}>
                    <img src={entry.image} alt={entry.wasteType} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <span className="badge badge-green" style={{ position: 'absolute', top: '0.75rem', left: '0.75rem' }}>
                      {entry.status}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.2rem' }}>
                    {entry.wasteType} ({entry.quantity} {entry.unit})
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.75rem' }}>
                    Farmer: <strong>{entry.farmerName}</strong> • {entry.location}
                  </p>

                  <div style={{ backgroundColor: '#f8fafc', padding: '0.75rem', borderRadius: '10px', fontSize: '0.825rem', color: '#475569', marginBottom: '1rem' }}>
                    <strong>Top AI Suitability:</strong> {entry.aiAnalysis?.recommendations?.[0]?.method || 'Biomass / Biochar'}
                    <span style={{ display: 'block', color: '#15803d', fontWeight: '700', marginTop: '0.2rem' }}>
                      Est Value: {entry.aiAnalysis?.recommendations?.[0]?.estimatedValue || '₹2,800 - ₹3,500/ton'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => showToast(`📞 Connecting with Farmer ${entry.farmerName}...`)}
                  className="btn-accent"
                  style={{ width: '100%', justifyContent: 'center', padding: '0.65rem', borderRadius: '10px', fontSize: '0.875rem' }}
                >
                  Propose Direct Procurement
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Contact Buyer Modal */}
        {contactModalItem && (
          <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1rem' }}>
            <div className="card animate-fade-in" style={{ backgroundColor: 'white', borderRadius: '20px', width: '100%', maxWidth: '460px', padding: '1.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800' }}>Contact Buyer: {contactModalItem.buyerName}</h3>
                <button onClick={() => setContactModalItem(null)} style={{ background: 'none' }}><X size={20} /></button>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '0.85rem', borderRadius: '12px', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
                <p><strong>Order:</strong> {contactModalItem.title}</p>
                <p><strong>Offered Price:</strong> ₹{contactModalItem.offeredPrice} /{contactModalItem.priceUnit}</p>
                <p><strong>Direct Phone:</strong> <a href={`tel:${contactModalItem.contactPhone}`} style={{ color: '#2d6a4f', fontWeight: '700' }}>{contactModalItem.contactPhone}</a></p>
              </div>

              <form onSubmit={handleSendOffer} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                    Quantity You Can Provide (Tons)
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 5"
                    value={offerQty}
                    onChange={(e) => setOfferQty(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                    Message to Buyer
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Describe harvest date and baler transport access..."
                    value={offerMsg}
                    onChange={(e) => setOfferMsg(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <Send size={16} /> Submit Offer to Buyer
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Post Buyer Procurement Order Modal */}
        {isPostModalOpen && (
          <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1rem' }}>
            <div className="card animate-fade-in" style={{ backgroundColor: 'white', borderRadius: '20px', width: '100%', maxWidth: '520px', padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '800' }}>Post Procurement Order</h3>
                <button onClick={() => setIsPostModalOpen(false)} style={{ background: 'none' }}><X size={20} /></button>
              </div>

              <form onSubmit={handlePostSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                    Procurement Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Paddy Straw Needed for Compressed Biogas Plant"
                    value={postFormData.title}
                    onChange={(e) => setPostFormData({ ...postFormData, title: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                      Waste Type
                    </label>
                    <select
                      value={postFormData.wasteType}
                      onChange={(e) => setPostFormData({ ...postFormData, wasteType: e.target.value })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                    >
                      <option value="Paddy Straw">Paddy Straw</option>
                      <option value="Coconut Waste">Coconut Waste</option>
                      <option value="Sugarcane Waste">Sugarcane Waste</option>
                      <option value="Banana Waste">Banana Waste</option>
                      <option value="Cotton Stalks">Cotton Stalks</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                      Offered Price (₹ / Ton)
                    </label>
                    <input
                      type="number"
                      required
                      value={postFormData.offeredPrice}
                      onChange={(e) => setPostFormData({ ...postFormData, offeredPrice: Number(e.target.value) })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                      Required Quantity (Tons)
                    </label>
                    <input
                      type="number"
                      required
                      value={postFormData.quantityRequired}
                      onChange={(e) => setPostFormData({ ...postFormData, quantityRequired: Number(e.target.value) })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.3rem' }}>
                      Location
                    </label>
                    <input
                      type="text"
                      required
                      value={postFormData.location}
                      onChange={(e) => setPostFormData({ ...postFormData, location: e.target.value })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                    />
                  </div>
                </div>

                <button type="submit" className="btn-accent" style={{ width: '100%', justifyContent: 'center', padding: '0.75rem', borderRadius: '10px' }}>
                  Publish Procurement Requirement
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
