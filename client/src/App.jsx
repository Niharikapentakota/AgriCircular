import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { WasteProvider } from './context/WasteContext';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { Toast } from './components/Toast';

import { LandingPage } from './pages/LandingPage';
import { FarmerDashboard } from './pages/FarmerDashboard';
import { AddWastePage } from './pages/AddWastePage';
import { AIAnalysisPage } from './pages/AIAnalysisPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { CommunityCollectionsPage } from './pages/CommunityCollectionsPage';
import { ImpactDashboardPage } from './pages/ImpactDashboardPage';
import { ProfilePage } from './pages/ProfilePage';

export function App() {
  return (
    <AuthProvider>
      <WasteProvider>
        <Router>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <main style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/dashboard" element={<FarmerDashboard />} />
                <Route path="/add-waste" element={<AddWastePage />} />
                <Route path="/ai-analysis" element={<AIAnalysisPage />} />
                <Route path="/marketplace" element={<MarketplacePage />} />
                <Route path="/community" element={<CommunityCollectionsPage />} />
                <Route path="/impact" element={<ImpactDashboardPage />} />
                <Route path="/profile" element={<ProfilePage />} />
              </Routes>
            </main>
            <Footer />
            <AuthModal />
            <Toast />
          </div>
        </Router>
      </WasteProvider>
    </AuthProvider>
  );
}

export default App;
