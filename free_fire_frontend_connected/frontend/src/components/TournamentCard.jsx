import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Trophy, DollarSign } from 'lucide-react';
import Badge from './Badge';
import Button from './Button';

export const TournamentCard = ({ tournament }) => {
  if (!tournament) return null;

  const {
    id,
    title,
    banner,
    mode,
    entryFee,
    date,
    time,
    prizePool,
    status
  } = tournament;

  return (
    <div className="group relative overflow-hidden rounded-lg border border-white/5 bg-gaming-card hover:border-gaming-neonPurple/35 shadow-lg hover:shadow-neon-purple/5 transition-all duration-300 flex flex-col h-full glass-card">
      {/* Banner */}
      <div className="relative h-40 w-full overflow-hidden bg-gaming-black/50">
        <img
          src={banner || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80'}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gaming-card to-transparent"></div>
        <div className="absolute top-3 right-3">
          <Badge status={status}>{status}</Badge>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="text-[10px] uppercase font-bold tracking-widest bg-gaming-black/70 border border-white/10 px-2.5 py-1 rounded text-gaming-neonCyan">
            {mode}
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h4 className="text-base font-bold text-white tracking-wide uppercase group-hover:text-gaming-neonPurple transition-colors duration-200 line-clamp-1">
            {title}
          </h4>
          
          <div className="grid grid-cols-2 gap-3 mt-4 text-xs text-gaming-gray">
            <div className="flex items-center gap-1.5">
              <Calendar size={14} className="text-gaming-neonPurple" />
              <span>{date} @ {time}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Trophy size={14} className="text-gaming-gold" />
              <span>Pool: ₹{prizePool}</span>
            </div>
            <div className="flex items-center gap-1.5 col-span-2">
              <DollarSign size={14} className="text-gaming-neonCyan" />
              <span>Entry Fee: {entryFee === 0 ? <strong className="text-emerald-400">FREE</strong> : `₹${entryFee}`}</span>
            </div>
          </div>
        </div>

        <div className="mt-5 border-t border-white/5 pt-4 flex gap-2">
          <Link to={`/tournaments/${id}`} className="flex-1">
            <Button variant="secondary" size="sm" className="w-full text-center py-2 text-xs">
              Details
            </Button>
          </Link>
          {status === 'upcoming' && (
            <Link to={`/tournaments/${id}`} className="flex-1">
              <Button variant="primary" size="sm" className="w-full text-center py-2 text-xs">
                Register
              </Button>
            </Link>
          )}
          {status === 'live' && (
            <button disabled className="flex-1 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-md text-xs font-bold uppercase tracking-wider py-2 cursor-not-allowed select-none">
              Match Live
            </button>
          )}
          {status === 'completed' && (
            <Link to={`/tournaments/${id}`} className="flex-1">
              <Button variant="gold" size="sm" className="w-full text-center py-2 text-xs text-black">
                Winners
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default TournamentCard;
