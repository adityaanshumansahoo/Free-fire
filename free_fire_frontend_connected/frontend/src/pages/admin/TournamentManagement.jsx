import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import Table from '../../components/Table';
import Input from '../../components/Input';
import Textarea from '../../components/Textarea';
import Dropdown from '../../components/Dropdown';
import Modal from '../../components/Modal';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import EmptyState from '../../components/EmptyState';
import FileUpload from '../../components/FileUpload';
import { Trophy, Plus, Edit2, Trash2, CalendarDays } from 'lucide-react';
import { toast } from 'react-toastify';

const emptyTournamentForm = {
  title: '',
  description: '',
  banner: '',
  mode: 'Squad Battle Royale',
  map: 'Bermuda',
  date: '',
  time: '',
  entryFee: 0,
  prizePool: 0,
  registrationOpen: '',
  registrationClose: '',
  maxTeams: 48,
  status: 'upcoming',
  firstPrize: 0,
  secondPrize: 0,
  thirdPrize: 0
};

export const TournamentManagement = () => {
  const { tournaments, createTournament, updateTournament, deleteTournament } = useData();

  const [formOpen, setFormOpen] = useState(false);
  const [formData, setFormData] = useState(emptyTournamentForm);
  const [editingId, setEditingId] = useState(null);

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData(emptyTournamentForm);
    setFormOpen(true);
  };

  const handleOpenEdit = (t) => {
    setEditingId(t.id);
    setFormData({
      title: t.title,
      description: t.description,
      banner: t.banner,
      mode: t.mode,
      map: t.map,
      date: t.date,
      time: t.time,
      entryFee: t.entryFee,
      prizePool: t.prizePool,
      registrationOpen: t.registrationOpen,
      registrationClose: t.registrationClose,
      maxTeams: t.maxTeams,
      status: t.status,
      firstPrize: t.prizes?.first || 0,
      secondPrize: t.prizes?.second || 0,
      thirdPrize: t.prizes?.third || 0
    });
    setFormOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this tournament? All registration payments will remain in database.')) {
      try {
        await deleteTournament(id);
        toast.success('Tournament deleted.');
      } catch (err) {
        toast.error(err.message || 'Failed to delete tournament.');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title: formData.title,
      description: formData.description,
      banner: formData.banner || 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
      mode: formData.mode,
      map: formData.map,
      date: formData.date,
      time: formData.time,
      entryFee: Number(formData.entryFee),
      prizePool: Number(formData.prizePool),
      registrationOpen: formData.registrationOpen,
      registrationClose: formData.registrationClose,
      maxTeams: Number(formData.maxTeams),
      status: formData.status,
      prizes: {
        first: Number(formData.firstPrize),
        second: Number(formData.secondPrize),
        third: Number(formData.thirdPrize)
      }
    };

    try {
      if (editingId) {
        await updateTournament(editingId, payload);
        toast.success('Tournament updated successfully! 🏆');
      } else {
        await createTournament(payload);
        toast.success('Tournament created successfully! 🏆');
      }
      setFormOpen(false);
    } catch (err) {
      toast.error(err.message || 'Failed to save tournament.');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-black uppercase text-white tracking-wide">
            Tournaments Manager
          </h2>
          <p className="text-xs text-gaming-gray uppercase tracking-wider">
            Review existing custom matches or spin up new competitive lobbies
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-1.5 bg-gaming-neonCyan hover:bg-gaming-neonCyan/80 text-black font-extrabold text-xs uppercase tracking-wider px-4 py-2 rounded transition-all shadow-neon-cyan/20 cursor-pointer"
        >
          <Plus size={14} />
          Create Match
        </button>
      </div>

      {/* Lobbies Table */}
      {tournaments.length === 0 ? (
        <EmptyState
          icon={Trophy}
          title="No tournaments scheduled"
          description="Click Create Match above to schedule the first matchmaking room."
        />
      ) : (
        <Table headers={['Banner', 'Title', 'Mode', 'Map', 'Date / Time', 'Fee / Prize', 'Status', 'Actions']}>
          {tournaments.map((t) => (
            <tr key={t.id} className="hover:bg-white/5 transition-colors duration-150">
              <td className="px-6 py-4">
                <img
                  src={t.banner || 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=150&q=80'}
                  alt={t.title}
                  className="h-10 w-16 object-cover border border-white/5 rounded"
                />
              </td>
              <td className="px-6 py-4 font-bold text-white uppercase truncate max-w-[150px]">{t.title}</td>
              <td className="px-6 py-4 font-bold uppercase text-[10px] text-gaming-neonCyan">{t.mode}</td>
              <td className="px-6 py-4 font-bold uppercase text-[10px] text-gaming-neonPurple">{t.map}</td>
              <td className="px-6 py-4 text-xs font-semibold">
                <div className="flex items-center gap-1">
                  <CalendarDays size={12} className="text-gaming-gray" />
                  <span>{t.date} @ {t.time}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-xs">
                <div className="flex flex-col">
                  <span className="font-bold text-white">Prize: ₹{t.prizePool}</span>
                  <span className="text-[10px] text-gaming-gray">Entry: ₹{t.entryFee}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <Badge status={t.status}>{t.status}</Badge>
              </td>
              <td className="px-6 py-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => handleOpenEdit(t)}
                    className="text-gaming-gray hover:text-gaming-neonCyan transition-colors"
                    title="Edit Tournament"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(t.id)}
                    className="text-gaming-gray hover:text-red-500 transition-colors"
                    title="Delete Tournament"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      )}

      {/* Create / Edit Form Modal */}
      <Modal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingId ? 'Edit Tournament details' : 'Schedule Custom Tournament'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
          {/* Main fields */}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Input
                label="Tournament Title"
                placeholder="e.g. Bermuda Championship Season 4"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>
            
            <div className="col-span-2">
              <Textarea
                label="Description"
                placeholder="Enter description details and league summaries..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                required
              />
            </div>

            <Dropdown
              label="Game Mode"
              options={['Squad Battle Royale', 'Clash Squad', 'Solo Battle Royale', 'Duo Battle Royale']}
              value={formData.mode}
              onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
            />

            <Dropdown
              label="Map"
              options={['Bermuda', 'Purgatory', 'Kalahari', 'Alpine', 'Nexterra']}
              value={formData.map}
              onChange={(e) => setFormData({ ...formData, map: e.target.value })}
            />

            <Input
              label="Date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />

            <Input
              label="Start Time (IST)"
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              required
            />

            <Input
              label="Entry Fee (₹)"
              type="number"
              value={formData.entryFee}
              onChange={(e) => setFormData({ ...formData, entryFee: e.target.value })}
              required
            />

            <Input
              label="Total Prize Pool (₹)"
              type="number"
              value={formData.prizePool}
              onChange={(e) => setFormData({ ...formData, prizePool: e.target.value })}
              required
            />

            <Input
              label="Registration Opens"
              type="date"
              value={formData.registrationOpen}
              onChange={(e) => setFormData({ ...formData, registrationOpen: e.target.value })}
              required
            />

            <Input
              label="Registration Closes"
              type="date"
              value={formData.registrationClose}
              onChange={(e) => setFormData({ ...formData, registrationClose: e.target.value })}
              required
            />

            <Input
              label="Maximum Teams Capacity"
              type="number"
              value={formData.maxTeams}
              onChange={(e) => setFormData({ ...formData, maxTeams: e.target.value })}
              required
            />

            <Dropdown
              label="Match Status"
              options={['upcoming', 'live', 'completed']}
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            />

            <div className="col-span-2 border-t border-white/5 pt-3">
              <span className="block text-xs font-black uppercase text-gaming-neonCyan mb-3">
                Prize Split Structure
              </span>
              
              <div className="grid grid-cols-3 gap-3">
                <Input
                  label="1st Place (Winner)"
                  type="number"
                  value={formData.firstPrize}
                  onChange={(e) => setFormData({ ...formData, firstPrize: e.target.value })}
                  required
                />
                <Input
                  label="2nd Place"
                  type="number"
                  value={formData.secondPrize}
                  onChange={(e) => setFormData({ ...formData, secondPrize: e.target.value })}
                  required
                />
                <Input
                  label="3rd Place"
                  type="number"
                  value={formData.thirdPrize}
                  onChange={(e) => setFormData({ ...formData, thirdPrize: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="col-span-2">
              <FileUpload
                label="Custom Banner Link (Image)"
                value={formData.banner}
                onChange={(val) => setFormData({ ...formData, banner: val })}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-white/5">
            <Button type="button" variant="secondary" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Match
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TournamentManagement;