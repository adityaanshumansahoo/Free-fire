import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';

export const Pagination = ({
  currentPage = 1,
  totalItems = 0,
  itemsPerPage = 10,
  onPageChange
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) return null;

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  const renderPages = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => onPageChange(i)}
          className={clsx(
            'h-8 w-8 text-xs font-bold rounded-md flex items-center justify-center border transition-all duration-300',
            currentPage === i
              ? 'bg-gaming-neonPurple border-gaming-neonPurple text-white shadow-neon-purple'
              : 'bg-gaming-card border-white/5 hover:border-gaming-neonPurple/50 text-gaming-gray hover:text-white'
          )}
        >
          {i}
        </button>
      );
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-between mt-5 py-3 border-t border-white/5 text-xs text-gaming-gray">
      <div>
        Showing <span className="font-semibold text-white">{Math.min((currentPage - 1) * itemsPerPage + 1, totalItems)}</span> to{' '}
        <span className="font-semibold text-white">{Math.min(currentPage * itemsPerPage, totalItems)}</span> of{' '}
        <span className="font-semibold text-white">{totalItems}</span> entries
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          className="h-8 w-8 bg-gaming-card border border-white/5 hover:border-gaming-neonPurple/50 rounded-md flex items-center justify-center text-gaming-gray hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
        >
          <ChevronLeft size={16} />
        </button>
        {renderPages()}
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className="h-8 w-8 bg-gaming-card border border-white/5 hover:border-gaming-neonPurple/50 rounded-md flex items-center justify-center text-gaming-gray hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
