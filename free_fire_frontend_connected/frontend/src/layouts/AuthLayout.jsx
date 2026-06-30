import React from 'react';
import { useData } from '../context/DataContext';

export const AuthLayout = ({ children }) => {
  const { settings } = useData();

  return (
    <div 
      className="min-h-screen flex flex-col justify-center items-center p-4 relative overflow-hidden bg-gaming-black bg-cover bg-center"
      style={{
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(124, 58, 237, 0.25) 0%, transparent 60%), url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1600&q=80')`
      }}
    >
      {/* Background dark overlay */}
      <div className="absolute inset-0 bg-gaming-black/90 backdrop-blur-xs"></div>

      <div className="relative w-full max-w-md z-10">
        {/* Branding header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-gaming-neonPurple to-gaming-neonCyan text-glow-purple uppercase">
            {settings?.logo || '🔥 FF Arena'}
          </h1>
          <p className="text-xs text-gaming-gray uppercase tracking-widest mt-1">
            Custom Tournament Hub
          </p>
        </div>

        {/* Auth form box */}
        <div className="bg-gaming-card/90 border border-white/5 shadow-glass rounded-lg p-8 backdrop-blur-md relative overflow-hidden">
          {/* Neon accents inside card */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-gaming-neonPurple to-gaming-neonCyan"></div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
