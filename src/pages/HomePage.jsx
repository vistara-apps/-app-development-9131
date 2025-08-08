import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Zap, Bell, TrendingUp, Users, Database } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export const HomePage = () => {
  const { isConnected } = useApp();

  const features = [
    {
      icon: Shield,
      title: 'Verified NFT Discovery',
      description: 'Instantly discover and verify your NFTs on Base chain with real-time verification status.',
    },
    {
      icon: Bell,
      title: 'Smart Alerts',
      description: 'Get notified about price changes, new verifications, and market movements for your collections.',
    },
    {
      icon: TrendingUp,
      title: 'Market Intelligence',
      description: 'Track floor prices, volume trends, and provenance scores for informed decision making.',
    },
    {
      icon: Database,
      title: 'Base Chain Focus',
      description: 'Specialized data sourcing and verification specifically optimized for Base ecosystem NFTs.',
    },
  ];

  const stats = [
    { label: 'NFTs Verified', value: '100K+' },
    { label: 'Active Users', value: '2.5K+' },
    { label: 'Collections Tracked', value: '500+' },
    { label: 'Alerts Sent', value: '50K+' },
  ];

  return (
    <div className="space-y-20 py-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-medium">Now supporting Base chain</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold">
            <span className="text-gradient">Discover Verified NFTs</span>
            <br />
            on Base Chain
          </h1>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Connect MetaMask, verify NFTs on Base, and get instant alerts—no noise, just verified value.
            Track your collection's authenticity and market movements in real-time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {isConnected ? (
              <Link to="/dashboard" className="btn-primary">
                View Dashboard
              </Link>
            ) : (
              <div className="btn-primary inline-flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span>Connect Wallet to Start</span>
              </div>
            )}
            <button className="btn-secondary">
              View Demo
            </button>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-text-secondary text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything you need to <span className="text-gradient">scout NFTs</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Comprehensive tools for NFT discovery, verification, and monitoring on Base chain.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="card group hover:bg-surface/80 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0 group-hover:shadow-glow transition-all duration-300">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="card bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20 text-center"
        >
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to start <span className="text-gradient">scouting</span>?
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Join thousands of collectors and traders who trust BaseNFT Scout for verified NFT discovery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isConnected ? (
                <Link to="/dashboard" className="btn-primary">
                  Launch Dashboard
                </Link>
              ) : (
                <div className="btn-primary inline-flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>Connect Wallet</span>
                </div>
              )}
              <Link to="/subscription" className="btn-secondary">
                View Pricing
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};