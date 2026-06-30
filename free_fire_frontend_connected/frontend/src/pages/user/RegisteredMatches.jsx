import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Badge from '../../components/Badge';
import EmptyState from '../../components/EmptyState';
import { Calendar, ShieldAlert, Key, Clipboard, Check, CalendarDays, Timer } from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export const RegisteredMatches = () => {
  const { user } = useAuth();
  const { payments, tournaments } = useData();
  const navigate = useNavigate();

  const [copiedKey, setCopiedKey] = useState('');

  // Fetch payments for this user
  const userRegistrations = payments.filter((p) => p.userId === user?.id);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(type);
    toast.success(`${type} copied to clipboard! 📋`, { autoClose: 1000 });
    setTimeout(() => setCopiedKey(''), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-lg font-black uppercase text-white tracking-wide">
          My Registered Matches
        </h2>
        <p className="text-xs text-gaming-gray uppercase tracking-wider">
          Track tournament registration statuses and claim lobby access codes
        </p>
      </div>

      {userRegistrations.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No Registrations Active"
          description="You haven't joined any competitive leagues yet. Search the tournaments board to join!"
          actionText="Browse Tournaments"
          onActionClick={() => navigate('/tournaments')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {userRegistrations.map((reg) => {
            const tourney = tournaments.find((t) => t.id === reg.tournamentId);
            if (!tourney) return null;

            const isApproved = reg.status === 'Approved';
            const isPending = reg.status === 'Pending';
            const isRejected = reg.status === 'Rejected';

            const roomReleased = tourney.roomId && tourney.roomPassword;

            return (
              <div
                key={reg.id}
                className="border border-white/5 bg-gaming-card rounded-lg overflow-hidden flex flex-col justify-between glass-card transition-all duration-300 hover:border-white/10"
              >
                {/* Banner & Header info */}
                <div className="p-5 border-b border-white/5 space-y-3">
                  <div className="flex justify-between items-start">
                    <Badge status={reg.status}>{reg.status}</Badge>
                    <span className="text-[9px] uppercase font-bold text-gaming-gray font-mono">
                      Ref: {reg.utr}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-white uppercase tracking-wide">
                      {tourney.title}
                    </h4>
                    <span className="text-[10px] text-gaming-gray font-semibold mt-0.5 inline-block">
                      Registered Squad: <strong className="text-gaming-neonPurple font-bold uppercase">{reg.squadName}</strong>
                    </span>
                  </div>

                  <div className="flex gap-4 text-xs text-gaming-gray pt-1">
                    <div className="flex items-center gap-1">
                      <CalendarDays size={14} className="text-gaming-neonPurple" />
                      <span>{tourney.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Timer size={14} className="text-gaming-neonCyan" />
                      <span>{tourney.time} IST</span>
                    </div>
                  </div>
                </div>

                {/* Details Footer conditional disclosure */}
                <div className="p-5 bg-gaming-black/40 flex-1 flex flex-col justify-center min-h-[110px]">
                  {isPending && (
                    <div className="text-center space-y-1">
                      <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">
                        Review in Progress
                      </span>
                      <p className="text-[10px] text-gaming-gray leading-relaxed max-w-xs mx-auto">
                        Admin is checking transaction UTR. Room credentials will reveal here once approved.
                      </p>
                    </div>
                  )}

                  {isRejected && (
                    <div className="text-center space-y-1">
                      <span className="text-[11px] font-bold text-red-400 uppercase tracking-wider block">
                        Payment Rejected
                      </span>
                      <p className="text-[10px] text-gaming-gray leading-relaxed max-w-xs mx-auto">
                        Verification failed. Please contact live help support or check details.
                      </p>
                    </div>
                  )}

                  {isApproved && (
                    <div className="space-y-3">
                      {roomReleased ? (
                        <div className="space-y-2">
                          <span className="text-[10px] uppercase font-extrabold tracking-widest text-gaming-neonCyan flex items-center gap-1 text-glow-cyan">
                            <Key size={12} className="animate-pulse" />
                            Lobby Room Details Released
                          </span>
                          
                          <div className="grid grid-cols-2 gap-3 pt-1">
                            {/* Room ID Box */}
                            <div className="bg-gaming-dark border border-white/5 rounded px-3 py-2 flex items-center justify-between">
                              <div className="truncate">
                                <span className="block text-[8px] text-gaming-gray uppercase font-semibold">Room ID</span>
                                <span className="font-mono text-xs text-white font-bold">{tourney.roomId}</span>
                              </div>
                              <button
                                onClick={() => handleCopy(tourney.roomId, 'Room ID')}
                                className="text-gaming-gray hover:text-white transition-colors duration-200"
                              >
                                {copiedKey === 'Room ID' ? <Check size={14} className="text-emerald-400" /> : <Clipboard size={14} />}
                              </button>
                            </div>

                            {/* Password Box */}
                            <div className="bg-gaming-dark border border-white/5 rounded px-3 py-2 flex items-center justify-between">
                              <div className="truncate">
                                <span className="block text-[8px] text-gaming-gray uppercase font-semibold">Password</span>
                                <span className="font-mono text-xs text-white font-bold">{tourney.roomPassword}</span>
                              </div>
                              <button
                                onClick={() => handleCopy(tourney.roomPassword, 'Password')}
                                className="text-gaming-gray hover:text-white transition-colors duration-200"
                              >
                                {copiedKey === 'Password' ? <Check size={14} className="text-emerald-400" /> : <Clipboard size={14} />}
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-2 space-y-1">
                          <span className="text-[10px] font-bold text-gaming-neonPurple uppercase tracking-wider block">
                            Room Keys Locked
                          </span>
                          <p className="text-[9px] text-gaming-gray leading-relaxed max-w-xs mx-auto">
                            Details unlock exactly 15 minutes before match start. Alerts will notify your board!
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RegisteredMatches;
