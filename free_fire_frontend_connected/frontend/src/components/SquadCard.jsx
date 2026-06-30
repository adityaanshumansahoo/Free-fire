import React from 'react';
import { Shield, Eye, Edit2, Trash2, Calendar, Target } from 'lucide-react';
import Button from './Button';

export const SquadCard = ({ squad, onView, onEdit, onDelete }) => {
  if (!squad) return null;

  const {
    id,
    name,
    gameMode,
    createdDate,
    status,
    players = []
  } = squad;

  return (
    <div className="border border-white/5 rounded-lg bg-gaming-card p-5 hover:border-gaming-neonPurple/30 transition-all duration-300 flex flex-col justify-between h-full glass-card">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gaming-black border border-white/5 flex items-center justify-center text-gaming-neonPurple shadow-inner">
              <Shield size={16} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wide">
                {name}
              </h4>
              <span className="text-[9px] bg-gaming-black/60 border border-white/5 px-2 py-0.5 rounded text-gaming-neonCyan uppercase font-bold tracking-wider mt-1 inline-block">
                {gameMode}
              </span>
            </div>
          </div>
          
          <span className="text-[10px] text-gaming-gray flex items-center gap-1">
            <Calendar size={12} />
            {createdDate}
          </span>
        </div>

        {/* Players Roster Preview */}
        <div className="mt-4 border-t border-white/5 pt-3">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-gaming-gray mb-2">
            Players Roster ({players.length})
          </span>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {players.map((p, idx) => (
              <div key={idx} className="bg-gaming-black/40 border border-white/5 px-2.5 py-1.5 rounded flex flex-col justify-between">
                <span className="font-semibold text-white truncate">{p.name || `Player ${idx+1}`}</span>
                <span className="text-[9px] text-gaming-gray font-mono mt-0.5">UID: {p.uid || 'N/A'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer buttons */}
      <div className="mt-5 border-t border-white/5 pt-3 flex gap-2 justify-end">
        {onView && (
          <button
            onClick={() => onView(squad)}
            className="p-2 bg-white/5 hover:bg-gaming-neonCyan/10 border border-white/10 hover:border-gaming-neonCyan/30 rounded text-gaming-gray hover:text-gaming-neonCyan transition-all duration-200"
            title="View Details"
          >
            <Eye size={14} />
          </button>
        )}
        {onEdit && (
          <button
            onClick={() => onEdit(squad)}
            className="p-2 bg-white/5 hover:bg-gaming-neonPurple/10 border border-white/10 hover:border-gaming-neonPurple/30 rounded text-gaming-gray hover:text-gaming-neonPurple transition-all duration-200"
            title="Edit Squad"
          >
            <Edit2 size={14} />
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(id)}
            className="p-2 bg-white/5 hover:bg-red-500/10 border border-white/10 hover:border-red-500/30 rounded text-gaming-gray hover:text-red-400 transition-all duration-200"
            title="Delete Squad"
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>
    </div>
  );
};

export default SquadCard;
