import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('agri_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    // Default demo farmer user
    return {
      id: 'u-farmer-1',
      name: 'Ramesh Patel',
      email: 'ramesh@farm.org',
      phone: '+91 98765 43210',
      userType: 'farmer',
      location: 'Ludhiana, Punjab',
      farmSize: '12 Acres',
      totalWasteContributed: 14.5,
      totalEarnings: 38400,
      joinedCollections: ['col-1'],
      avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80'
    };
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('agri_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('agri_user');
    }
  }, [user]);

  const login = (userData) => {
    setUser(userData);
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    setUser(null);
  };

  const switchRole = (newRole) => {
    if (!user) return;
    const updated = { ...user, userType: newRole };
    setUser(updated);
  };

  // Quick switch demo accounts
  const setDemoAccount = (type) => {
    if (type === 'farmer') {
      login({
        id: 'u-farmer-1',
        name: 'Ramesh Patel',
        email: 'ramesh@farm.org',
        phone: '+91 98765 43210',
        userType: 'farmer',
        location: 'Ludhiana, Punjab',
        farmSize: '12 Acres',
        totalWasteContributed: 14.5,
        totalEarnings: 38400,
        joinedCollections: ['col-1'],
        avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80'
      });
    } else if (type === 'buyer') {
      login({
        id: 'u-buyer-1',
        name: 'GreenFuel BioEnergy Ltd',
        email: 'procurement@greenfuel.in',
        phone: '+91 98111 22334',
        userType: 'buyer',
        location: 'Jalandhar, Punjab',
        company: 'GreenFuel BioEnergy',
        requirements: 'Paddy Straw, Sugarcane Bagasse',
        avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150&auto=format&fit=crop&q=80'
      });
    } else if (type === 'admin') {
      login({
        id: 'u-admin-1',
        name: 'Admin Supervisor',
        email: 'admin@agricircular.org',
        phone: '+91 99000 88776',
        userType: 'admin',
        location: 'New Delhi, India',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
      });
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      switchRole,
      setDemoAccount,
      isAuthModalOpen,
      setIsAuthModalOpen
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
