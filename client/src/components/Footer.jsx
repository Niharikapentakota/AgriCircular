import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Heart, Shield, Leaf, Phone, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#0f291e', color: '#e2e8f0', paddingTop: '3.5rem', paddingBottom: '2rem', marginTop: '5rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem', paddingBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{
                width: '2.25rem',
                height: '2.25rem',
                borderRadius: '10px',
                backgroundColor: '#2d6a4f',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#dcfce7'
              }}>
                <Sprout size={20} />
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: '800', color: '#ffffff' }}>
                Agri<span style={{ color: '#f59e0b' }}>Circular</span>
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: '1.6', marginBottom: '1.2rem' }}>
              Empowering farmers to convert crop residues into clean bio-energy, soil amendments, and financial prosperity while eliminating open field burning.
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 0.75rem', borderRadius: '9999px', backgroundColor: 'rgba(45, 106, 79, 0.3)', border: '1px solid rgba(82, 183, 136, 0.3)', fontSize: '0.75rem', color: '#b7e4c7' }}>
              <Leaf size={14} /> Zero Stubble Burning Mission
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#ffffff', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Platform
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.875rem' }}>
              <li><Link to="/dashboard" style={{ color: '#cbd5e1' }}>Farmer Dashboard</Link></li>
              <li><Link to="/add-waste" style={{ color: '#cbd5e1' }}>Add Agricultural Waste</Link></li>
              <li><Link to="/ai-analysis" style={{ color: '#cbd5e1' }}>AI Waste Analysis</Link></li>
              <li><Link to="/marketplace" style={{ color: '#cbd5e1' }}>Marketplace & Buyers</Link></li>
              <li><Link to="/community" style={{ color: '#cbd5e1' }}>Community Bulk Pools</Link></li>
              <li><Link to="/impact" style={{ color: '#cbd5e1' }}>Environmental Impact</Link></li>
            </ul>
          </div>

          {/* Waste Categories */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#ffffff', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Supported Waste
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.875rem', color: '#cbd5e1' }}>
              <li>🌾 Paddy Straw & Rice Husk</li>
              <li>🌴 Coconut Husk & Shell</li>
              <li>🎋 Sugarcane Bagasse</li>
              <li>🍌 Banana Stalk & Fiber</li>
              <li>☁️ Cotton Stalks & Corn Stover</li>
              <li>🍎 Fruit & Vegetable Pomace</li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#ffffff', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Contact Us
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem', color: '#cbd5e1' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <MapPin size={16} color="#52b788" />
                <span>AgriCircular Hub, Ludhiana, Punjab</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone size={16} color="#52b788" />
                <span>1800-AGRI-CIRCULAR (+91 1800 247 4287)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Mail size={16} color="#52b788" />
                <span>support@agricircular.org</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div style={{ paddingTop: '2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', fontSize: '0.8rem', color: '#64748b' }}>
          <p>© {new Date().getFullYear()} AgriCircular Platform. Built for Sustainable Agriculture.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>AI Transparency</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
