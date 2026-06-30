import React, { forwardRef } from 'react';
import clsx from 'clsx';

export const Input = forwardRef(({
  label,
  type = 'text',
  error,
  icon: Icon,
  className = '',
  id,
  ...props
}, ref) => {
  const inputId = id || `input_${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={clsx('w-full mb-4', className)}>
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold uppercase tracking-wider text-gaming-gray mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gaming-gray">
            <Icon size={18} />
          </div>
        )}
        <input
          ref={ref}
          type={type}
          id={inputId}
          className={clsx(
            'w-full bg-gaming-black/80 border text-white rounded-md text-sm transition-all duration-300 py-2.5 pr-4 focus:outline-none',
            Icon ? 'pl-10' : 'pl-4',
            error 
              ? 'border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500/30' 
              : 'border-white/10 focus:border-gaming-neonPurple focus:shadow-neon-purple',
            'placeholder-gaming-gray/40'
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-xs text-red-500 font-medium">
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
