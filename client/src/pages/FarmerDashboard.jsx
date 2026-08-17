import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWaste } from '../context/WasteContext';
import { 
  Sprout, 
  PlusCircle, 
  Sparkles, 
  Coins, 
  Leaf, 
  TrendingUp, 
  Eye, 
  ArrowUpRight, 
  Recycle, 
  Building2, 
  Users, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

export const FarmerDashboard = () => {
  const { user, setIsAuthModalOpen } = useAuth();
  const { wasteEntries, setSelectedEntryForAnalysis, collections } = useWaste();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <div className="card" style={{ maxWidth: '480px', margin: '0 auto', padding: '3rem 2rem' }}>
          <Sprout size={48} color="#2d6a4f" style={{ margin: '0 auto 1rem auto' }} />
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>Access Farmer Dashboard</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Please log in or sign up as a farmer to view your listed crop waste and earnings.
          </p>
          <button onClick={() => setIsAuthModalOpen(true)} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            Log In / Sign Up
          </button>
        </div>
      </div>
    );
  }

  // Compute farmer specific metrics
  const userEntries = wasteEntries.filter(w => w.userId === user.id || user.userType === 'farmer');
  const totalWasteKg = userEntries.reduce((sum, w) => sum + (w.unit === 'kg' ? w.quantity : w.quantity * 1000), 0);
  const totalWasteTons = (totalWasteKg / 1000).toFixed(1);

  const reusedEntries = userEntries.filter(w => w.status === 'Processed' || w.status === 'In Pool');
  const wasteReusedTons = (reusedEntries.reduce((sum, w) => sum + (w.unit === 'kg' ? w.quantity : w.quantity * 1000), 0) / 1000).toFixed(1);

  const estimatedEarnings = user.totalEarnings || Math.round(totalWasteTons * 3100);
  const co2Offset = Math.round(totalWasteTons * 1450);

  // Chart data
  const monthlyChartData = [
    { month: 'May', waste: 2.2, earnings: 6800 },
    { month: 'Jun', waste: 3.5, earnings: 10500 },
    { month: 'Jul', waste: 4.8, earnings: 14200 },
    { month: 'Aug', waste: parseFloat(totalWasteTons) || 5.2, earnings: estimatedEarnings }
  ];

  const pieData = [
    { name: 'Paddy Straw', value: 45, color: '#1b4332' },
    { name: 'Sugarcane Bagasse', value: 30, color: '#2d6a4f' },
    { name: 'Coconut Waste', value: 15, color: '#d97706' },
    { name: 'Others', value: 10, color: '#52b788' }
  ];

  const handleViewAnalysis = (entry) => {
    setSelectedEntryForAnalysis(entry);
    navigate('/ai-analysis');
  };

  return (
    <div style={{ padding: '2.5rem 0', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <div className="container">
        
        {/* Header Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h1 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a' }}>
                Welcome back, {user.name} 👋
              </h1>
              <span className="badge badge-green">Farmer Verified</span>
            </div>
            <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '0.2rem' }}>
              Farm Location: <strong style={{ color: '#334155' }}>{user.location || 'Ludhiana, Punjab'}</strong> ({user.farmSize || '12 Acres'})
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Link to="/add-waste" className="btn-primary" style={{ borderRadius: '10px' }}>
              <PlusCircle size={18} /> Add New Crop Waste
            </Link>
            <Link to="/marketplace" className="btn-accent" style={{ borderRadius: '10px' }}>
              <Store size={18} /> View Buyer Demands
            </Link>
          </div>
        </div>

        {/* Feature 3: KPI Metrics Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
          
          {/* Metric 1 */}
          <div className="card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>
                Total Waste Added
              </span>
              <div style={{ width: '2.25rem', height: '2.25rem', borderRadius: '10px', backgroundColor: '#e8f5e9', color: '#1b4332', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sprout size={18} />
              </div>
            </div>
            <p style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a' }}>
              {totalWasteTons} <span style={{ fontSize: '1rem', fontWeight: '600', color: '#64748b' }}>Tons</span>
            </p>
            <span style={{ fontSize: '0.75rem', color: '#15803d', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '0.2rem', marginTop: '0.4rem' }}>
              <ArrowUpRight size={12} /> {userEntries.length} Listed Entries
            </span>
          </div>

          {/* Metric 2 */}
          <div className="card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>
                Waste Reused / Sold
              </span>
              <div style={{ width: '2.25rem', height: '2.25rem', borderRadius: '10px', backgroundColor: '#e0f2fe', color: '#0369a1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Recycle size={18} />
              </div>
            </div>
            <p style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a' }}>
              {wasteReusedTons} <span style={{ fontSize: '1rem', fontWeight: '600', color: '#64748b' }}>Tons</span>
            </p>
            <span style={{ fontSize: '0.75rem', color: '#0369a1', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '0.2rem', marginTop: '0.4rem' }}>
              <CheckCircle2 size={12} /> Zero Stubble Burning
            </span>
          </div>

          {/* Metric 3 */}
          <div className="card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>
                Estimated Earnings
              </span>
              <div style={{ width: '2.25rem', height: '2.25rem', borderRadius: '10px', backgroundColor: '#fef3c7', color: '#b45309', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Coins size={18} />
              </div>
            </div>
            <p style={{ fontSize: '1.75rem', fontWeight: '800', color: '#15803d' }}>
              ₹{estimatedEarnings.toLocaleString()}
            </p>
            <span style={{ fontSize: '0.75rem', color: '#b45309', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '0.2rem', marginTop: '0.4rem' }}>
              <TrendingUp size={12} /> Avg ₹3,100 / Ton
            </span>
          </div>

          {/* Metric 4 */}
          <div className="card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>
                Environmental CO2 Saved
              </span>
              <div style={{ width: '2.25rem', height: '2.25rem', borderRadius: '10px', backgroundColor: '#dcfce7', color: '#15803d', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Leaf size={18} />
              </div>
            </div>
            <p style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a' }}>
              {co2Offset.toLocaleString()} <span style={{ fontSize: '1rem', fontWeight: '600', color: '#64748b' }}>kg</span>
            </p>
            <span style={{ fontSize: '0.75rem', color: '#15803d', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '0.2rem', marginTop: '0.4rem' }}>
              <Leaf size={12} /> Carbon Credit Eligible
            </span>
          </div>

        </div>

        {/* Charts & Actions Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem', marginBottom: '2rem' }} className="grid-2col">
          
          {/* Chart 1: Monthly Generation & Income */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.25rem', color: '#0f172a' }}>
              Monthly Waste Diverted & Revenue Growth
            </h3>
            <div style={{ width: '100%', height: '240px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyChartData}>
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip formatter={(value, name) => [name === 'earnings' ? `₹${value}` : `${value} Tons`, name === 'earnings' ? 'Earnings' : 'Waste (Tons)']} />
                  <Bar dataKey="waste" fill="#2d6a4f" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Action Recommendations & Active Pools */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="card" style={{ padding: '1.25rem', backgroundColor: '#1b4332', color: 'white' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <Sparkles size={20} color="#f59e0b" />
                <h4 style={{ fontSize: '1rem', fontWeight: '700' }}>AI Recommended Next Action</h4>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#b7e4c7', lineHeight: '1.5', marginBottom: '1rem' }}>
                You have 1,200 kg Paddy Straw listed. High buyer demand in Jalandhar offering <strong>₹3,300/ton</strong> for Bio-Gas production!
              </p>
              <Link to="/community" className="btn-accent" style={{ fontSize: '0.85rem', padding: '0.5rem 1rem', width: 'fit-content' }}>
                Join Ludhiana Bulk Pool <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '0.75rem', color: '#0f172a' }}>
                Active Community Bulk Drives
              </h4>
              {collections.slice(0, 2).map((col) => (
                <div key={col.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem 0', borderBottom: '1px solid #f1f5f9' }}>
                  <div>
                    <p style={{ fontSize: '0.85rem', fontWeight: '700', color: '#1b4332' }}>{col.title}</p>
                    <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Target: {col.targetQuantity} Tons ({col.currentQuantity} Tons collected)</p>
                  </div>
                  <Link to="/community" style={{ fontSize: '0.8rem', fontWeight: '700', color: '#2d6a4f' }}>
                    Join Pool →
                  </Link>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Feature 3: Recent Waste Entries Table */}
        <div className="card" style={{ padding: '1.5rem', overflowX: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#0f172a' }}>Recent Crop Waste Entries</h3>
              <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Manage your submitted agricultural residue and view AI monetization analysis.</p>
            </div>
            <Link to="/add-waste" className="btn-primary" style={{ fontSize: '0.85rem', padding: '0.45rem 0.9rem' }}>
              + Add Entry
            </Link>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#475569', fontWeight: '700' }}>
                <th style={{ padding: '0.75rem 1rem' }}>Waste Type</th>
                <th style={{ padding: '0.75rem 1rem' }}>Quantity</th>
                <th style={{ padding: '0.75rem 1rem' }}>Date Listed</th>
                <th style={{ padding: '0.75rem 1rem' }}>Status</th>
                <th style={{ padding: '0.75rem 1rem' }}>Top AI Recommendation</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {userEntries.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
                    No crop waste entries added yet. Click "Add New Crop Waste" to list your harvest residue!
                  </td>
                </tr>
              ) : (
                userEntries.map((item) => (
                  <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '0.85rem 1rem', fontWeight: '700', color: '#1b4332' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <img src={item.image} alt={item.wasteType} style={{ width: '2.25rem', height: '2.25rem', borderRadius: '8px', objectFit: 'cover' }} />
                        <div>
                          <span>{item.wasteType}</span>
                          <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', fontWeight: '400' }}>{item.location}</span>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '0.85rem 1rem', fontWeight: '600' }}>
                      {item.quantity} {item.unit}
                    </td>
                    <td style={{ padding: '0.85rem 1rem', color: '#64748b' }}>
                      {item.date}
                    </td>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <span className={`badge ${item.status === 'Available' ? 'badge-amber' : item.status === 'Listed' ? 'badge-green' : 'badge-blue'}`}>
                        {item.status}
                      </span>
                    </td>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      {item.aiAnalysis?.recommendations?.[0] ? (
                        <div style={{ fontSize: '0.8rem' }}>
                          <span style={{ fontWeight: '700', color: '#15803d' }}>{item.aiAnalysis.recommendations[0].method}</span>
                          <span style={{ display: 'block', color: '#64748b' }}>Est: {item.aiAnalysis.recommendations[0].estimatedValue}</span>
                        </div>
                      ) : (
                        <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Pending AI run</span>
                      )}
                    </td>
                    <td style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>
                      <button
                        onClick={() => handleViewAnalysis(item)}
                        className="btn-secondary"
                        style={{ fontSize: '0.75rem', padding: '0.35rem 0.7rem' }}
                      >
                        <Sparkles size={14} color="#d97706" /> AI Breakdown
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>

      <style>{`
        @media (min-width: 850px) {
          .grid-2col { grid-template-columns: 1.4fr 0.8fr !important; }
        }
      `}</style>
    </div>
  );
};
