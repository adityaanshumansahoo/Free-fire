import React from 'react';
import { Search } from 'lucide-react';
import clsx from 'clsx';

export const SearchBar = ({
  value = '',
  onChange,
  placeholder = 'Search...',
  className = ''
}) => {
  return (
    <div className={clsx('relative w-full max-w-sm', className)}>
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gaming-gray">
        <Search size={18} />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-gaming-card border border-white/10 text-white rounded-md text-sm transition-all duration-300 pl-10 pr-4 py-2 focus:outline-none focus:border-gaming-neonPurple focus:shadow-neon-purple placeholder-gaming-gray/40"
      />
    </div>
  );
};

export default SearchBar;
