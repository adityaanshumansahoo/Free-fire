import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export const Breadcrumb = ({ items = [] }) => {
  return (
    <nav className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-gaming-gray mb-5">
      <Link
        to="/"
        className="flex items-center gap-1 hover:text-gaming-neonPurple transition-colors duration-200"
      >
        <Home size={14} />
      </Link>
      
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            <ChevronRight size={12} className="text-gaming-gray/40" />
            {isLast ? (
              <span className="text-white text-glow-purple">{item.label}</span>
            ) : (
              <Link
                to={item.path}
                className="hover:text-gaming-neonPurple transition-colors duration-200"
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
