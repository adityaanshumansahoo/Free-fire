import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  ...props
}) => {
  const baseStyle = 'inline-flex items-center justify-center font-bold tracking-wider uppercase rounded-md transition-all duration-300 focus:outline-none';

  const variants = {
    primary: 'bg-gradient-to-r from-gaming-purple to-gaming-neonPurple text-white shadow-neon-purple hover:brightness-110 active:brightness-95 border border-gaming-neonPurple/20',
    cyan: 'bg-gradient-to-r from-gaming-neonCyan/80 to-gaming-purple text-white shadow-neon-cyan hover:brightness-110 active:brightness-95 border border-gaming-neonCyan/30',
    secondary: 'bg-gaming-card hover:bg-gaming-darker text-white border border-white/10 hover:border-gaming-neonPurple/50',
    outline: 'bg-transparent border border-gaming-neonPurple text-gaming-neonPurple hover:bg-gaming-neonPurple/10 hover:shadow-neon-purple',
    danger: 'bg-red-600 hover:bg-red-700 text-white shadow-lg active:brightness-95 border border-red-500/20',
    gold: 'bg-gradient-to-r from-gaming-gold to-gaming-neonGold text-black shadow-neon-gold hover:brightness-110 active:brightness-95',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3 text-base',
  };

  return (
    <motion.button
      whileHover={disabled || loading ? {} : { scale: 1.02 }}
      whileTap={disabled || loading ? {} : { scale: 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={clsx(
        baseStyle,
        variants[variant],
        sizes[size],
        (disabled || loading) && 'opacity-50 cursor-not-allowed select-none shadow-none',
        className
      )}
      {...props}
    >
      {loading ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          Loading...
        </>
      ) : (
        children
      )}
    </motion.button>
  );
};
export default Button;
