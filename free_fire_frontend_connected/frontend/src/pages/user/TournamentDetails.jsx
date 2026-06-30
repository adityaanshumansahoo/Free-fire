import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import Badge from '../../components/Badge';
import { Calendar, Users, Trophy, DollarSign, Shield, Map, Info, AlertTriangle } from 'lucide-react';
import { toast } from 'react-toastify';

export const TournamentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { tournaments, squads, payments } = useData();

  const [squadModalOpen, setSquadModalOpen] = useState(false);
  const [selectedSquadId, setSelectedSquadId] = useState('');
  const [prizeModalOpen, setPrizeModalOpen] = useState(false);

  const tournament = tournaments.find((t) => t.id === id);
  if (!tournament) {
    return (
      <div className="text-center py-20">
        <h3 className="text-lg font-bold text-white">Tournament not found</h3>
        <Link to="/tournaments" className="text-gaming-neonPurple hover:underline mt-2 inline-block">Back to Matches</Link>
      </div>
    );
  }

  // Filter squads created by the user
  const userSquads = squads.filter((s) => s.userId === user?.id);

  // Check if squad already joined/paid
  const handleRegisterClick = () => {
    if (userSquads.length === 0) {
      toast.warning('You must create a squad before joining a tournament!');
      navigate('/create-squad');
      return;
    }
    setSquadModalOpen(true);
  };

  const handleSquadSelectSubmit = (e) => {
    e.preventDefault();
    if (!selectedSquadId) return;

    // Check if this squad has already registered for this tournament
    const existingRegistration = payments.find(
      (p) => p.tournamentId === tournament.id && p.squadId === selectedSquadId
    );

    if (existingRegistration) {
      if (existingRegistration.status === 'Pending') {
        toast.info('This squad has already submitted a registration. Waiting for admin approval. 🕒');
        setSquadModalOpen(false);
        return;
      }
      if (existingRegistration.status === 'Approved') {
        toast.success('Your squad is already approved and registered for this tournament! 🎉');
        setSquadModalOpen(false);
        return;
      }
      if (existingRegistration.status === 'Rejected') {
        if (!window.confirm('Your previous payment for this squad was rejected. Would you like to submit payment again?')) {
          setSquadModalOpen(false);
          return;
        }
      }
    }

    setSquadModalOpen(false);
    navigate(`/payment/${tournament.id}/${selectedSquadId}`);
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Banner */}
      <div 
        className="relative h-[250px] sm:h-[350px] rounded-lg overflow-hidden border border-white/5 flex flex-col justify-end p-6 sm:p-8"
        style={{
          backgroundImage: `linear-gradient(to top, rgba(11, 11, 15, 0.95) 0%, rgba(11, 11, 15, 0.3) 70%, transparent 100%), url(${tournament.banner || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80'})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex gap-2 items-center">
              <Badge status={tournament.status}>{tournament.status}</Badge>
              <span className="text-[10px] uppercase font-bold tracking-widest bg-gaming-black/60 px-2 py-0.5 rounded border border-white/5 text-gaming-neonCyan">
                {tournament.mode}
              </span>
            </div>
            <h2 className="text-xl sm:text-3xl font-black uppercase text-white tracking-wide leading-none">
              {tournament.title}
            </h2>
          </div>

          {tournament.status === 'upcoming' && (
            <Button onClick={handleRegisterClick} variant="primary" className="py-2.5 px-6 font-bold text-xs shrink-0">
              Join Tournament
            </Button>
          )}
        </div>
      </div>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Info panel left */}
        <div className="md:col-span-2 space-y-6">
          {/* Details metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-gaming-card border border-white/5 p-4 rounded-lg flex flex-col justify-between min-h-[90px] glass-card">
              <span className="text-[10px] text-gaming-gray uppercase font-semibold">Map Allocation</span>
              <span className="text-white font-bold text-sm tracking-wide uppercase flex items-center gap-1 mt-1.5">
                <Map size={14} className="text-gaming-neonCyan" />
                {tournament.map}
              </span>
            </div>
            
            <div className="bg-gaming-card border border-white/5 p-4 rounded-lg flex flex-col justify-between min-h-[90px] glass-card">
              <span className="text-[10px] text-gaming-gray uppercase font-semibold">Entry Fee</span>
              <span className="text-white font-bold text-sm tracking-wide uppercase flex items-center gap-1 mt-1.5">
                <DollarSign size={14} className="text-gaming-neonPurple" />
                {tournament.entryFee === 0 ? <strong className="text-emerald-400">FREE</strong> : `₹${tournament.entryFee}`}
              </span>
            </div>

            <div className="bg-gaming-card border border-white/5 p-4 rounded-lg flex flex-col justify-between min-h-[90px] glass-card">
              <span className="text-[10px] text-gaming-gray uppercase font-semibold">Registration Ends</span>
              <span className="text-white font-semibold text-xs tracking-wide uppercase flex items-center gap-1 mt-1.5">
                <Calendar size={14} className="text-rose-400" />
                {tournament.registrationClose}
              </span>
            </div>

            <div className="bg-gaming-card border border-white/5 p-4 rounded-lg flex flex-col justify-between min-h-[90px] glass-card">
              <span className="text-[10px] text-gaming-gray uppercase font-semibold">Total Prize Pool</span>
              <button 
                onClick={() => setPrizeModalOpen(true)}
                className="text-gaming-gold font-bold text-sm tracking-wide uppercase flex items-center gap-1 mt-1.5 hover:underline cursor-pointer"
              >
                <Trophy size={14} />
                ₹{tournament.prizePool}
              </button>
            </div>
          </div>

          {/* Description & Rules */}
          <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
            <h3 className="text-xs uppercase font-bold text-white tracking-widest border-b border-white/5 pb-2">
              Tournament Overview
            </h3>
            <p className="text-xs text-gaming-lightGray leading-relaxed">
              {tournament.description}
            </p>
          </div>

          <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
            <h3 className="text-xs uppercase font-bold text-white tracking-widest border-b border-white/5 pb-2">
              Rules & Regulations
            </h3>
            <div className="space-y-3">
              {tournament.rules?.map((rule, idx) => (
                <div key={idx} className="flex gap-2.5 text-xs text-gaming-lightGray leading-relaxed">
                  <span className="text-gaming-neonPurple font-bold shrink-0">{idx + 1}.</span>
                  <p>{rule}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Info panel right (Match dates / Capacity) */}
        <div className="space-y-6">
          <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
            <h3 className="text-xs uppercase font-bold text-white tracking-widest border-b border-white/5 pb-2">
              Match Schedule
            </h3>
            
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-gaming-gray font-semibold">Match Date:</span>
                <span className="text-white font-bold">{tournament.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gaming-gray font-semibold">Match Start:</span>
                <span className="text-white font-bold">{tournament.time} IST</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gaming-gray font-semibold">Game Mode:</span>
                <span className="text-gaming-neonCyan font-bold uppercase">{tournament.mode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gaming-gray font-semibold">Max Teams:</span>
                <span className="text-white font-bold">{tournament.maxTeams} Teams</span>
              </div>
            </div>
          </div>

          {/* Action Reminder Banner */}
          {tournament.status === 'upcoming' && (
            <div className="bg-gaming-card border border-gaming-neonPurple/20 rounded-lg p-6 glass-card text-center space-y-4 shadow-[0_0_15px_rgba(168,85,247,0.05)]">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                Registration is Open
              </h4>
              <p className="text-xs text-gaming-gray leading-relaxed">
                Form your roster, pay the entry fee, and copy UTR verification numbers to secure your slot!
              </p>
              <Button onClick={handleRegisterClick} variant="primary" className="w-full">
                Join League
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Prize Breakdown Modal */}
      <Modal
        isOpen={prizeModalOpen}
        onClose={() => setPrizeModalOpen(false)}
        title="Prize Pool Breakdown"
      >
        <div className="space-y-4 text-xs">
          <div className="flex justify-between items-center bg-gaming-dark/60 p-3.5 rounded border border-white/5">
            <span className="font-bold text-gaming-gold uppercase tracking-wider flex items-center gap-1">
              🥇 1st Place (Winner)
            </span>
            <span className="font-mono text-white font-bold text-sm">₹{tournament.prizes?.first}</span>
          </div>
          <div className="flex justify-between items-center bg-gaming-dark/60 p-3.5 rounded border border-white/5">
            <span className="font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1">
              🥈 2nd Place
            </span>
            <span className="font-mono text-white font-bold text-sm">₹{tournament.prizes?.second}</span>
          </div>
          <div className="flex justify-between items-center bg-gaming-dark/60 p-3.5 rounded border border-white/5">
            <span className="font-bold text-amber-600 uppercase tracking-wider flex items-center gap-1">
              🥉 3rd Place
            </span>
            <span className="font-mono text-white font-bold text-sm">₹{tournament.prizes?.third}</span>
          </div>
        </div>
      </Modal>

      {/* Select Squad Modal */}
      <Modal
        isOpen={squadModalOpen}
        onClose={() => setSquadModalOpen(false)}
        title="Select Registered Squad"
      >
        <form onSubmit={handleSquadSelectSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-gaming-gray">
              Choose Teammate Roster
            </label>
            <select
              value={selectedSquadId}
              onChange={(e) => setSelectedSquadId(e.target.value)}
              className="w-full bg-gaming-black border border-white/10 text-white text-sm rounded-md p-2.5 focus:outline-none focus:border-gaming-neonPurple cursor-pointer"
              required
            >
              <option value="">Select a squad...</option>
              {userSquads.map((squad) => (
                <option key={squad.id} value={squad.id}>
                  {squad.name} ({squad.gameMode})
                </option>
              ))}
            </select>
          </div>

          <div className="text-[10px] text-gaming-gray leading-relaxed flex gap-1.5 items-start bg-gaming-black/40 p-3 border border-white/5 rounded">
            <AlertTriangle size={14} className="text-amber-500 shrink-0 mt-0.5" />
            <span>Ensure all squad player UIDs are completely verified. Teams with unmatched in-game tags will be rejected.</span>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" onClick={() => setSquadModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={!selectedSquadId}>
              Confirm & Pay
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TournamentDetails;
