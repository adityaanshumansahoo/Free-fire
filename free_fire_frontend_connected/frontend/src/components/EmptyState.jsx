import React from 'react';
import { Gamepad2 } from 'lucide-react';
import Button from './Button';

export const EmptyState = ({
  icon: Icon = Gamepad2,
  title = 'No Data Found',
  description = 'There are no active records in this list.',
  actionText,
  onActionClick
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 border border-white/5 rounded-lg bg-gaming-card/45 min-y-[240px]">
      <div className="h-16 w-16 rounded-full bg-gaming-darker flex items-center justify-center border border-white/10 text-gaming-neonPurple shadow-neon-purple/20 mb-4 animate-pulse">
        <Icon size={28} />
      </div>
      <h3 className="text-base font-bold uppercase tracking-wider text-white mb-1.5">
        {title}
      </h3>
      <p className="text-xs text-gaming-gray max-w-sm mb-5 leading-relaxed">
        {description}
      </p>
      {actionText && onActionClick && (
        <Button onClick={onActionClick} variant="primary" size="sm">
          {actionText}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
