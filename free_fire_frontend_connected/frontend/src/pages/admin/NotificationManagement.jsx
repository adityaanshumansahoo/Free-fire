import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import Table from '../../components/Table';
import Input from '../../components/Input';
import Textarea from '../../components/Textarea';
import Dropdown from '../../components/Dropdown';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';
import { Bell, Send, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import { formatDistanceToNow } from 'date-fns';

export const NotificationManagement = () => {
  const { tournaments, notifications, sendComposedNotification } = useData();

  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [target, setTarget] = useState('all'); // 'all', 'tournament', 'specific'
  const [selectedTourneyId, setSelectedTourneyId] = useState('');
  const [specificUserId, setSpecificUserId] = useState('');
  
  const [usersList, setUsersList] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('ffa_users')) || [];
    setUsersList(stored);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !message) {
      toast.error('Please fill out notification title and message.');
      return;
    }

    if (target === 'tournament' && !selectedTourneyId) {
      toast.error('Please select tournament target cohort.');
      return;
    }

    if (target === 'specific' && !specificUserId) {
      toast.error('Please select targeted user.');
      return;
    }

    sendComposedNotification({
      title,
      message,
      target,
      tournamentId: selectedTourneyId,
      userId: specificUserId
    });

    toast.success('Alert notification broadcasted successfully! 🔔');
    
    // Reset Form
    setTitle('');
    setMessage('');
    setTarget('all');
    setSelectedTourneyId('');
    setSpecificUserId('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-lg font-black uppercase text-white tracking-wide">
          Composed Broadcast Notifications
        </h2>
        <p className="text-xs text-gaming-gray uppercase tracking-wider">
          Draft alert templates and route messages to entire server, tournament cohorts, or specific player IDs
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Side: Composer */}
        <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center gap-1.5">
            <Bell size={14} className="text-gaming-neonPurple" />
            Alert Message Draft
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title */}
            <Input
              label="Notification Title"
              placeholder="e.g. Server Maintenance Alert"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            {/* Description details */}
            <Textarea
              label="Alert Body / Details"
              placeholder="Enter details text..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              required
            />

            {/* Target select */}
            <Dropdown
              label="Target Cohort"
              options={[
                { value: 'all', label: 'All Users' },
                { value: 'tournament', label: 'Tournament Cohort' },
                { value: 'specific', label: 'Specific Player' }
              ]}
              value={target}
              onChange={(e) => setTarget(e.target.value)}
            />

            {/* Conditional Tournament Target Selector */}
            {target === 'tournament' && (
              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gaming-gray">
                  Select Target Tournament
                </label>
                <select
                  value={selectedTourneyId}
                  onChange={(e) => setSelectedTourneyId(e.target.value)}
                  className="w-full bg-gaming-black border border-white/10 text-white text-xs rounded-md p-2.5 focus:outline-none focus:border-gaming-neonCyan cursor-pointer"
                  required
                >
                  <option value="">Choose tournament...</option>
                  {tournaments.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Conditional Specific User Selector */}
            {target === 'specific' && (
              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gaming-gray">
                  Select Player Profile
                </label>
                <select
                  value={specificUserId}
                  onChange={(e) => setSpecificUserId(e.target.value)}
                  className="w-full bg-gaming-black border border-white/10 text-white text-xs rounded-md p-2.5 focus:outline-none focus:border-gaming-neonCyan cursor-pointer"
                  required
                >
                  <option value="">Choose user...</option>
                  {usersList.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} (UID: {u.uid})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              className="w-full gap-1.5"
            >
              <Send size={14} />
              Broadcast Alert
            </Button>
          </form>
        </div>

        {/* Right Side: Alerts log */}
        <div className="lg:col-span-2 space-y-4">
          <span className="block text-xs uppercase font-extrabold tracking-widest text-gaming-gray">
            Recent Alert Broadcast Logs
          </span>

          {notifications.length === 0 ? (
            <EmptyState
              icon={Bell}
              title="Inbox Log Empty"
              description="Deploy an alert notification using the composer on the left."
            />
          ) : (
            <Table headers={['Alert Title', 'Details Message', 'Cohort Target', 'Sent Time']}>
              {notifications.slice(0, 15).map((notif) => {
                const timeDistance = notif.createdAt ? formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true }) : '';
                return (
                  <tr key={notif.id} className="hover:bg-white/5 transition-colors duration-150 text-xs">
                    <td className="px-6 py-4 font-bold text-white uppercase truncate max-w-[130px]">{notif.title}</td>
                    <td className="px-6 py-4 text-gaming-gray truncate max-w-[180px]">{notif.message}</td>
                    <td className="px-6 py-4">
                      <span className="text-[9px] uppercase font-bold text-gaming-neonCyan bg-gaming-black/60 border border-white/5 py-0.5 px-2 rounded">
                        {notif.userId === 'all' ? 'All players' : 'Targeted'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[9px] font-bold text-gaming-gray/60 uppercase">{timeDistance}</td>
                  </tr>
                );
              })}
            </Table>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationManagement;
