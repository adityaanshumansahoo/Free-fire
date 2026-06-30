import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import EmptyState from '../../components/EmptyState';
import NotificationCard from '../../components/NotificationCard';
import Button from '../../components/Button';
import { Bell } from 'lucide-react';
import { toast } from 'react-toastify';

export const Notifications = () => {
  const { user } = useAuth();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useData();

  // Filter user notifications
  const userNotifications = notifications.filter(
    (n) => n.userId === user?.id || n.userId === 'all'
  );
  const unreadCount = userNotifications.filter((n) => !n.read).length;

  const handleMarkAllRead = () => {
    if (unreadCount === 0) return;
    markAllNotificationsRead(user.id);
    toast.success('All notifications marked as read. 🔔');
  };

  return (
    <div className="space-y-6 pb-12 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-black uppercase text-white tracking-wide">
            Notifications Center
          </h2>
          <p className="text-xs text-gaming-gray uppercase tracking-wider">
            Review live alerts regarding matchmaking schedules and prize details
          </p>
        </div>
        
        {unreadCount > 0 && (
          <Button
            onClick={handleMarkAllRead}
            variant="outline"
            size="sm"
          >
            Mark All as Read
          </Button>
        )}
      </div>

      {userNotifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No Alerts Found"
          description="Your inbox feed is completely empty. We will notify you here of payment verifications or room details."
        />
      ) : (
        <div className="space-y-3">
          {userNotifications.map((notif) => (
            <NotificationCard
              key={notif.id}
              notification={notif}
              onMarkRead={(id) => markNotificationRead(id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
