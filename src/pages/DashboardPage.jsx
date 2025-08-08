import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Filter, Grid, List, Search, Bell, TrendingUp } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useNFTData } from '../hooks/useNFTData';
import { NFTCard } from '../components/nft/NFTCard';
import { AlertToast } from '../components/alerts/AlertToast';

export const DashboardPage = () => {
  const { user, isConnected, nfts, alerts, setAlerts } = useApp();
  const { fetchNFTs, filters, updateFilters, loading } = useNFTData();
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    if (isConnected) {
      fetchNFTs();
    }
  }, [isConnected, fetchNFTs]);

  useEffect(() => {
    // Simulate receiving an alert
    const timer = setTimeout(() => {
      if (isConnected && nfts.length > 0) {
        setShowAlert(true);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [isConnected, nfts]);

  const filteredNFTs = nfts.filter(nft =>
    nft.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    nft.collection.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const verifiedCount = nfts.filter(nft => nft.verificationStatus === 'verified').length;
  const totalValue = nfts.reduce((sum, nft) => {
    const price = parseFloat(nft.floorPrice.replace(/[^\d.]/g, ''));
    return sum + (isNaN(price) ? 0 : price);
  }, 0);

  const mockAlert = {
    type: 'verification',
    title: 'New Verification',
    message: 'Basepunk #1 has been verified! Provenance score: 95/100',
    timestamp: new Date().toISOString(),
  };

  if (!isConnected) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center">
          <Shield className="w-16 h-16 text-text-secondary mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Connect Your Wallet</h1>
          <p className="text-text-secondary">
            Connect your MetaMask wallet to discover and verify your NFTs on Base chain.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold">NFT Dashboard</h1>
          <p className="text-text-secondary">
            Welcome back, {user?.address?.slice(0, 6)}...{user?.address?.slice(-4)}
          </p>
        </div>
        <button
          onClick={fetchNFTs}
          className="btn-primary flex items-center space-x-2"
          disabled={loading}
        >
          <Shield className="w-4 h-4" />
          <span>{loading ? 'Syncing...' : 'Sync NFTs'}</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Total NFTs</p>
              <p className="text-2xl font-bold">{nfts.length}</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Verified</p>
              <p className="text-2xl font-bold">{verifiedCount}</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Total Value</p>
              <p className="text-2xl font-bold">{totalValue.toFixed(2)} ETH</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
              <Bell className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Alerts</p>
              <p className="text-2xl font-bold">{alerts.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-text-secondary" />
              <input
                type="text"
                placeholder="Search NFTs or collections..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-bg border border-border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
          
          <select
            value={filters.verificationStatus}
            onChange={(e) => updateFilters({ verificationStatus: e.target.value })}
            className="bg-bg border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="all">All Status</option>
            <option value="verified">Verified Only</option>
            <option value="unverified">Unverified Only</option>
          </select>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-primary text-white' : 'bg-bg text-text-secondary hover:text-text'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-primary text-white' : 'bg-bg text-text-secondary hover:text-text'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* NFT Grid/List */}
      {loading ? (
        <div className="text-center py-20">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-text-secondary">Discovering your NFTs...</p>
        </div>
      ) : filteredNFTs.length === 0 ? (
        <div className="text-center py-20">
          <Shield className="w-16 h-16 text-text-secondary mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No NFTs Found</h3>
          <p className="text-text-secondary">
            {searchQuery ? 'No NFTs match your search criteria.' : 'No NFTs found in your wallet on Base chain.'}
          </p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-4'
          }
        >
          {filteredNFTs.map((nft, index) => (
            <NFTCard
              key={`${nft.contractAddress}-${nft.tokenId}`}
              nft={nft}
              variant={viewMode}
            />
          ))}
        </motion.div>
      )}

      {/* Alert Toast */}
      {showAlert && (
        <div className="fixed bottom-4 right-4 z-50">
          <AlertToast
            alert={mockAlert}
            onDismiss={() => setShowAlert(false)}
            variant="inline"
          />
        </div>
      )}
    </div>
  );
};