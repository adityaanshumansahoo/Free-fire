import React from 'react';
import { User, ShieldAlert, Award, Star } from 'lucide-react';

export const ProfileCard = ({ user }) => {
  if (!user) return null;

  return (
    <div className="relative overflow-hidden rounded-lg border border-white/5 bg-gaming-card p-6 flex flex-col items-center gap-4">
      {/* Background neon blur */}
      <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-gaming-purple/20 blur-xl"></div>
      
      {/* Avatar */}
      <div className="relative">
        <img
          src={user.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user.name}`}
          alt={user.name}
          className="h-20 w-20 rounded-full border-2 border-gaming-neonPurple/50 bg-gaming-black p-1 shadow-neon-purple/20"
        />
        {user.role === 'admin' && (
          <span className="absolute bottom-0 right-0 bg-gaming-gold text-black rounded-full p-1 text-[10px] font-black uppercase tracking-wider flex items-center justify-center">
            <Star size={10} fill="currentColor" />
          </span>
        )}
      </div>

      {/* Roster detail */}
      <div className="text-center">
        <h4 className="text-base font-bold text-white tracking-wide uppercase">
          {user.name}
        </h4>
        <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gaming-gray font-mono mt-1 inline-block">
          UID: {user.uid}
        </span>
      </div>

      <div className="w-full grid grid-cols-3 gap-3 border-t border-white/5 pt-4 mt-1 text-center text-xs">
        <div>
          <span className="block text-gaming-gray text-[10px] uppercase font-semibold">Matches</span>
          <span className="text-white font-bold text-sm tracking-wider">34</span>
        </div>
        <div>
          <span className="block text-gaming-gray text-[10px] uppercase font-semibold">Wins</span>
          <span className="text-gaming-neonCyan font-bold text-sm tracking-wider">12</span>
        </div>
        <div>
          <span className="block text-gaming-gray text-[10px] uppercase font-semibold">K/D</span>
          <span className="text-gaming-gold font-bold text-sm tracking-wider">3.85</span>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
