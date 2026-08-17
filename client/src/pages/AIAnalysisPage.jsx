import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useWaste } from '../context/WasteContext';
import { 
  Sparkles, 
  Sprout, 
  Store, 
  Users, 
  TrendingUp, 
  ShieldCheck, 
  CheckCircle2, 
  Flame, 
  ArrowRight, 
  Award, 
  Layers, 
  HelpCircle, 
  Cpu 
} from 'lucide-react';

export const AIAnalysisPage = () => {
  const { selectedEntryForAnalysis, wasteEntries, showToast } = useWaste();
  const navigate = useNavigate();

  // If no entry is currently selected, pick the latest entry or sample
  const entry = selectedEntryForAnalysis || wasteEntries[0] || {
    id: 'w-sample',
    wasteType: 'Paddy Straw',
    quantity: 1200,
    unit: 'kg',
    location: 'Ludhiana, Punjab',
    moistureContent: '14%',
    aiAnalysis: {
      overallScore: 94,
      recommendations: [
        {
          method: "Biomass Pellets / Biofuel Feedstock",
          suitability: "High",
          suitabilityScore: 96,
          estimatedValue: "₹2,800 - ₹3,500 / ton",
          processing: "Mechanical shredding & baling",
          benefits: "Substitutes industrial coal in power plant boilers",
          difficulty: "Easy"
        },
        {
          method: "Biochar & Carbon Sequestration",
          suitability: "High",
          suitabilityScore: 92,
          estimatedValue: "₹4,000 - ₹5,500 / ton",
          processing: "Controlled pyrolysis",
          benefits: "Locks soil carbon for decades, improves water retention",
          difficulty: "Medium"
        },
        {
          method: "Paddy Straw Mushroom Substrate",
          suitability: "High",
          suitabilityScore: 88,
          estimatedValue: "₹3,000 - ₹4,200 / ton",
          processing: "Soaking & pasteurization",
          benefits: "High profit cash crop within 3 weeks",
          difficulty: "Medium"
        }
      ],
      co2OffsetKg: 1680,
      burningAvoidedPercent: 100,
      aiSummary: "Paddy straw with low moisture (14%) is highly suitable for Biomass Pelleting and Biochar production."
    }
  };

  const [selectedMethodIndex, setSelectedMethodIndex] = useState(0);

  const handleSelectRecommendation = (methodName) => {
    showToast(`🎯 Selected "${methodName}" as preferred utilization path!`);
  };

  const ai = entry.aiAnalysis || {
    overallScore: 90,
    recommendations: [],
    co2OffsetKg: 1400,
    aiSummary: "High commercial potential for bioenergy."
  };

  return (
    <div style={{ padding: '3rem 0', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <div className="container" style={{ maxWidth: '1050px' }}>
        
        {/* Top Header Card */}
        <div className="card animate-fade-in" style={{ padding: '2rem', backgroundColor: '#1b4332', color: 'white', borderRadius: '24px', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 0.75rem', borderRadius: '9999px', backgroundColor: 'rgba(255,255,255,0.12)', color: '#f59e0b', fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.75rem' }}>
                <Cpu size={15} /> Gemini AI Agricultural Waste Intelligence Report
              </div>
              <h1 style={{ fontSize: '2.25rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                AI Analysis: {entry.wasteType}
              </h1>
              <p style={{ fontSize: '1rem', color: '#b7e4c7' }}>
                Batch Quantity: <strong>{entry.quantity} {entry.unit}</strong> | Location: <strong>{entry.location}</strong> | Moisture: <strong>{entry.moistureContent || '14%'}</strong>
              </p>
            </div>

            {/* Circular Viability Score Badge */}
            <div style={{ textAlign: 'center', backgroundColor: 'rgba(255,255,255,0.1)', padding: '1.25rem 1.75rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.15)' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#b7e4c7', textTransform: 'uppercase' }}>
                Circular Viability Index
              </span>
              <p style={{ fontSize: '2.75rem', fontWeight: '900', color: '#f59e0b', lineHeight: '1.1', marginTop: '0.2rem' }}>
                {ai.overallScore} <span style={{ fontSize: '1.25rem', color: '#94a3b8' }}>/ 100</span>
              </p>
              <span className="badge badge-green" style={{ marginTop: '0.3rem' }}>Optimal Value Grade</span>
            </div>
          </div>

          {/* AI Summary Banner */}
          <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.15)', fontSize: '0.95rem', color: '#e2e8f0', lineHeight: '1.6' }}>
            <Sparkles size={18} color="#f59e0b" style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'text-bottom' }} />
            <strong>AI Executive Summary:</strong> {ai.aiSummary}
          </div>
        </div>

        {/* Feature 6: Recommendation Cards Section */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0f172a' }}>
                Recommended Utilization Pathways
              </h2>
              <p style={{ color: '#64748b', fontSize: '0.875rem' }}>
                Ranked by suitability score, economic return per ton, and processing effort.
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {ai.recommendations?.map((rec, index) => {
              const isSelected = selectedMethodIndex === index;
              return (
                <div
                  key={index}
                  className="card"
                  style={{
                    padding: '1.5rem',
                    borderRadius: '18px',
                    border: isSelected ? '2px solid #2d6a4f' : '1px solid #e2e8f0',
                    boxShadow: isSelected ? '0 10px 25px rgba(45,106,79,0.15)' : 'none',
                    backgroundColor: isSelected ? '#ffffff' : '#fdfdfd',
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <span className={`badge ${rec.suitability === 'High' ? 'badge-green' : 'badge-amber'}`}>
                      {rec.suitability} Suitability ({rec.suitabilityScore}%)
                    </span>
                    <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b', backgroundColor: '#f1f5f9', padding: '0.25rem 0.5rem', borderRadius: '6px' }}>
                      Difficulty: {rec.difficulty || 'Easy'}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#1b4332', marginBottom: '0.5rem' }}>
                    {rec.method}
                  </h3>

                  {/* Estimated Value Box */}
                  <div style={{ backgroundColor: '#f8fafc', padding: '0.75rem', borderRadius: '10px', marginBottom: '1rem', border: '1px solid #e2e8f0' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>
                      Estimated Market Value
                    </span>
                    <p style={{ fontSize: '1.35rem', fontWeight: '800', color: '#15803d', marginTop: '0.1rem' }}>
                      {rec.estimatedValue}
                    </p>
                  </div>

                  <div style={{ fontSize: '0.85rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem' }}>
                    <div>
                      <strong style={{ color: '#1e293b' }}>⚙️ Required Processing:</strong> {rec.processing}
                    </div>
                    <div>
                      <strong style={{ color: '#1e293b' }}>🌱 Key Benefits:</strong> {rec.benefits}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedMethodIndex(index);
                      handleSelectRecommendation(rec.method);
                    }}
                    style={{
                      width: '100%',
                      padding: '0.65rem',
                      borderRadius: '10px',
                      fontSize: '0.875rem',
                      fontWeight: '700',
                      backgroundColor: isSelected ? '#1b4332' : '#f1f5f9',
                      color: isSelected ? 'white' : '#334155',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    {isSelected ? <CheckCircle2 size={16} color="#52b788" /> : null}
                    {isSelected ? 'Selected Utilization Path' : 'Select This Method'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Monetization Panel */}
        <div className="card" style={{ padding: '2rem', backgroundColor: '#ffffff', borderRadius: '20px', border: '1px solid #cbd5e1' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.5rem' }}>
            Next Steps for Monetizing This Crop Residue
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1.5rem' }}>
            Choose whether to sell directly to an individual industrial buyer or pool your quantity with neighboring farmers.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            
            <div style={{ padding: '1.25rem', borderRadius: '14px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <Store size={20} color="#15803d" />
                <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#14532d' }}>Option A: Sell on Marketplace</h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#166534', marginBottom: '1rem' }}>
                Connect directly with bioenergy plants and paper mills seeking {entry.wasteType}.
              </p>
              <Link to="/marketplace" className="btn-primary" style={{ fontSize: '0.85rem', width: '100%', justifyContent: 'center' }}>
                Browse Active Buyers <ArrowRight size={16} />
              </Link>
            </div>

            <div style={{ padding: '1.25rem', borderRadius: '14px', backgroundColor: '#fffbeb', border: '1px solid #fde68a' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <Users size={20} color="#b45309" />
                <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#78350f' }}>Option B: Join Bulk Collection Drive</h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#92400e', marginBottom: '1rem' }}>
                Combine your {entry.quantity} {entry.unit} with regional farmers to meet large minimum shipment thresholds.
              </p>
              <Link to="/community" className="btn-accent" style={{ fontSize: '0.85rem', width: '100%', justifyContent: 'center' }}>
                Join Bulk Pool Drive <ArrowRight size={16} />
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
