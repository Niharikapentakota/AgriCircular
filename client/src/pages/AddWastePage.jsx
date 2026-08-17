import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWaste } from '../context/WasteContext';
import { 
  PlusCircle, 
  Sprout, 
  Sparkles, 
  MapPin, 
  Calendar, 
  Droplets, 
  FileText, 
  Image as ImageIcon, 
  ArrowRight, 
  CheckCircle2, 
  Info 
} from 'lucide-react';

export const AddWastePage = () => {
  const { user, setIsAuthModalOpen } = useAuth();
  const { addWasteEntry, analyzeWasteWithAI, setSelectedEntryForAnalysis } = useWaste();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Form State
  const [wasteType, setWasteType] = useState(searchParams.get('type') || 'Paddy Straw');
  const [quantity, setQuantity] = useState(searchParams.get('qty') || 1000);
  const [unit, setUnit] = useState('kg');
  const [location, setLocation] = useState(user?.location || 'Ludhiana, Punjab');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [moistureContent, setMoistureContent] = useState('14%');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [instantAiPreview, setInstantAiPreview] = useState(null);

  const wasteTypesOptions = [
    { name: 'Paddy Straw', desc: 'Rice crop residue from harvesting' },
    { name: 'Paddy Husk', desc: 'Rice milling hull byproduct' },
    { name: 'Coconut Waste', desc: 'Husk, coir pith and shell' },
    { name: 'Sugarcane Waste', desc: 'Crushed bagasse and tops' },
    { name: 'Banana Waste', desc: 'Pseudostems, leaves and stalks' },
    { name: 'Cotton Stalks', desc: 'Woody stem stalks post picking' },
    { name: 'Maize Residue', desc: 'Corn stover and cobs' },
    { name: 'Vegetable Waste', desc: 'Market surplus and farm culls' },
    { name: 'Fruit Waste', desc: 'Pomace and peel waste' },
    { name: 'Other', desc: 'Miscellaneous organic agricultural waste' }
  ];

  // Trigger quick instant preview when wasteType or quantity changes
  useEffect(() => {
    let unmounted = false;
    const fetchPreview = async () => {
      const res = await analyzeWasteWithAI({ wasteType, quantity, unit, location });
      if (!unmounted && res?.analysis) {
        setInstantAiPreview(res.analysis);
      }
    };
    fetchPreview();
    return () => { unmounted = true; };
  }, [wasteType, quantity, unit]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    setLoading(true);

    try {
      // 1. Run AI analysis
      const aiResult = await analyzeWasteWithAI({
        wasteType,
        quantity: Number(quantity),
        unit,
        location,
        moistureContent,
        description
      });

      // 2. Build entry payload
      const entryPayload = {
        userId: user.id,
        farmerName: user.name,
        wasteType,
        quantity: Number(quantity),
        unit,
        location,
        date,
        moistureContent,
        description,
        image,
        aiAnalysis: aiResult?.analysis || null
      };

      // 3. Save entry to database
      const saved = await addWasteEntry(entryPayload);

      // 4. Set as selected for detail view & navigate
      if (saved) {
        setSelectedEntryForAnalysis(saved);
        navigate('/ai-analysis');
      }
    } catch (err) {
      console.error('Submission error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '3rem 0', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 0.75rem', borderRadius: '9999px', backgroundColor: '#e8f5e9', color: '#15803d', fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.5rem' }}>
            <PlusCircle size={14} /> New Waste Entry Form
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a' }}>
            Add Agricultural Waste for AI Analysis
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
            Enter details of your crop residue to calculate monetization potential and match with buyers.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }} className="form-grid">
          
          {/* Main Form */}
          <form onSubmit={handleSubmit} className="card" style={{ padding: '2rem' }}>
            
            {/* Waste Type Grid Selector */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.6rem' }}>
                1. Select Agricultural Waste Type *
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.75rem' }}>
                {wasteTypesOptions.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setWasteType(item.name)}
                    style={{
                      textAlign: 'left',
                      padding: '0.75rem',
                      borderRadius: '12px',
                      border: wasteType === item.name ? '2px solid #2d6a4f' : '1px solid #cbd5e1',
                      backgroundColor: wasteType === item.name ? '#e8f5e9' : 'white',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <p style={{ fontSize: '0.875rem', fontWeight: '700', color: wasteType === item.name ? '#1b4332' : '#1e293b' }}>
                      {item.name}
                    </p>
                    <p style={{ fontSize: '0.725rem', color: '#64748b', marginTop: '0.15rem', lineHeight: '1.3' }}>
                      {item.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Unit Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.4rem' }}>
                  2. Quantity *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g. 1000"
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.95rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.4rem' }}>
                  Unit
                </label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.95rem', backgroundColor: '#f8fafc', fontWeight: '600' }}
                >
                  <option value="kg">Kilograms (kg)</option>
                  <option value="Tons">Metric Tons</option>
                  <option value="Quintals">Quintals (100kg)</option>
                </select>
              </div>
            </div>

            {/* Location & Harvest Date Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.4rem' }}>
                  3. Location (District, State) *
                </label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={16} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Ludhiana, Punjab"
                    style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.4rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.95rem' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.4rem' }}>
                  4. Harvest / Availability Date
                </label>
                <div style={{ position: 'relative' }}>
                  <Calendar size={16} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.4rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.95rem' }}
                  />
                </div>
              </div>
            </div>

            {/* Moisture Content Slider */}
            <div style={{ marginBottom: '1.5rem', backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#334155', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Droplets size={16} color="#0284c7" /> Moisture Content Level
                </label>
                <span style={{ fontSize: '0.85rem', fontWeight: '800', color: '#0284c7' }}>{moistureContent}</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                value={parseInt(moistureContent) || 14}
                onChange={(e) => setMoistureContent(`${e.target.value}%`)}
                style={{ width: '100%', accentColor: '#0284c7' }}
              />
              <span style={{ display: 'block', fontSize: '0.725rem', color: '#64748b', marginTop: '0.3rem' }}>
                Tip: Dry straw (&lt;18% moisture) receives higher pricing from biomass energy plants.
              </span>
            </div>

            {/* Additional Description */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.4rem' }}>
                5. Additional Field Description & Notes (Optional)
              </label>
              <textarea
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Free from dust and stones. Baler machine accessible directly from main road..."
                style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '0.9rem', fontSize: '1rem', borderRadius: '12px' }}
            >
              {loading ? (
                <span>🤖 Running Gemini AI Analysis...</span>
              ) : (
                <>
                  <Sparkles size={18} color="#f59e0b" /> Submit & View AI Analysis <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Right Panel: Real-time AI Suitability Live Preview */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card" style={{ padding: '1.5rem', backgroundColor: '#1b4332', color: 'white', position: 'sticky', top: '5.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <Sparkles size={20} color="#f59e0b" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: '800' }}>Live AI Analysis Preview</h3>
              </div>

              {instantAiPreview ? (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', borderRadius: '10px', backgroundColor: 'rgba(255,255,255,0.1)', marginBottom: '1.25rem' }}>
                    <span style={{ fontSize: '0.85rem', color: '#b7e4c7' }}>Circular Viability Index</span>
                    <span style={{ fontSize: '1.25rem', fontWeight: '800', color: '#f59e0b' }}>
                      {instantAiPreview.overallScore} / 100
                    </span>
                  </div>

                  <p style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: '700', marginBottom: '0.6rem' }}>
                    Top Recommended Avenues for {wasteType}:
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.25rem' }}>
                    {instantAiPreview.recommendations?.slice(0, 3).map((rec, i) => (
                      <div key={i} style={{ backgroundColor: 'rgba(255,255,255,0.08)', padding: '0.65rem 0.85rem', borderRadius: '8px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'white' }}>{rec.method}</span>
                          <span className="badge badge-green" style={{ fontSize: '0.7rem' }}>{rec.suitability}</span>
                        </div>
                        <span style={{ display: 'block', fontSize: '0.75rem', color: '#b7e4c7', marginTop: '0.2rem' }}>
                          Est. Value: {rec.estimatedValue}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div style={{ padding: '0.75rem', borderRadius: '8px', backgroundColor: 'rgba(45, 106, 79, 0.4)', border: '1px solid rgba(82, 183, 136, 0.3)', fontSize: '0.8rem', color: '#cbd5e1' }}>
                    <Info size={14} style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: 'text-bottom' }} />
                    Submitting this form will record your crop waste entry and unlock buyer matching on the marketplace!
                  </div>
                </div>
              ) : (
                <p style={{ fontSize: '0.85rem', color: '#b7e4c7' }}>Select waste type and quantity to generate instant preview...</p>
              )}
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (min-width: 850px) {
          .form-grid { grid-template-columns: 1.4fr 0.8fr !important; }
        }
      `}</style>
    </div>
  );
};
