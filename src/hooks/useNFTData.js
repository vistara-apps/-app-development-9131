import { useState, useCallback } from 'react';
import { useApp } from '../contexts/AppContext';

// Mock NFT data for demonstration
const mockNFTs = [
  {
    tokenId: '1',
    contractAddress: '0x1234567890123456789012345678901234567890',
    collection: 'Basepunks',
    name: 'Basepunk #1',
    image: 'https://via.placeholder.com/300x300/8b5cf6/ffffff?text=NFT+1',
    verificationStatus: 'verified',
    lastVerified: new Date().toISOString(),
    provenanceScore: 95,
    floorPrice: '0.1 ETH',
    metadata: {
      attributes: [
        { trait_type: 'Background', value: 'Blue' },
        { trait_type: 'Eyes', value: 'Laser' },
      ]
    }
  },
  {
    tokenId: '2',
    contractAddress: '0x1234567890123456789012345678901234567891',
    collection: 'Base Builders',
    name: 'Builder #42',
    image: 'https://via.placeholder.com/300x300/06b6d4/ffffff?text=NFT+2',
    verificationStatus: 'verified',
    lastVerified: new Date().toISOString(),
    provenanceScore: 88,
    floorPrice: '0.05 ETH',
    metadata: {
      attributes: [
        { trait_type: 'Tool', value: 'Hammer' },
        { trait_type: 'Skill', value: 'Master' },
      ]
    }
  },
  {
    tokenId: '3',
    contractAddress: '0x1234567890123456789012345678901234567892',
    collection: 'Unverified Collection',
    name: 'Unknown #123',
    image: 'https://via.placeholder.com/300x300/ef4444/ffffff?text=NFT+3',
    verificationStatus: 'unverified',
    lastVerified: null,
    provenanceScore: 45,
    floorPrice: '0.001 ETH',
    metadata: {
      attributes: [
        { trait_type: 'Rarity', value: 'Common' },
      ]
    }
  },
];

export const useNFTData = () => {
  const { address, setNfts, loading, setLoading } = useApp();
  const [filters, setFilters] = useState({
    verificationStatus: 'all',
    collection: '',
    priceRange: { min: 0, max: Infinity },
  });

  const fetchNFTs = useCallback(async () => {
    if (!address) return;
    
    setLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, this would call Reservoir API or Base RPC
      const filteredNFTs = mockNFTs.filter(nft => {
        if (filters.verificationStatus !== 'all' && nft.verificationStatus !== filters.verificationStatus) {
          return false;
        }
        if (filters.collection && !nft.collection.toLowerCase().includes(filters.collection.toLowerCase())) {
          return false;
        }
        return true;
      });
      
      setNfts(filteredNFTs);
    } catch (error) {
      console.error('Error fetching NFTs:', error);
    } finally {
      setLoading(false);
    }
  }, [address, filters, setNfts, setLoading]);

  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  return {
    fetchNFTs,
    filters,
    updateFilters,
    loading,
  };
};