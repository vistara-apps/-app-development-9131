import React from 'react';
import { Shield, Twitter, Github, MessageCircle } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-surface/30">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-gradient">
                BaseNFT Scout
              </span>
            </div>
            <p className="text-text-secondary text-sm">
              Connect MetaMask, verify NFTs on Base, and get instant alerts—no noise, just verified value.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li><a href="#" className="hover:text-text transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-text transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-text transition-colors">API</a></li>
              <li><a href="#" className="hover:text-text transition-colors">Documentation</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li><a href="#" className="hover:text-text transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-text transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-text transition-colors">Status</a></li>
              <li><a href="#" className="hover:text-text transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Community</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-text-secondary hover:text-text transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-text-secondary hover:text-text transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-text-secondary hover:text-text transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-text-secondary text-sm">
              © 2024 BaseNFT Scout. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-text-secondary">
              <a href="#" className="hover:text-text transition-colors">Privacy</a>
              <a href="#" className="hover:text-text transition-colors">Terms</a>
              <a href="#" className="hover:text-text transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};