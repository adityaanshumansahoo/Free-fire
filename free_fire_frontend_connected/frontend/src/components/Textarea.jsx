import React, { forwardRef } from 'react';
import clsx from 'clsx';

export const Textarea = forwardRef(({
  label,
  error,
  rows = 4,
  className = '',
  id,
  ...props
}, ref) => {
  const textareaId = id || `textarea_${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={clsx('w-full mb-4', className)}>
      {label && (
        <label htmlFor={textareaId} className="block text-xs font-semibold uppercase tracking-wider text-gaming-gray mb-1.5">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        className={clsx(
          'w-full bg-gaming-black/80 border text-white rounded-md text-sm transition-all duration-300 p-3.5 focus:outline-none resize-none',
          error 
            ? 'border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500/30' 
            : 'border-white/10 focus:border-gaming-neonPurple focus:shadow-neon-purple',
          'placeholder-gaming-gray/40'
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-xs text-red-500 font-medium">
          {error}
        </p>
      )}
    </div>
  );
});

Textarea.displayName = 'Textarea';
export default Textarea;
