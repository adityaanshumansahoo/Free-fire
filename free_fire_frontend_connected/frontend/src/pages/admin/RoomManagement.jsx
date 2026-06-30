import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import Table from '../../components/Table';
import Input from '../../components/Input';
import Dropdown from '../../components/Dropdown';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';
import { Key, Save, AlertTriangle, Clipboard } from 'lucide-react';
import { toast } from 'react-toastify';

export const RoomManagement = () => {
  const { tournaments, updateRoomCredentials } = useData();

  const [selectedTourneyId, setSelectedTourneyId] = useState('');
  const [roomId, setRoomId] = useState('');
  const [roomPassword, setRoomPassword] = useState('');

  // Only assign to upcoming or live tournaments
  const activeTournaments = tournaments.filter(t => t.status !== 'completed');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedTourneyId || !roomId || !roomPassword) {
      toast.error('All room credentials fields are required.');
      return;
    }

    updateRoomCredentials(selectedTourneyId, roomId, roomPassword);
    
    const tournament = tournaments.find(t => t.id === selectedTourneyId);
    toast.success(`Room ID/Pass successfully published for "${tournament?.title}"! 🔑`);
    
    // Reset Form
    setSelectedTourneyId('');
    setRoomId('');
    setRoomPassword('');
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.info('Copied credentials.', { autoClose: 1000 });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-lg font-black uppercase text-white tracking-wide">
          Room ID & Match Key Allocations
        </h2>
        <p className="text-xs text-gaming-gray uppercase tracking-wider">
          Assign Room IDs and Passwords to active tournaments. Registered players are alerted immediately
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Side: Create / Update room */}
        <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center gap-1.5">
            <Key size={14} className="text-gaming-neonCyan" />
            Publish Match Credentials
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Tournament Selector */}
            <div className="space-y-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gaming-gray">
                Select Active Match
              </label>
              <select
                value={selectedTourneyId}
                onChange={(e) => setSelectedTourneyId(e.target.value)}
                className="w-full bg-gaming-black border border-white/10 text-white text-xs rounded-md p-2.5 focus:outline-none focus:border-gaming-neonCyan cursor-pointer"
                required
              >
                <option value="">Choose tournament...</option>
                {activeTournaments.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title} ({t.map})
                  </option>
                ))}
              </select>
            </div>

            {/* Room ID */}
            <Input
              label="Custom Lobby Room ID"
              placeholder="e.g. FF-ROOM-92931"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              required
            />

            {/* Room Pass */}
            <Input
              label="Room Password"
              placeholder="e.g. playnow"
              value={roomPassword}
              onChange={(e) => setRoomPassword(e.target.value)}
              required
            />

            <div className="text-[10px] text-gaming-gray leading-relaxed flex gap-1.5 bg-gaming-black/40 p-3 rounded border border-white/5">
              <AlertTriangle size={14} className="text-gaming-gold shrink-0 mt-0.5" />
              <span>Saving credentials will instantly broadcast keys to approved player dashboard registered matches.</span>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
            >
              Publish Credentials
            </Button>
          </form>
        </div>

        {/* Right Side: Active credentials table */}
        <div className="lg:col-span-2 space-y-4">
          <span className="block text-xs uppercase font-extrabold tracking-widest text-gaming-gray">
            Assigned Room Keys Log
          </span>
          
          {tournaments.length === 0 ? (
            <EmptyState
              icon={Key}
              title="No Rooms Published"
              description="Use the credential publisher panel on the left to assign room credentials."
            />
          ) : (
            <Table headers={['Tournament Title', 'Map / Mode', 'Room ID', 'Password', 'State']}>
              {tournaments.map((t) => (
                <tr key={t.id} className="hover:bg-white/5 transition-colors duration-150 text-xs">
                  <td className="px-6 py-4 font-bold text-white uppercase truncate max-w-[130px]">{t.title}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col text-[10px]">
                      <span className="font-bold text-gaming-neonPurple uppercase">{t.map}</span>
                      <span className="text-gaming-gray font-semibold uppercase">{t.mode}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono">
                    {t.roomId ? (
                      <div className="flex items-center gap-1.5">
                        <span className="text-white font-bold">{t.roomId}</span>
                        <button
                          onClick={() => handleCopy(t.roomId)}
                          className="text-gaming-gray hover:text-white"
                          title="Copy Room ID"
                        >
                          <Clipboard size={12} />
                        </button>
                      </div>
                    ) : (
                      <span className="text-gaming-gray/40 font-semibold select-none">Unassigned</span>
                    )}
                  </td>
                  <td className="px-6 py-4 font-mono">
                    {t.roomPassword ? (
                      <div className="flex items-center gap-1.5">
                        <span className="text-white font-bold">{t.roomPassword}</span>
                        <button
                          onClick={() => handleCopy(t.roomPassword)}
                          className="text-gaming-gray hover:text-white"
                          title="Copy Password"
                        >
                          <Clipboard size={12} />
                        </button>
                      </div>
                    ) : (
                      <span className="text-gaming-gray/40 font-semibold select-none">Unassigned</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <Badge status={t.status}>{t.status}</Badge>
                  </td>
                </tr>
              ))}
            </Table>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoomManagement;
