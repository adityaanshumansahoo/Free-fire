import React from 'react';
import clsx from 'clsx';

export const Skeleton = ({
  variant = 'text',
  className = ''
}) => {
  const base = 'animate-pulse bg-white/5 rounded-md';

  const variants = {
    text: 'h-4 w-3/4 mb-2',
    title: 'h-6 w-1/2 mb-4',
    avatar: 'h-10 w-10 rounded-full',
    thumbnail: 'h-24 w-full mb-3',
    card: 'h-48 w-full border border-white/5 bg-gaming-card/30 p-4 flex flex-col justify-between',
    tableRow: 'h-12 w-full mb-2',
  };

  if (variant === 'card') {
    return (
      <div className={clsx(base, variants.card, className)}>
        <div>
          <div className="h-4 w-1/3 bg-white/10 rounded mb-3"></div>
          <div className="h-3 w-2/3 bg-white/10 rounded mb-2"></div>
          <div className="h-3 w-1/2 bg-white/10 rounded"></div>
        </div>
        <div className="h-8 w-24 bg-white/10 rounded self-end mt-4"></div>
      </div>
    );
  }

  if (variant === 'tableRow') {
    return (
      <div className={clsx('flex gap-4 items-center py-3 border-b border-white/5', className)}>
        <div className="h-4 flex-1 bg-white/10 rounded animate-pulse"></div>
        <div className="h-4 w-24 bg-white/10 rounded animate-pulse"></div>
        <div className="h-4 w-32 bg-white/10 rounded animate-pulse"></div>
        <div className="h-4 w-16 bg-white/10 rounded animate-pulse"></div>
      </div>
    );
  }

  return <div className={clsx(base, variants[variant], className)} />;
};

export default Skeleton;
