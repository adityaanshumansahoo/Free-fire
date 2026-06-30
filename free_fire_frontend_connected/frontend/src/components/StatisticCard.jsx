import React from 'react';
import clsx from 'clsx';

export const StatisticCard = ({
  title,
  value,
  icon: Icon,
  change,
  color = 'purple',
  showChart = false
}) => {
  const glowStyles = {
    purple: 'border-gaming-neonPurple/20 hover:border-gaming-neonPurple/40 shadow-neon-purple/5 text-gaming-neonPurple',
    cyan: 'border-gaming-neonCyan/20 hover:border-gaming-neonCyan/40 shadow-neon-cyan/5 text-gaming-neonCyan',
    gold: 'border-gaming-gold/20 hover:border-gaming-gold/40 shadow-neon-gold/5 text-gaming-gold',
    red: 'border-red-500/20 hover:border-red-500/40 shadow-red-500/5 text-red-500'
  };

  const trendColors = {
    up: 'text-emerald-400',
    down: 'text-rose-500'
  };

  const isPositive = !change || !change.toString().startsWith('-');

  return (
    <div className={clsx(
      'relative overflow-hidden rounded-lg border bg-gaming-card p-5 transition-all duration-300 flex flex-col justify-between min-h-[130px] glass-card',
      glowStyles[color]
    )}>
      {/* Icon Overlay background */}
      {Icon && (
        <div className="absolute top-4 right-4 opacity-10">
          <Icon size={48} />
        </div>
      )}

      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-gaming-gray">
          {title}
        </span>
        <h3 className="text-2xl font-black text-white mt-1 tracking-wide">
          {value}
        </h3>
      </div>

      <div className="flex items-center justify-between mt-3">
        {change && (
          <span className={clsx('text-xs font-bold', isPositive ? trendColors.up : trendColors.down)}>
            {isPositive ? '+' : ''}{change} <span className="text-[10px] text-gaming-gray font-normal lowercase">vs last week</span>
          </span>
        )}
        
        {showChart && (
          <div className="flex items-end gap-1 h-6">
            <div className="w-1 bg-white/5 rounded-t h-2"></div>
            <div className="w-1 bg-white/10 rounded-t h-3"></div>
            <div className="w-1 bg-white/20 rounded-t h-1"></div>
            <div className="w-1 bg-white/30 rounded-t h-4"></div>
            <div className="w-1 bg-gaming-neonPurple/60 rounded-t h-2"></div>
            <div className="w-1 bg-gaming-neonPurple rounded-t h-5 shadow-neon-purple"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatisticCard;
