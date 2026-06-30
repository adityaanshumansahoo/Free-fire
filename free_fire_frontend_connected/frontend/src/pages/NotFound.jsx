import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import Button from '../components/Button';

export const NotFound = () => {
  return (
    <div className="min-h-screen bg-gaming-black flex flex-col items-center justify-center p-6 text-center">
      {/* Glow Blur backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-red-500/10 blur-3xl -z-10"></div>

      <div className="h-20 w-20 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.2)] mb-6 animate-pulse">
        <ShieldAlert size={40} />
      </div>

      <h1 className="text-5xl font-black tracking-widest text-white uppercase mb-2">
        404
      </h1>
      <h2 className="text-base font-bold uppercase tracking-wider text-gaming-gray mb-4">
        Zone Out of Bounds
      </h2>
      <p className="text-xs text-gaming-gray max-w-sm mb-8 leading-relaxed">
        The matchmaking lobby you are attempting to join does not exist or has already been collapsed. Retreat to the safe zone!
      </p>

      <Link to="/">
        <Button variant="outline" className="gap-2">
          <ArrowLeft size={16} />
          Back to Safe Zone
        </Button>
      </Link>
    </div>
  );
};

export default NotFound;
