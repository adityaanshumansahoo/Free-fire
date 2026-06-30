import React from 'react';
import clsx from 'clsx';

export const Badge = ({
  status = 'default',
  className = '',
  children
}) => {
  const normalizedStatus = String(status).toLowerCase();

  const styles = {
    // Registrations & Payments
    pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_8px_rgba(245,158,11,0.15)]',
    approved: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_8px_rgba(16,185,129,0.15)]',
    rejected: 'bg-red-500/10 text-red-400 border-red-500/20 shadow-[0_0_8px_rgba(239,68,68,0.15)]',
    
    // Tournament states
    upcoming: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20 shadow-[0_0_8px_rgba(6,182,212,0.15)]',
    live: 'bg-rose-500/15 text-rose-400 border-rose-500/30 animate-pulse shadow-[0_0_10px_rgba(244,63,94,0.3)]',
    completed: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
    
    // Default fallback
    default: 'bg-white/5 text-gaming-gray border-white/10'
  };

  const selectedStyle = styles[normalizedStatus] || styles.default;

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-300',
        selectedStyle,
        className
      )}
    >
      {normalizedStatus === 'live' && (
        <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-ping inline-block"></span>
      )}
      {children || status}
    </span>
  );
};

export default Badge;
