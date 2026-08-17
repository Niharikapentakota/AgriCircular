import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useWaste } from '../context/WasteContext';
import { 
  Users, 
  Sprout, 
  MapPin, 
  Calendar, 
  TrendingUp, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Building2, 
  X, 
  Layers 
} from 'lucide-react';

export const CommunityCollectionsPage = () => {
  const { user, setIsAuthModalOpen } = useAuth();
  const { collections, joinCollectionPool } = useWaste();

  const [activeJoinModal, setActiveJoinModal] = useState(null);
  const [commitQty, setCommitQty] = useState('');

  const handleJoinSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    if (!commitQty || parseFloat(commitQty) <= 0) return;

    await joinCollectionPool(
      activeJoinModal.id,
      user.id,
      user.name,
      parseFloat(commitQty)
    );

    setActiveJoinModal(null);
    setCommitQty('');
  };

  return (
    <div style={{ padding: '3rem 0', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <div className="container">
        
        {/* Header Banner */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 0.75rem', borderRadius: '9999px', backgroundColor: '#e0f2fe', color: '#0369a1', fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.4rem' }}>
            <Users size={14} /> Smallholder Cooperative Pooling
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a' }}>
            Community Bulk Collection Drives
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.95rem', maxWidth: '750px' }}>
            Combine small farm residues to unlock bulk buyer pricing (avg 25% higher) and secure free transport collection directly from local rural hubs.
          </p>
        </div>

        {/* Feature 8: Collection Pool Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.75rem' }}>
          {collections.map((col) => {
            const percentProgress = Math.min(100, Math.round((col.currentQuantity / col.targetQuantity) * 100));
            const isUserJoined = col.participants?.some(p => p.farmerId === user?.id) || user?.joinedCollections?.includes(col.id);

            return (
              <div key={col.id} className="card" style={{ padding: '1.75rem', borderRadius: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <span className="badge badge-green">
                      <Sprout size={13} /> {col.wasteType} Pool
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Clock size={13} /> Target Date: {col.deadline}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1b4332', marginBottom: '0.3rem' }}>
                    {col.title}
                  </h3>

                  <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1.25rem' }}>
                    Buyer Partner: <strong>{col.buyerName}</strong>
                  </p>

                  {/* Progress Bar Container */}
                  <div style={{ backgroundColor: '#f1f5f9', padding: '1rem', borderRadius: '14px', marginBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                      <span style={{ color: '#0f172a' }}>Pool Progress</span>
                      <span style={{ color: '#15803d' }}>{col.currentQuantity} / {col.targetQuantity} {col.unit} ({percentProgress}%)</span>
                    </div>

                    <div style={{ width: '100%', height: '10px', backgroundColor: '#e2e8f0', borderRadius: '5px', overflow: 'hidden' }}>
                      <div style={{ width: `${percentProgress}%`, height: '100%', backgroundColor: '#2d6a4f', transition: 'width 0.4s ease' }}></div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', marginTop: '0.5rem' }}>
                      <span>👥 {col.farmersCount || 0} Participating Farmers</span>
                      <span style={{ color: '#b45309', fontWeight: '700' }}>Bulk Rate: ₹{col.offeredPrice} / ton</span>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.85rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <MapPin size={15} color="#94a3b8" />
                      <span>{col.location}</span>
                    </div>
                    <p style={{ fontSize: '0.825rem', color: '#64748b', lineHeight: '1.5' }}>
                      {col.description}
                    </p>
                  </div>
                </div>

                <div>
                  {isUserJoined && (
                    <div style={{ padding: '0.5rem', borderRadius: '8px', backgroundColor: '#dcfce7', color: '#15803d', fontSize: '0.8rem', fontWeight: '700', textAlign: 'center', marginBottom: '0.75rem' }}>
                      ✓ You have joined this collection pool!
                    </div>
                  )}

                  <button
                    onClick={() => {
                      if (!user) setIsAuthModalOpen(true);
                      else setActiveJoinModal(col);
                    }}
                    className={isUserJoined ? "btn-secondary" : "btn-primary"}
                    style={{ width: '100%', justifyContent: 'center', padding: '0.75rem', borderRadius: '12px' }}
                  >
                    {isUserJoined ? '+ Contribute More Tonnage' : 'Join This Collection Pool'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Join Collection Modal */}
        {activeJoinModal && (
          <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1rem' }}>
            <div className="card animate-fade-in" style={{ backgroundColor: 'white', borderRadius: '20px', width: '100%', maxWidth: '450px', padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800' }}>Join {activeJoinModal.wasteType} Pool</h3>
                <button onClick={() => setActiveJoinModal(null)} style={{ background: 'none' }}><X size={20} /></button>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '12px', marginBottom: '1.25rem', fontSize: '0.875rem' }}>
                <p style={{ fontWeight: '700', color: '#1b4332' }}>{activeJoinModal.title}</p>
                <p style={{ color: '#64748b' }}>Guaranteed Price: <strong>₹{activeJoinModal.offeredPrice} / ton</strong></p>
                <p style={{ color: '#64748b' }}>Hub Location: {activeJoinModal.location}</p>
              </div>

              <form onSubmit={handleJoinSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '0.4rem' }}>
                    Enter Waste Quantity to Commit (Tons) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    min="0.1"
                    placeholder="e.g. 2.5"
                    value={commitQty}
                    onChange={(e) => setCommitQty(e.target.value)}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem' }}
                  />
                  {commitQty > 0 && (
                    <span style={{ display: 'block', fontSize: '0.8rem', color: '#15803d', fontWeight: '700', marginTop: '0.4rem' }}>
                      Est. Income from Pool: ₹{(parseFloat(commitQty) * activeJoinModal.offeredPrice).toLocaleString()}
                    </span>
                  )}
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.8rem', borderRadius: '10px' }}>
                  Confirm & Join Collection Drive
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
