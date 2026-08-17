import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Sprout, 
  LayoutDashboard, 
  PlusCircle, 
  Sparkles, 
  Store, 
  Users, 
  BarChart3, 
  UserCheck, 
  LogOut, 
  LogIn, 
  Menu, 
  X,
  ChevronDown
} from 'lucide-react';

export const Navbar = () => {
  const { user, logout, setIsAuthModalOpen, setDemoAccount, switchRole } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home', icon: Sprout },
    { path: '/dashboard', label: 'Farmer Dashboard', icon: LayoutDashboard },
    { path: '/add-waste', label: 'Add Waste', icon: PlusCircle },
    { path: '/ai-analysis', label: 'AI Analysis', icon: Sparkles },
    { path: '/marketplace', label: 'Marketplace', icon: Store },
    { path: '/community', label: 'Bulk Pools', icon: Users },
    { path: '/impact', label: 'Impact', icon: BarChart3 },
  ];

  return (
    <header className="glass-header sticky top-0 z-40">
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4.25rem' }}>
          
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
            <div style={{
              width: '2.5rem',
              height: '2.5rem',
              borderRadius: '12px',
              backgroundColor: '#1b4332',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#dcfce7',
              boxShadow: '0 4px 12px rgba(27,67,50,0.2)'
            }}>
              <Sprout size={22} />
            </div>
            <div>
              <span style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1b4332', letterSpacing: '-0.02em' }}>
                Agri<span style={{ color: '#d97706' }}>Circular</span>
              </span>
              <span style={{ display: 'block', fontSize: '0.65rem', fontWeight: '600', color: '#64748b', marginTop: '-3px' }}>
                Turn Waste into Value
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav style={{ display: 'none', alignItems: 'center', gap: '0.35rem' }} className="md-flex">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.5rem 0.85rem',
                    borderRadius: '8px',
                    fontSize: '0.875rem',
                    fontWeight: active ? '700' : '500',
                    color: active ? '#1b4332' : '#475569',
                    backgroundColor: active ? '#e8f5e9' : 'transparent',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <Icon size={16} color={active ? '#2d6a4f' : '#64748b'} />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* User Controls & Role Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            
            {user ? (
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.4rem 0.75rem',
                    borderRadius: '9999px',
                    backgroundColor: '#f1f5f9',
                    border: '1px solid #e2e8f0'
                  }}
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80'}
                    alt={user.name}
                    style={{ width: '1.85rem', height: '1.85rem', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <span style={{ fontSize: '0.85rem', fontWeight: '600', color: '#1e293b' }}>
                    {user.name.split(' ')[0]}
                  </span>
                  <span className={`badge ${user.userType === 'farmer' ? 'badge-green' : user.userType === 'buyer' ? 'badge-amber' : 'badge-purple'}`}>
                    {user.userType.toUpperCase()}
                  </span>
                  <ChevronDown size={14} color="#64748b" />
                </button>

                {/* Role Switcher & User Dropdown */}
                {roleDropdownOpen && (
                  <div
                    className="animate-fade-in"
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: '120%',
                      width: '240px',
                      backgroundColor: 'white',
                      borderRadius: '12px',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.12)',
                      border: '1px solid #e2e8f0',
                      padding: '0.75rem',
                      zIndex: 50
                    }}
                  >
                    <div style={{ paddingBottom: '0.5rem', marginBottom: '0.5rem', borderBottom: '1px solid #f1f5f9' }}>
                      <p style={{ fontSize: '0.85rem', fontWeight: '700', color: '#0f172a' }}>{user.name}</p>
                      <p style={{ fontSize: '0.75rem', color: '#64748b' }}>{user.email}</p>
                    </div>

                    <p style={{ fontSize: '0.7rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                      Switch Demo Role
                    </p>

                    <button
                      onClick={() => { setDemoAccount('farmer'); setRoleDropdownOpen(false); navigate('/dashboard'); }}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '0.45rem 0.6rem',
                        borderRadius: '6px',
                        fontSize: '0.8rem',
                        backgroundColor: user.userType === 'farmer' ? '#e8f5e9' : 'transparent',
                        color: '#1b4332',
                        fontWeight: user.userType === 'farmer' ? '700' : '500',
                        marginBottom: '0.2rem'
                      }}
                    >
                      🌾 Demo Farmer (Ramesh)
                    </button>

                    <button
                      onClick={() => { setDemoAccount('buyer'); setRoleDropdownOpen(false); navigate('/marketplace'); }}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '0.45rem 0.6rem',
                        borderRadius: '6px',
                        fontSize: '0.8rem',
                        backgroundColor: user.userType === 'buyer' ? '#fef3c7' : 'transparent',
                        color: '#b45309',
                        fontWeight: user.userType === 'buyer' ? '700' : '500',
                        marginBottom: '0.2rem'
                      }}
                    >
                      🏭 Demo Buyer (GreenFuel)
                    </button>

                    <div style={{ paddingTop: '0.5rem', marginTop: '0.5rem', borderTop: '1px solid #f1f5f9' }}>
                      <Link
                        to="/profile"
                        onClick={() => setRoleDropdownOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          padding: '0.45rem 0.6rem',
                          fontSize: '0.8rem',
                          color: '#334155',
                          borderRadius: '6px'
                        }}
                      >
                        <UserCheck size={14} /> My Profile & Settings
                      </Link>

                      <button
                        onClick={() => { logout(); setRoleDropdownOpen(false); navigate('/'); }}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          padding: '0.45rem 0.6rem',
                          fontSize: '0.8rem',
                          color: '#ef4444',
                          borderRadius: '6px',
                          marginTop: '0.2rem'
                        }}
                      >
                        <LogOut size={14} /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="btn-primary"
                style={{ fontSize: '0.875rem', padding: '0.5rem 1.1rem' }}
              >
                <LogIn size={16} /> Sign In
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md-hidden"
              style={{ padding: '0.5rem', background: 'transparent', color: '#1e293b' }}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            className="animate-fade-in md-hidden"
            style={{
              padding: '1rem 0',
              borderTop: '1px solid #e2e8f0',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem'
            }}
          >
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                    fontWeight: isActive(link.path) ? '700' : '500',
                    backgroundColor: isActive(link.path) ? '#e8f5e9' : 'transparent',
                    color: isActive(link.path) ? '#1b4332' : '#334155'
                  }}
                >
                  <Icon size={18} />
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        @media (min-width: 840px) {
          .md-flex { display: flex !important; }
          .md-hidden { display: none !important; }
        }
      `}</style>
    </header>
  );
};
