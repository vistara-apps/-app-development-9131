import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

export const AppShell = ({ children, variant = 'default' }) => {
  const shellClasses = variant === 'glass' 
    ? 'min-h-screen glass' 
    : 'min-h-screen bg-bg';

  return (
    <div className={shellClasses}>
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
};