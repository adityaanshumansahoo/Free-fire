import React from 'react';
import clsx from 'clsx';

export const Table = ({
  headers = [],
  children,
  className = '',
  containerClassName = ''
}) => {
  return (
    <div className={clsx('w-full overflow-x-auto rounded-lg border border-white/5 glass-card', containerClassName)}>
      <table className={clsx('w-full border-collapse text-left text-sm text-gaming-lightGray', className)}>
        <thead className="bg-gaming-darker/60 text-xs font-semibold uppercase tracking-wider text-gaming-gray border-b border-white/5">
          <tr>
            {headers.map((header, idx) => (
              <th key={idx} className="px-6 py-4 font-semibold text-left">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {children}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
