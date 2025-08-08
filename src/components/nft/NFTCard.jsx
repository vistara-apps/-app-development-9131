import React from 'react';
import { Shield, ShieldX, ExternalLink, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export const NFTCard = ({ nft, variant = 'grid' }) => {
  const isVerified = nft.verificationStatus === 'verified';
  
  if (variant === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card flex items-center space-x-4 hover:bg-surface/80 transition-colors"
      >
        <img
          src={nft.image}
          alt={nft.name}
          className="w-16 h-16 rounded-lg object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <h3 className="font-medium">{nft.name}</h3>
            {isVerified ? (
              <Shield className="w-4 h-4 text-accent" />
            ) : (
              <ShieldX className="w-4 h-4 text-red-400" />
            )}
          </div>
          <p className="text-text-secondary text-sm">{nft.collection}</p>
        </div>
        <div className="text-right">
          <p className="font-medium">{nft.floorPrice}</p>
          <p className="text-text-secondary text-sm">Floor</p>
        </div>
        <button className="p-2 hover:bg-bg rounded-lg transition-colors">
          <ExternalLink className="w-4 h-4" />
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      className="card group hover:shadow-glow transition-all duration-300"
    >
      <div className="relative">
        <img
          src={nft.image}
          alt={nft.name}
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
        <div className="absolute top-2 right-2">
          {isVerified ? (
            <div className="bg-accent/90 backdrop-blur-sm text-white px-2 py-1 rounded-md flex items-center space-x-1">
              <Shield className="w-3 h-3" />
              <span className="text-xs font-medium">Verified</span>
            </div>
          ) : (
            <div className="bg-red-500/90 backdrop-blur-sm text-white px-2 py-1 rounded-md flex items-center space-x-1">
              <ShieldX className="w-3 h-3" />
              <span className="text-xs font-medium">Unverified</span>
            </div>
          )}
        </div>
        {isVerified && (
          <div className="absolute top-2 left-2">
            <div className="bg-primary/90 backdrop-blur-sm text-white px-2 py-1 rounded-md flex items-center space-x-1">
              <Star className="w-3 h-3" />
              <span className="text-xs font-medium">{nft.provenanceScore}</span>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="font-semibold group-hover:text-primary transition-colors">
            {nft.name}
          </h3>
          <p className="text-text-secondary text-sm">{nft.collection}</p>
        </div>

        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-text-secondary">Floor Price</p>
            <p className="font-medium">{nft.floorPrice}</p>
          </div>
          <button className="btn-secondary py-2 px-4 text-sm">
            View Details
          </button>
        </div>

        {nft.metadata?.attributes && (
          <div className="space-y-2">
            <p className="text-sm font-medium">Traits</p>
            <div className="flex flex-wrap gap-1">
              {nft.metadata.attributes.slice(0, 2).map((attr, index) => (
                <span
                  key={index}
                  className="bg-bg text-text-secondary px-2 py-1 rounded text-xs"
                >
                  {attr.trait_type}: {attr.value}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};