import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { X, Sprout, Building2, User, Mail, Phone, Lock, MapPin, CheckCircle, ArrowRight } from 'lucide-react';

export const AuthModal = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, login, setDemoAccount } = useAuth();
  const [tab, setTab] = useState('login'); // 'login' or 'signup'
  const [role, setRole] = useState('farmer'); // 'farmer' or 'buyer'

  // Form fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    location: '',
    company: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = tab === 'login' ? '/api/auth/login' : '/api/auth/register';
      const bodyPayload = tab === 'login' 
        ? { email: formData.email, password: formData.password, role }
        : { ...formData, userType: role };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyPayload)
      });
      const data = await res.json();

      if (data.success && data.user) {
        login(data.user);
      } else {
        setError(data.error || 'Authentication failed. Please check inputs.');
      }
    } catch (err) {
      // Fallback local auth for instant test
      login({
        id: 'u-' + Date.now(),
        name: formData.name || formData.email.split('@')[0] || 'Agri User',
        email: formData.email || 'user@farm.org',
        phone: formData.phone || '+91 98000 00000',
        userType: role,
        location: formData.location || 'Punjab, India',
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(formData.email || 'demo')}`
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '1rem'
    }}>
      <div
        className="animate-fade-in"
        style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          width: '100%',
          maxWidth: '480px',
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        {/* Header Banner */}
        <div style={{ backgroundColor: '#1b4332', color: 'white', padding: '1.5rem', position: 'relative' }}>
          <button
            onClick={() => setIsAuthModalOpen(false)}
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'rgba(255,255,255,0.15)',
              color: 'white',
              borderRadius: '50%',
              width: '2.25rem',
              height: '2.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={18} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Sprout size={22} color="#52b788" />
            <h3 style={{ fontSize: '1.35rem', fontWeight: '800' }}>AgriCircular Platform</h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#b7e4c7' }}>
            {tab === 'login' ? 'Welcome back! Log in to manage your waste & sales.' : 'Create an account to monetize agricultural waste.'}
          </p>

          {/* Tab Switcher */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '1.25rem', backgroundColor: 'rgba(0,0,0,0.2)', padding: '0.25rem', borderRadius: '10px' }}>
            <button
              onClick={() => { setTab('login'); setError(''); }}
              style={{
                padding: '0.5rem',
                borderRadius: '8px',
                fontSize: '0.875rem',
                fontWeight: '700',
                backgroundColor: tab === 'login' ? 'white' : 'transparent',
                color: tab === 'login' ? '#1b4332' : 'white'
              }}
            >
              Log In
            </button>
            <button
              onClick={() => { setTab('signup'); setError(''); }}
              style={{
                padding: '0.5rem',
                borderRadius: '8px',
                fontSize: '0.875rem',
                fontWeight: '700',
                backgroundColor: tab === 'signup' ? 'white' : 'transparent',
                color: tab === 'signup' ? '#1b4332' : 'white'
              }}
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div style={{ padding: '1.5rem' }}>

          {/* Quick Demo Access Bar */}
          <div style={{ backgroundColor: '#f8fafc', border: '1px border #e2e8f0', borderRadius: '12px', padding: '0.75rem', marginBottom: '1.25rem' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              ⚡ Quick 1-Click Demo Logins
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setDemoAccount('farmer')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.45rem 0.6rem',
                  borderRadius: '8px',
                  backgroundColor: '#e8f5e9',
                  color: '#1b4332',
                  fontSize: '0.8rem',
                  fontWeight: '700'
                }}
              >
                🌾 Demo Farmer
              </button>
              <button
                type="button"
                onClick={() => setDemoAccount('buyer')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.45rem 0.6rem',
                  borderRadius: '8px',
                  backgroundColor: '#fef3c7',
                  color: '#b45309',
                  fontSize: '0.8rem',
                  fontWeight: '700'
                }}
              >
                🏭 Demo Buyer
              </button>
            </div>
          </div>

          {error && (
            <div style={{ padding: '0.75rem', borderRadius: '8px', backgroundColor: '#fef2f2', color: '#991b1b', fontSize: '0.85rem', marginBottom: '1rem', border: '1px solid #fecaca' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            {/* User Type Selection */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.4rem' }}>
                I AM A:
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setRole('farmer')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    padding: '0.6rem',
                    borderRadius: '8px',
                    border: role === 'farmer' ? '2px solid #2d6a4f' : '1px solid #cbd5e1',
                    backgroundColor: role === 'farmer' ? '#e8f5e9' : 'white',
                    color: role === 'farmer' ? '#1b4332' : '#64748b',
                    fontWeight: '700',
                    fontSize: '0.85rem'
                  }}
                >
                  <Sprout size={16} /> Farmer
                </button>
                <button
                  type="button"
                  onClick={() => setRole('buyer')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    padding: '0.6rem',
                    borderRadius: '8px',
                    border: role === 'buyer' ? '2px solid #d97706' : '1px solid #cbd5e1',
                    backgroundColor: role === 'buyer' ? '#fef3c7' : 'white',
                    color: role === 'buyer' ? '#b45309' : '#64748b',
                    fontWeight: '700',
                    fontSize: '0.85rem'
                  }}
                >
                  <Building2 size={16} /> Buyer / Processor
                </button>
              </div>
            </div>

            {/* Signup extra fields */}
            {tab === 'signup' && (
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                  Full Name / Organization
                </label>
                <div style={{ position: 'relative' }}>
                  <User size={16} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder={role === 'farmer' ? 'e.g. Ramesh Patel' : 'e.g. GreenFuel BioEnergy'}
                    value={formData.name}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '0.65rem 0.75rem 0.65rem 2.4rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                  />
                </div>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.65rem 0.75rem 0.65rem 2.4rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                />
              </div>
            </div>

            {/* Phone (Signup) */}
            {tab === 'signup' && (
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                  Phone Number
                </label>
                <div style={{ position: 'relative' }}>
                  <Phone size={16} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '0.65rem 0.75rem 0.65rem 2.4rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                  />
                </div>
              </div>
            )}

            {/* Location (Signup) */}
            {tab === 'signup' && (
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                  District & State
                </label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={16} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    name="location"
                    placeholder="e.g. Ludhiana, Punjab"
                    value={formData.location}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '0.65rem 0.75rem 0.65rem 2.4rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                  />
                </div>
              </div>
            )}

            {/* Password */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '0.25rem' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="password"
                  name="password"
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.65rem 0.75rem 0.65rem 2.4rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem', padding: '0.75rem' }}
            >
              {loading ? 'Processing...' : tab === 'login' ? 'Log In to Dashboard' : 'Create Free Account'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
