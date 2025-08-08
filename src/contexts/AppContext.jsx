import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAccount } from 'wagmi';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const { address, isConnected } = useAccount();
  const [user, setUser] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [nfts, setNfts] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isConnected && address) {
      // Initialize user data
      const userData = {
        id: address,
        address,
        connectedAt: new Date().toISOString(),
        subscriptionTier: 'free',
        preferences: {
          notifications: true,
          emailAlerts: false,
          telegramAlerts: false,
        }
      };
      setUser(userData);
      
      // Mock subscription data
      setSubscription({
        id: 'sub_' + address.slice(-8),
        userId: address,
        tier: 'free',
        startDate: new Date().toISOString(),
        status: 'active',
        nextBillingDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      });
    } else {
      setUser(null);
      setSubscription(null);
      setNfts([]);
      setAlerts([]);
    }
  }, [address, isConnected]);

  const value = {
    user,
    subscription,
    nfts,
    setNfts,
    alerts,
    setAlerts,
    loading,
    setLoading,
    isConnected,
    address,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};