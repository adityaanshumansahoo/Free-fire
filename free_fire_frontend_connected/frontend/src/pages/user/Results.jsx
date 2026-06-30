import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import EmptyState from '../../components/EmptyState';
import { Trophy, Award, Skull, DollarSign, Calendar } from 'lucide-react';
import clsx from 'clsx';
import { formatDistanceToNow } from 'date-fns';

export const Results = () => {
  const { user } = useAuth();
  const { results } = useData();

  // Filter user results
  const userResults = results.filter((r) => r.userId === user?.id);

  const getRankBadgeClass = (pos) => {
    if (pos === 1) return 'bg-gaming-gold/10 text-gaming-gold border-gaming-gold/20 shadow-[0_0_10px_rgba(234,179,8,0.2)]';
    if (pos === 2) return 'bg-zinc-300/10 text-zinc-300 border-zinc-300/20';
    if (pos === 3) return 'bg-amber-700/10 text-amber-600 border-amber-700/20';
    return 'bg-white/5 text-gaming-gray border-white/10';
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-lg font-black uppercase text-white tracking-wide">
          My Match Outcomes & Results
        </h2>
        <p className="text-xs text-gaming-gray uppercase tracking-wider">
          Review placement standings, kill metrics, and tournament prize disbursals
        </p>
      </div>

      {userResults.length === 0 ? (
        <EmptyState
          icon={Award}
          title="No Results Logged"
          description="You haven't completed any tournament matches that have results posted yet. Play a match to log results!"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userResults.map((res) => {
            const timeDistance = res.publishedAt ? formatDistanceToNow(new Date(res.publishedAt), { addSuffix: true }) : '';

            return (
              <div
                key={res.id}
                className="border border-white/5 bg-gaming-card rounded-lg p-5 flex flex-col justify-between glass-card transition-all duration-300 hover:border-white/10"
              >
                {/* Header */}
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="text-xs uppercase font-extrabold text-white tracking-wide line-clamp-1">
                      {res.tournamentTitle}
                    </h4>
                    <span className="text-[10px] text-gaming-gray uppercase font-semibold mt-1 inline-block">
                      Squad: <strong className="text-gaming-neonPurple font-bold uppercase">{res.squadName}</strong>
                    </span>
                  </div>
                  
                  <span className={clsx(
                    'inline-flex items-center justify-center font-black rounded-md text-sm h-8 w-8 shrink-0 border',
                    getRankBadgeClass(res.position)
                  )}>
                    #{res.position}
                  </span>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-3 border-t border-b border-white/5 py-3.5 my-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded bg-gaming-black flex items-center justify-center text-red-500 border border-white/5">
                      <Skull size={14} />
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase font-bold text-gaming-gray">Squad Kills</span>
                      <span className="text-white font-bold">{res.kills} Kills</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded bg-gaming-black flex items-center justify-center text-gaming-gold border border-white/5">
                      <DollarSign size={14} />
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase font-bold text-gaming-gray">Earnings</span>
                      <span className="text-gaming-neonCyan font-extrabold">₹{res.winningAmount}</span>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center text-[10px] text-gaming-gray">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    Published {timeDistance}
                  </span>
                  
                  <span className="uppercase font-extrabold tracking-widest text-[9px] text-gaming-neonCyan">
                    Payout Complete
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Results;
