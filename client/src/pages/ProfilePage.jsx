import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Award, 
  Sprout, 
  Coins, 
  ShieldCheck, 
  Building2, 
  LogOut, 
  CheckCircle2 
} from 'lucide-react';

export const ProfilePage = () => {
  const { user, logout, switchRole, setIsAuthModalOpen } = useAuth();

  if (!user) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <div className="card" style={{ maxWidth: '450px', margin: '0 auto', padding: '3rem 2rem' }}>
          <User size={48} color="#2d6a4f" style={{ margin: '0 auto 1rem auto' }} />
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>User Profile</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Please log in to manage your account details and view eco-badges.</p>
          <button onClick={() => setIsAuthModalOpen(true)} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Log In</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '3rem 0', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        
        {/* Header Profile Card */}
        <div className="card" style={{ padding: '2rem', backgroundColor: '#1b4332', color: 'white', borderRadius: '24px', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.5rem' }}>
            <img
              src={user.avatar || 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80'}
              alt={user.name}
              style={{ width: '5.5rem', height: '5.5rem', borderRadius: '50%', objectFit: 'cover', border: '3px solid #52b788' }}
            />
            
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '1.85rem', fontWeight: '800' }}>{user.name}</h1>
                <span className={`badge ${user.userType === 'farmer' ? 'badge-green' : 'badge-amber'}`}>
                  {user.userType.toUpperCase()}
                </span>
              </div>
              <p style={{ color: '#b7e4c7', fontSize: '0.95rem', marginTop: '0.2rem' }}>
                {user.email} • {user.phone || '+91 98765 43210'}
              </p>
              <p style={{ color: '#cbd5e1', fontSize: '0.85rem', marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <MapPin size={14} color="#52b788" /> {user.location || 'Ludhiana, Punjab'}
              </p>
            </div>

            <button
              onClick={logout}
              className="btn-secondary"
              style={{ fontSize: '0.85rem', padding: '0.5rem 1rem', backgroundColor: 'rgba(255,255,255,0.12)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </div>

        {/* Feature 10: Contribution Stats & Badges Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          
          {/* Stats Card */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a', marginBottom: '1rem' }}>
              Contribution & Impact
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid #f1f5f9' }}>
                <span style={{ fontSize: '0.875rem', color: '#64748b' }}>Total Waste Contributed</span>
                <span style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1b4332' }}>{user.totalWasteContributed || 14.5} Tons</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid #f1f5f9' }}>
                <span style={{ fontSize: '0.875rem', color: '#64748b' }}>Total Earnings Generated</span>
                <span style={{ fontSize: '0.95rem', fontWeight: '800', color: '#15803d' }}>₹{(user.totalEarnings || 38400).toLocaleString()}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.875rem', color: '#64748b' }}>Joined Bulk Collections</span>
                <span style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0369a1' }}>{(user.joinedCollections?.length || 1)} Drives</span>
              </div>
            </div>
          </div>

          {/* Eco Badges Card */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a', marginBottom: '1rem' }}>
              Eco-Certificates & Badges
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.65rem', borderRadius: '10px', backgroundColor: '#e8f5e9' }}>
                <Award size={22} color="#15803d" />
                <div>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1b4332' }}>Zero Stubble Burner</h4>
                  <p style={{ fontSize: '0.75rem', color: '#64748b' }}>100% crop residue diverted to bioenergy</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.65rem', borderRadius: '10px', backgroundColor: '#fef3c7' }}>
                <Sprout size={22} color="#b45309" />
                <div>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: '800', color: '#78350f' }}>Biochar Pioneer</h4>
                  <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Soil carbon sequestration advocate</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
