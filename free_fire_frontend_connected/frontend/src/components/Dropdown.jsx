import React, { forwardRef } from 'react';
import clsx from 'clsx';

export const Dropdown = forwardRef(({
  label,
  options = [],
  error,
  className = '',
  id,
  ...props
}, ref) => {
  const selectId = id || `select_${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={clsx('w-full mb-4', className)}>
      {label && (
        <label htmlFor={selectId} className="block text-xs font-semibold uppercase tracking-wider text-gaming-gray mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          className={clsx(
            'w-full bg-gaming-black/80 border text-white rounded-md text-sm transition-all duration-300 py-2.5 px-4 pr-10 focus:outline-none appearance-none cursor-pointer',
            error 
              ? 'border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500/30' 
              : 'border-white/10 focus:border-gaming-neonPurple focus:shadow-neon-purple'
          )}
          {...props}
        >
          {options.map((opt) => {
            const val = typeof opt === 'object' ? opt.value : opt;
            const lbl = typeof opt === 'object' ? opt.label : opt;
            return (
              <option key={val} value={val} className="bg-gaming-dark text-white py-2">
                {lbl}
              </option>
            );
          })}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gaming-gray">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <p className="mt-1 text-xs text-red-500 font-medium">
          {error}
        </p>
      )}
    </div>
  );
});

Dropdown.displayName = 'Dropdown';
export default Dropdown;
