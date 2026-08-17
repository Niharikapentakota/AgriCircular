import React from 'react';
import { useWaste } from '../context/WasteContext';
import { 
  BarChart3, 
  Flame, 
  Leaf, 
  Coins, 
  Users, 
  Recycle, 
  Award, 
  TrendingUp, 
  Globe2, 
  Droplet 
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend } from 'recharts';

export const ImpactDashboardPage = () => {
  const { impactStats } = useWaste();

  const stats = impactStats || {
    totalWasteReusedTons: 4825,
    stubbleBurningAvoidedTons: 3950,
    co2OffsetTons: 6755,
    participatingFarmers: 1420,
    totalFarmerIncomeINR: 14850000,
    monthlyImpact: [
      { month: 'Mar', wasteTons: 320, incomeThousand: 960, co2Tons: 448 },
      { month: 'Apr', wasteTons: 450, incomeThousand: 1350, co2Tons: 630 },
      { month: 'May', wasteTons: 610, incomeThousand: 1830, co2Tons: 854 },
      { month: 'Jun', wasteTons: 820, incomeThousand: 2460, co2Tons: 1148 },
      { month: 'Jul', wasteTons: 1150, incomeThousand: 3560, co2Tons: 1610 },
      { month: 'Aug', wasteTons: 1475, incomeThousand: 4690, co2Tons: 2065 }
    ],
    wasteTypeBreakdown: [
      { name: 'Paddy Straw', value: 42, color: '#1b4332' },
      { name: 'Sugarcane Bagasse', value: 24, color: '#2d6a4f' },
      { name: 'Coconut Waste', value: 15, color: '#d97706' },
      { name: 'Cotton Stalks', value: 11, color: '#52b788' },
      { name: 'Banana & Others', value: 8, color: '#b7e4c7' }
    ]
  };

  return (
    <div style={{ padding: '3rem 0', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 0.75rem', borderRadius: '9999px', backgroundColor: '#dcfce7', color: '#15803d', fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.4rem' }}>
            <Globe2 size={14} /> ESG & Environmental Sustainability Metrics
          </div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: '800', color: '#0f172a' }}>
            Environmental Impact & Stubble Reduction Dashboard
          </h1>
          <p style={{ color: '#64748b', fontSize: '1rem' }}>
            Real-time analytics tracking carbon sequestration, avoided open field burning, and rural prosperity.
          </p>
        </div>

        {/* Feature 9: Macro Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
          
          <div className="card" style={{ padding: '1.5rem', backgroundColor: '#1b4332', color: 'white', borderRadius: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.8rem', color: '#b7e4c7', textTransform: 'uppercase', fontWeight: '700' }}>
                Total Waste Diverted
              </span>
              <Recycle size={22} color="#52b788" />
            </div>
            <p style={{ fontSize: '2.25rem', fontWeight: '800', lineHeight: '1.1' }}>
              {stats.totalWasteReusedTons.toLocaleString()} <span style={{ fontSize: '1.1rem', color: '#b7e4c7' }}>Tons</span>
            </p>
            <span style={{ fontSize: '0.75rem', color: '#b7e4c7', display: 'block', marginTop: '0.5rem' }}>
              Diverted from landfills & burn fields
            </span>
          </div>

          <div className="card" style={{ padding: '1.5rem', borderRadius: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>
                Field Burning Avoided
              </span>
              <Flame size={22} color="#ef4444" />
            </div>
            <p style={{ fontSize: '2.25rem', fontWeight: '800', color: '#dc2626', lineHeight: '1.1' }}>
              {stats.stubbleBurningAvoidedTons.toLocaleString()} <span style={{ fontSize: '1.1rem', color: '#64748b' }}>Tons</span>
            </p>
            <span style={{ fontSize: '0.75rem', color: '#dc2626', fontWeight: '600', display: 'block', marginTop: '0.5rem' }}>
              Prevented toxic smog pollution
            </span>
          </div>

          <div className="card" style={{ padding: '1.5rem', borderRadius: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>
                CO2 Emissions Reduced
              </span>
              <Leaf size={22} color="#10b981" />
            </div>
            <p style={{ fontSize: '2.25rem', fontWeight: '800', color: '#15803d', lineHeight: '1.1' }}>
              {stats.co2OffsetTons.toLocaleString()} <span style={{ fontSize: '1.1rem', color: '#64748b' }}>MT</span>
            </p>
            <span style={{ fontSize: '0.75rem', color: '#15803d', fontWeight: '600', display: 'block', marginTop: '0.5rem' }}>
              Equivalent to planting ~300k trees
            </span>
          </div>

          <div className="card" style={{ padding: '1.5rem', borderRadius: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>
                Farmer Wealth Generated
              </span>
              <Coins size={22} color="#d97706" />
            </div>
            <p style={{ fontSize: '2.25rem', fontWeight: '800', color: '#b45309', lineHeight: '1.1' }}>
              ₹{(stats.totalFarmerIncomeINR / 100000).toFixed(2)} <span style={{ fontSize: '1.1rem', color: '#64748b' }}>Lakhs</span>
            </p>
            <span style={{ fontSize: '0.75rem', color: '#b45309', fontWeight: '600', display: 'block', marginTop: '0.5rem' }}>
              Paid to {stats.participatingFarmers} smallholders
            </span>
          </div>

        </div>

        {/* Charts Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', marginBottom: '2.5rem' }} className="grid-charts">
          
          {/* Cumulative CO2 & Waste Diverted Growth */}
          <div className="card" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.3rem' }}>
              Monthly CO2 Reduction & Waste Diversion Trend
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1.5rem' }}>
              Metric Tons of CO2 equivalent offset over time across participating districts.
            </p>
            
            <div style={{ width: '100%', height: '280px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.monthlyImpact}>
                  <defs>
                    <linearGradient id="colorCo2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2d6a4f" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#2d6a4f" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip formatter={(val) => [`${val} Tons`, 'CO2 Offset']} />
                  <Area type="monotone" dataKey="co2Tons" stroke="#1b4332" fillOpacity={1} fill="url(#colorCo2)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Waste Composition Breakdown */}
          <div className="card" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.3rem' }}>
              Crop Residue Volume Breakdown
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem' }}>
              Percentage distribution of agricultural waste types processed.
            </p>

            <div style={{ width: '100%', height: '240px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.wasteTypeBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {stats.wasteTypeBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => [`${val}%`, 'Share']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        @media (min-width: 900px) {
          .grid-charts { grid-template-columns: 1.4fr 0.8fr !important; }
        }
      `}</style>
    </div>
  );
};
