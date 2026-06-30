import React from 'react';
import { Bell, Key, CreditCard, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import clsx from 'clsx';
import { formatDistanceToNow } from 'date-fns';

export const NotificationCard = ({ notification, onMarkRead }) => {
  if (!notification) return null;

  const {
    id,
    title,
    message,
    type,
    read,
    createdAt
  } = notification;

  const icons = {
    payment_approved: <CheckCircle2 size={16} className="text-emerald-400" />,
    payment_rejected: <AlertCircle size={16} className="text-rose-400" />,
    room_released: <Key size={16} className="text-gaming-neonCyan animate-bounce" />,
    tournament_live: <Bell size={16} className="text-rose-500 animate-pulse" />,
    winner_announced: <Info size={16} className="text-gaming-gold" />,
    info: <Info size={16} className="text-gaming-neonPurple" />
  };

  const selectedIcon = icons[type] || <Info size={16} className="text-gaming-neonPurple" />;

  const timeDistance = createdAt ? formatDistanceToNow(new Date(createdAt), { addSuffix: true }) : '';

  return (
    <div
      onClick={() => !read && onMarkRead && onMarkRead(id)}
      className={clsx(
        'relative border rounded-lg p-4 transition-all duration-300 flex items-start gap-3.5 cursor-pointer',
        read
          ? 'bg-gaming-card/30 border-white/5 opacity-70'
          : 'bg-gaming-card border-gaming-neonPurple/20 hover:border-gaming-neonPurple/40 shadow-neon-purple/5'
      )}
    >
      {/* Unread Glow Dot */}
      {!read && (
        <span className="absolute top-4 right-4 h-2 w-2 rounded-full bg-gaming-neonPurple shadow-[0_0_8px_#a855f7]"></span>
      )}

      {/* Icon frame */}
      <div className={clsx(
        'h-8 w-8 rounded-full flex items-center justify-center border shrink-0',
        read ? 'bg-white/5 border-white/5' : 'bg-gaming-black border-white/10'
      )}>
        {selectedIcon}
      </div>

      {/* Text block */}
      <div className="flex-1">
        <h5 className="text-xs uppercase font-bold text-white tracking-wide">
          {title}
        </h5>
        <p className="text-xs text-gaming-gray mt-1 leading-relaxed">
          {message}
        </p>
        <span className="block text-[9px] uppercase font-bold text-gaming-gray/50 mt-2.5 tracking-wider">
          {timeDistance}
        </span>
      </div>
    </div>
  );
};

export default NotificationCard;
