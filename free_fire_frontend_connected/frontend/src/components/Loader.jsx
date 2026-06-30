import React from 'react';

export const Loader = ({ fullScreen = false, size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-6 w-6 border-2',
    md: 'h-10 w-10 border-3',
    lg: 'h-16 w-16 border-4',
  };

  const loaderContent = (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="relative">
        <div className={`rounded-full border-t-gaming-neonPurple border-r-transparent border-b-gaming-neonCyan border-l-transparent animate-spin ${sizeClasses[size] || sizeClasses.md}`}></div>
        <div className="absolute inset-0 rounded-full border border-white/5 animate-pulse"></div>
      </div>
      <span className="text-xs uppercase font-semibold tracking-widest text-gaming-neonPurple animate-pulse">
        Lobby Syncing...
      </span>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 bg-gaming-black flex items-center justify-center">
        {loaderContent}
      </div>
    );
  }

  return (
    <div className="w-full py-8 flex items-center justify-center">
      {loaderContent}
    </div>
  );
};

export default Loader;
