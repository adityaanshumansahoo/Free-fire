import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import Table from '../../components/Table';
import Input from '../../components/Input';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';
import { Award, Save, Trash2, Edit2, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';

export const ResultsManagement = () => {
  const { tournaments, payments, results, publishResult, deleteResult } = useData();

  const [selectedTourneyId, setSelectedTourneyId] = useState('');
  const [selectedSquadPayId, setSelectedSquadPayId] = useState(''); // links to the payment registration that has squad detail
  const [position, setPosition] = useState('');
  const [kills, setKills] = useState('');
  const [winnings, setWinnings] = useState('');

  // Get approved registrations for the selected tournament
  const approvedRegistrations = payments.filter(
    (p) => p.tournamentId === selectedTourneyId && p.status === 'Approved'
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedTourneyId || !selectedSquadPayId || !position || !kills || !winnings) {
      toast.error('Please fill out all results fields.');
      return;
    }

    const registration = payments.find((p) => p.id === selectedSquadPayId);
    const tournament = tournaments.find((t) => t.id === selectedTourneyId);

    if (!registration || !tournament) return;

    publishResult({
      tournamentId: tournament.id,
      tournamentTitle: tournament.title,
      userId: registration.userId,
      squadName: registration.squadName,
      position: Number(position),
      kills: Number(kills),
      winningAmount: Number(winnings)
    });

    toast.success(`Result published for squad "${registration.squadName}"! 🏆`);
    
    // Reset Form
    setSelectedTourneyId('');
    setSelectedSquadPayId('');
    setPosition('');
    setKills('');
    setWinnings('');
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this result?')) {
      deleteResult(id);
      toast.success('Result entry deleted.');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-lg font-black uppercase text-white tracking-wide">
          Leaderboard & Tournament Results Desk
        </h2>
        <p className="text-xs text-gaming-gray uppercase tracking-wider">
          Publish standings, assign kills, log winnings, and alert players of cash releases
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Side: Publish Result */}
        <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center gap-1.5">
            <Award size={14} className="text-gaming-neonCyan" />
            Publish Placement Standings
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Tournament Selector */}
            <div className="space-y-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gaming-gray">
                Select Tournament
              </label>
              <select
                value={selectedTourneyId}
                onChange={(e) => {
                  setSelectedTourneyId(e.target.value);
                  setSelectedSquadPayId('');
                }}
                className="w-full bg-gaming-black border border-white/10 text-white text-xs rounded-md p-2.5 focus:outline-none focus:border-gaming-neonCyan cursor-pointer"
                required
              >
                <option value="">Choose tournament...</option>
                {tournaments.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title} ({t.status})
                  </option>
                ))}
              </select>
            </div>

            {/* Approved Squad Selector */}
            <div className="space-y-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gaming-gray">
                Select Approved Squad
              </label>
              <select
                value={selectedSquadPayId}
                disabled={!selectedTourneyId}
                onChange={(e) => setSelectedSquadPayId(e.target.value)}
                className="w-full bg-gaming-black border border-white/10 text-white text-xs rounded-md p-2.5 focus:outline-none focus:border-gaming-neonCyan cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                required
              >
                <option value="">Choose registered squad...</option>
                {approvedRegistrations.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.squadName} (UTR: {p.utr})
                  </option>
                ))}
              </select>
            </div>

            {/* Rank Position */}
            <Input
              label="Final Rank Standings"
              placeholder="e.g. 1 (First place)"
              type="number"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              required
            />

            {/* Kills count */}
            <Input
              label="Squad Kills Count"
              placeholder="Total lobby kills"
              type="number"
              value={kills}
              onChange={(e) => setKills(e.target.value)}
              required
            />

            {/* Winnings paid */}
            <Input
              label="Winning Amount (₹)"
              placeholder="Prize amount paid"
              type="number"
              value={winnings}
              onChange={(e) => setWinnings(e.target.value)}
              required
            />

            <div className="text-[10px] text-gaming-gray leading-relaxed flex gap-1.5 bg-gaming-black/40 p-3 rounded border border-white/5">
              <AlertCircle size={14} className="text-gaming-gold shrink-0 mt-0.5" />
              <span>Publishing standings creates a notification alert and displays payout records in player dashboards.</span>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
            >
              Publish Standings
            </Button>
          </form>
        </div>

        {/* Right Side: Results List */}
        <div className="lg:col-span-2 space-y-4">
          <span className="block text-xs uppercase font-extrabold tracking-widest text-gaming-gray">
            Published Results Logs
          </span>
          
          {results.length === 0 ? (
            <EmptyState
              icon={Award}
              title="No Results Logged"
              description="Deploy a rank standing using the panel on the left to initialize results records."
            />
          ) : (
            <Table headers={['Tournament', 'Squad', 'Rank', 'Kills', 'Winnings', 'Delete']}>
              {results.map((res) => (
                <tr key={res.id} className="hover:bg-white/5 transition-colors duration-150 text-xs">
                  <td className="px-6 py-4 font-bold text-white uppercase truncate max-w-[130px]">{res.tournamentTitle}</td>
                  <td className="px-6 py-4 font-bold uppercase text-[10px] text-gaming-neonPurple">{res.squadName}</td>
                  <td className="px-6 py-4">
                    <span className="bg-gaming-gold/10 border border-gaming-gold/20 text-gaming-gold font-bold px-2 py-0.5 rounded text-[10px]">
                      #{res.position}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold">{res.kills} Kills</td>
                  <td className="px-6 py-4 text-gaming-neonCyan font-bold">₹{res.winningAmount}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleDelete(res.id)}
                      className="text-gaming-gray hover:text-red-500 transition-colors"
                      title="Delete Result"
                    >
                      <Trash2 size={16} />
                    </button>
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

export default ResultsManagement;
