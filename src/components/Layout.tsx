import React from 'react';
import './Layout.css'; // We will create this next for specifics

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="app-layout">
      {/* Background Ambient Effects */}
      <div className="ambient-glow glow-1"></div>
      <div className="ambient-glow glow-2"></div>
      
      {/* Content Container */}
      <main className="content-container">
        {children}
      </main>
      
      {/* Optional: Noise texture overlay for texture */}
      <div className="noise-overlay"></div>
    </div>
  );
};
