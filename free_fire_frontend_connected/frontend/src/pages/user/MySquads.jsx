import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import SquadCard from '../../components/SquadCard';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import Dropdown from '../../components/Dropdown';
import FileUpload from '../../components/FileUpload';
import Button from '../../components/Button';
import { ShieldAlert, Plus, Eye, Edit2, Info } from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export const MySquads = () => {
  const { user } = useAuth();
  const { squads, deleteSquad, updateSquad } = useData();
  const navigate = useNavigate();

  const [viewingSquad, setViewingSquad] = useState(null);
  const [editingSquad, setEditingSquad] = useState(null);

  // Filter squads owned by user
  const userSquads = squads.filter((s) => s.userId === user?.id);

  const handleDelete = (squadId) => {
    if (window.confirm('Are you sure you want to delete this squad? This action is permanent.')) {
      deleteSquad(squadId);
      toast.success('Squad deleted successfully.');
    }
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editingSquad) return;
    updateSquad(editingSquad.id, {
      name: editingSquad.name,
      gameMode: editingSquad.gameMode,
      players: editingSquad.players,
    });
    toast.success('Squad roster updated successfully.');
    setEditingSquad(null);
  };

  const handlePlayerFieldChange = (playerIndex, field, value) => {
    const updatedPlayers = [...editingSquad.players];
    updatedPlayers[playerIndex] = { ...updatedPlayers[playerIndex], [field]: value };
    setEditingSquad({ ...editingSquad, players: updatedPlayers });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-black uppercase text-white tracking-wide">
            My Registered Squads
          </h2>
          <p className="text-xs text-gaming-gray uppercase tracking-wider">
            Review rosters or edit player lineup verification proofs
          </p>
        </div>
        <button
          onClick={() => navigate('/create-squad')}
          className="inline-flex items-center gap-1.5 bg-gaming-neonPurple hover:bg-gaming-neonPurple/80 text-white font-bold text-xs uppercase tracking-wider px-4 py-2 rounded transition-all shadow-neon-purple/20"
        >
          <Plus size={14} />
          Create Squad
        </button>
      </div>

      {/* Squad Cards Grid */}
      {userSquads.length === 0 ? (
        <EmptyState
          icon={ShieldAlert}
          title="No Squads Active"
          description="You haven't registered any Clash Squad or Battle Royale rosters yet. Set one up to join tournaments!"
          actionText="Create New Squad"
          onActionClick={() => navigate('/create-squad')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userSquads.map((squad) => (
            <SquadCard
              key={squad.id}
              squad={squad}
              onView={(s) => setViewingSquad(s)}
              onEdit={(s) => setEditingSquad(JSON.parse(JSON.stringify(s)))} // deep clone
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* View Squad details Modal */}
      <Modal
        isOpen={!!viewingSquad}
        onClose={() => setViewingSquad(null)}
        title={viewingSquad?.name}
      >
        {viewingSquad && (
          <div className="space-y-5 text-xs text-gaming-lightGray">
            <div className="flex justify-between items-center bg-gaming-black/40 p-3 rounded border border-white/5">
              <div>
                <span className="block text-[10px] text-gaming-gray uppercase font-semibold">Mode</span>
                <span className="text-gaming-neonCyan font-bold uppercase tracking-wider text-sm">{viewingSquad.gameMode}</span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] text-gaming-gray uppercase font-semibold">Created On</span>
                <span className="text-white font-semibold">{viewingSquad.createdDate}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs uppercase font-bold text-white tracking-widest border-b border-white/5 pb-2 flex items-center gap-1.5">
                <Info size={14} className="text-gaming-neonPurple" />
                Squad Roster ({viewingSquad.players?.length})
              </h4>
              
              <div className="grid grid-cols-1 gap-3">
                {viewingSquad.players?.map((player, idx) => (
                  <div key={idx} className="bg-gaming-darker p-3 rounded border border-white/5 flex items-start gap-4">
                    {player.screenshot ? (
                      <img
                        src={player.screenshot}
                        alt={`${player.name} screenshot`}
                        className="h-14 w-14 rounded object-cover border border-white/10 shrink-0"
                      />
                    ) : (
                      <div className="h-14 w-14 rounded bg-gaming-black border border-white/5 flex items-center justify-center text-gaming-gray shrink-0">
                        <Info size={18} />
                      </div>
                    )}
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between">
                        <span className="font-bold text-white uppercase text-xs">{player.name} {idx === 0 && '(Leader)'}</span>
                        <span className="text-[10px] text-gaming-gray font-semibold bg-white/5 px-2 py-0.5 rounded">{player.gender}</span>
                      </div>
                      <div className="text-[10px] text-gaming-gray flex flex-col gap-0.5">
                        <span>UID: <strong className="text-white font-mono">{player.uid}</strong></span>
                        <span>Mobile: <strong className="text-white">{player.mobile}</strong></span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Squad details Modal */}
      <Modal
        isOpen={!!editingSquad}
        onClose={() => setEditingSquad(null)}
        title={`Edit ${editingSquad?.name}`}
        maxWidth="max-w-2xl"
      >
        {editingSquad && (
          <form onSubmit={handleEditSubmit} className="space-y-5">
            {/* Squad Name */}
            <Input
              label="Squad Name"
              value={editingSquad.name}
              onChange={(e) => setEditingSquad({ ...editingSquad, name: e.target.value })}
              required
            />

            <div className="space-y-4">
              <span className="block text-xs uppercase font-black tracking-wider text-gaming-neonPurple border-b border-white/5 pb-2">
                Edit Player Lineup
              </span>
              
              <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                {editingSquad.players.map((player, idx) => (
                  <div key={idx} className="border border-white/5 rounded p-4 bg-gaming-dark space-y-3">
                    <span className="block text-xs font-bold text-white uppercase">
                      Player {idx + 1} {idx === 0 && '(Leader)'}
                    </span>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <Input
                        label="Player Name"
                        value={player.name}
                        onChange={(e) => handlePlayerFieldChange(idx, 'name', e.target.value)}
                        required
                      />
                      <Input
                        label="UID"
                        value={player.uid}
                        onChange={(e) => handlePlayerFieldChange(idx, 'uid', e.target.value)}
                        required
                      />
                      <Input
                        label="Mobile"
                        value={player.mobile}
                        onChange={(e) => handlePlayerFieldChange(idx, 'mobile', e.target.value)}
                        required
                      />
                      <Dropdown
                        label="Gender"
                        options={['Male', 'Female', 'Other']}
                        value={player.gender}
                        onChange={(e) => handlePlayerFieldChange(idx, 'gender', e.target.value)}
                      />
                      <div className="col-span-2">
                        <FileUpload
                          label="Verification Screenshot"
                          value={player.screenshot}
                          onChange={(val) => handlePlayerFieldChange(idx, 'screenshot', val)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-white/5 pt-4">
              <Button type="button" variant="secondary" onClick={() => setEditingSquad(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Update Squad
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default MySquads;
