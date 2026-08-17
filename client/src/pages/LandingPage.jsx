import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWaste } from '../context/WasteContext';
import { 
  Sprout, 
  Sparkles, 
  ArrowRight, 
  TrendingUp, 
  ShieldCheck, 
  Recycle, 
  Coins, 
  Flame, 
  Leaf, 
  Users, 
  Store, 
  ChevronRight,
  CheckCircle2
} from 'lucide-react';

export const LandingPage = () => {
  const { setIsAuthModalOpen, user } = useAuth();
  const { impactStats } = useWaste();
  const navigate = useNavigate();

  // Quick estimator state on landing page
  const [estWasteType, setEstWasteType] = useState('Paddy Straw');
  const [estQuantity, setEstQuantity] = useState(1000);

  const getQuickEstimate = () => {
    const tons = estQuantity / 1000;
    let pricePerTon = 3200;
    if (estWasteType === 'Coconut Waste') pricePerTon = 6500;
    if (estWasteType === 'Banana Waste') pricePerTon = 4800;
    if (estWasteType === 'Sugarcane Waste') pricePerTon = 3500;
    if (estWasteType === 'Cotton Stalks') pricePerTon = 3800;

    const estimatedIncome = Math.round(tons * pricePerTon);
    const co2Saved = Math.round(tons * 1400);

    return { estimatedIncome, co2Saved };
  };

  const estimate = getQuickEstimate();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>

      {/* Hero Section */}
      <section style={{
        position: 'relative',
        backgroundColor: '#1b4332',
        color: 'white',
        paddingTop: '5rem',
        paddingBottom: '6rem',
        overflow: 'hidden',
        backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(45, 106, 79, 0.4) 0%, transparent 60%)'
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', alignItems: 'center' }} className="hero-grid">
            
            {/* Left Content */}
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.4rem 0.9rem',
                borderRadius: '9999px',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                fontSize: '0.85rem',
                fontWeight: '600',
                color: '#b7e4c7',
                marginBottom: '1.5rem'
              }}>
                <Sparkles size={16} color="#f59e0b" /> AI-Powered Agricultural Waste Circular Economy
              </div>

              <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', fontWeight: '800', lineHeight: '1.15', letterSpacing: '-0.03em', marginBottom: '1.25rem' }}>
                Turn Agricultural <span style={{ color: '#f59e0b' }}>Waste</span> into Sustainable <span style={{ color: '#52b788' }}>Value</span>
              </h1>

              <p style={{ fontSize: '1.15rem', color: '#cbd5e1', lineHeight: '1.7', marginBottom: '2.25rem', maxWidth: '620px' }}>
                Stop stubble burning and crop residue dumping. AgriCircular uses AI to instantly analyze your farm waste, match you with verified industrial buyers, and group bulk harvests for maximum earnings.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                <button
                  onClick={() => {
                    if (user) navigate('/add-waste');
                    else setIsAuthModalOpen(true);
                  }}
                  className="btn-accent"
                  style={{ fontSize: '1.05rem', padding: '0.85rem 1.8rem', borderRadius: '12px' }}
                >
                  Get Started Free <ArrowRight size={20} />
                </button>

                <Link
                  to="/marketplace"
                  className="btn-secondary"
                  style={{ fontSize: '1.05rem', padding: '0.85rem 1.8rem', borderRadius: '12px', backgroundColor: 'rgba(255,255,255,0.12)', color: 'white', border: '1px solid rgba(255,255,255,0.25)' }}
                >
                  <Store size={20} /> Explore Marketplace
                </Link>
              </div>

              {/* Trust Badges */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ShieldCheck size={20} color="#52b788" />
                  <span style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: '600' }}>Verified Buyers</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Sparkles size={20} color="#f59e0b" />
                  <span style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: '600' }}>Gemini AI Analysis</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Flame size={20} color="#ef4444" />
                  <span style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: '600' }}>Zero Field Burning</span>
                </div>
              </div>
            </div>

            {/* Right Card: Interactive Value Calculator Widget */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '24px',
              padding: '2rem',
              color: '#0f172a',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.35)',
              border: '1px solid #e2e8f0'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: '2rem', height: '2rem', borderRadius: '8px', backgroundColor: '#e8f5e9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1b4332' }}>
                    <Coins size={18} />
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '800' }}>Instant Value Estimator</h3>
                </div>
                <span className="badge badge-green">AI Powered</span>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#475569', marginBottom: '0.4rem' }}>
                  Select Agricultural Waste Type
                </label>
                <select
                  value={estWasteType}
                  onChange={(e) => setEstWasteType(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.95rem', backgroundColor: '#f8fafc', fontWeight: '600' }}
                >
                  <option value="Paddy Straw">Paddy Straw (Rice Crop Residue)</option>
                  <option value="Coconut Waste">Coconut Waste (Husk & Shell)</option>
                  <option value="Sugarcane Waste">Sugarcane Bagasse</option>
                  <option value="Banana Waste">Banana Stalk & Pseudostem</option>
                  <option value="Cotton Stalks">Cotton Stalks</option>
                </select>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: '700', color: '#475569', marginBottom: '0.4rem' }}>
                  <span>Estimated Quantity</span>
                  <span style={{ color: '#2d6a4f' }}>{estQuantity} kg ({(estQuantity/1000).toFixed(1)} Tons)</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="10000"
                  step="100"
                  value={estQuantity}
                  onChange={(e) => setEstQuantity(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#2d6a4f' }}
                />
              </div>

              {/* Estimate Outputs */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', backgroundColor: '#f1f5f9', padding: '1rem', borderRadius: '14px', marginBottom: '1.5rem' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>Est. Income</span>
                  <p style={{ fontSize: '1.5rem', fontWeight: '800', color: '#15803d' }}>
                    ₹{estimate.estimatedIncome.toLocaleString()}
                  </p>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>CO2 Offset</span>
                  <p style={{ fontSize: '1.5rem', fontWeight: '800', color: '#0369a1' }}>
                    {estimate.co2Saved.toLocaleString()} kg
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  if (user) navigate(`/add-waste?type=${encodeURIComponent(estWasteType)}&qty=${estQuantity}`);
                  else setIsAuthModalOpen(true);
                }}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', borderRadius: '10px', padding: '0.8rem' }}
              >
                Analyze My Full Waste <ArrowRight size={18} />
              </button>
            </div>

          </div>
        </div>

        <style>{`
          @media (min-width: 900px) {
            .hero-grid { grid-template-columns: 1.2fr 0.8fr !important; }
          }
        `}</style>
      </section>

      {/* Live Statistics Counter Section */}
      <section style={{ marginTop: '-2.5rem', position: 'relative', zIndex: 20 }}>
        <div className="container">
          <div className="card" style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
              <div>
                <span style={{ fontSize: '2.25rem', fontWeight: '800', color: '#1b4332' }}>
                  {(impactStats?.totalWasteReusedTons || 4825).toLocaleString()} +
                </span>
                <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#64748b', marginTop: '0.2rem' }}>
                  Tons Waste Diverted
                </p>
              </div>
              <div>
                <span style={{ fontSize: '2.25rem', fontWeight: '800', color: '#d97706' }}>
                  ₹{((impactStats?.totalFarmerIncomeINR || 14850000) / 100000).toFixed(1)} Lakhs
                </span>
                <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#64748b', marginTop: '0.2rem' }}>
                  Farmer Income Generated
                </p>
              </div>
              <div>
                <span style={{ fontSize: '2.25rem', fontWeight: '800', color: '#10b981' }}>
                  {(impactStats?.co2OffsetTons || 6755).toLocaleString()} Tons
                </span>
                <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#64748b', marginTop: '0.2rem' }}>
                  CO2 Emissions Reduced
                </p>
              </div>
              <div>
                <span style={{ fontSize: '2.25rem', fontWeight: '800', color: '#3b82f6' }}>
                  {(impactStats?.participatingFarmers || 1420).toLocaleString()} +
                </span>
                <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#64748b', marginTop: '0.2rem' }}>
                  Active Farmers & Buyers
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section style={{ padding: '6rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 4rem auto' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#2d6a4f', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Simple 4-Step Process
            </span>
            <h2 style={{ fontSize: '2.25rem', fontWeight: '800', color: '#0f172a', marginTop: '0.5rem', marginBottom: '0.75rem' }}>
              How AgriCircular Transforms Crop Residues
            </h2>
            <p style={{ color: '#64748b', fontSize: '1rem' }}>
              A seamless circular ecosystem empowering smallholders and commercial agro-industries.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
            
            {/* Step 1 */}
            <div className="card" style={{ padding: '2rem', position: 'relative' }}>
              <div style={{ width: '3rem', height: '3rem', borderRadius: '14px', backgroundColor: '#e8f5e9', color: '#1b4332', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '1.25rem', marginBottom: '1.25rem' }}>
                1
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '0.5rem' }}>Post Crop Residue</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Enter crop type, estimated quantity, moisture, and farm location using our intuitive form.
              </p>
            </div>

            {/* Step 2 */}
            <div className="card" style={{ padding: '2rem', position: 'relative' }}>
              <div style={{ width: '3rem', height: '3rem', borderRadius: '14px', backgroundColor: '#fef3c7', color: '#b45309', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '1.25rem', marginBottom: '1.25rem' }}>
                2
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '0.5rem' }}>AI Circular Analysis</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Gemini AI computes optimal utilization avenues: Biochar, Bioenergy pellets, Mushroom substrate, or Paper pulp.
              </p>
            </div>

            {/* Step 3 */}
            <div className="card" style={{ padding: '2rem', position: 'relative' }}>
              <div style={{ width: '3rem', height: '3rem', borderRadius: '14px', backgroundColor: '#e0f2fe', color: '#0369a1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '1.25rem', marginBottom: '1.25rem' }}>
                3
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '0.5rem' }}>Buyer & Bulk Matching</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Match directly with local biowaste processors or join community bulk pools to fulfill massive industrial orders.
              </p>
            </div>

            {/* Step 4 */}
            <div className="card" style={{ padding: '2rem', position: 'relative' }}>
              <div style={{ width: '3rem', height: '3rem', borderRadius: '14px', backgroundColor: '#dcfce7', color: '#15803d', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '1.25rem', marginBottom: '1.25rem' }}>
                4
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '0.5rem' }}>Earn & Save Soil</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Receive prompt payout upon collection and earn official carbon offset impact badges.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Circular Economy Waste Conversion Matrix */}
      <section style={{ backgroundColor: '#ffffff', padding: '6rem 0', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3.5rem auto' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#d97706', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Circular Value Creation
            </span>
            <h2 style={{ fontSize: '2.25rem', fontWeight: '800', color: '#0f172a', marginTop: '0.5rem' }}>
              High Value Product Transformations
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem' }}>
            
            <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <div style={{ width: '3rem', height: '3rem', borderRadius: '12px', backgroundColor: '#e8f5e9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>🌾</div>
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#1b4332' }}>Paddy Straw → Compressed Bio-Gas (CBG)</h4>
                <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.3rem' }}>High-energy feedstock replacing diesel & coal in industrial plants.</p>
              </div>
            </div>

            <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <div style={{ width: '3rem', height: '3rem', borderRadius: '12px', backgroundColor: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>🥥</div>
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#b45309' }}>Coconut Husk → Cocopeat & Coir Fiber</h4>
                <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.3rem' }}>Premium soil-less substrate for global greenhouse export markets.</p>
              </div>
            </div>

            <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <div style={{ width: '3rem', height: '3rem', borderRadius: '12px', backgroundColor: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>🎋</div>
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#0369a1' }}>Sugarcane Bagasse → Eco Paper & Tableware</h4>
                <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.3rem' }}>100% biodegradable single-use plastic replacements.</p>
              </div>
            </div>

            <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <div style={{ width: '3rem', height: '3rem', borderRadius: '12px', backgroundColor: '#f3e8ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>🍌</div>
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#7e22ce' }}>Banana Stalk → Sustainable Textile Fiber</h4>
                <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.3rem' }}>Strong natural fiber for eco-friendly fashion fabrics & crafts.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <div style={{
            backgroundColor: '#1b4332',
            borderRadius: '24px',
            padding: '4rem 2rem',
            textAlign: 'center',
            color: 'white',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
              Ready to Turn Your Crop Residues into Revenue?
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#b7e4c7', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
              Join thousands of forward-thinking farmers building a cleaner, wealthier agricultural future today.
            </p>
            <button
              onClick={() => {
                if (user) navigate('/dashboard');
                else setIsAuthModalOpen(true);
              }}
              className="btn-accent"
              style={{ fontSize: '1.1rem', padding: '0.9rem 2.2rem', borderRadius: '12px' }}
            >
              Start Free MVP Demonstration <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
