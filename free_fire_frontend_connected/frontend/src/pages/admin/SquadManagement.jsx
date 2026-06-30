import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import Table from '../../components/Table';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import { Shield, Eye, Calendar, User } from 'lucide-react';

export const SquadManagement = () => {
  const { squads } = useData();
  const [viewingSquad, setViewingSquad] = useState(null);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-lg font-black uppercase text-white tracking-wide">
          All Registered Team Squads
        </h2>
        <p className="text-xs text-gaming-gray uppercase tracking-wider">
          Review all player squad listings, game modes, rosters, and validation proofs
        </p>
      </div>

      {squads.length === 0 ? (
        <EmptyState
          icon={Shield}
          title="No Squads Registered"
          description="There are no squads created in the platform yet."
        />
      ) : (
        <Table headers={['Squad Name', 'Game Mode', 'Created Date', 'Total Players', 'Status', 'Roster Info']}>
          {squads.map((s) => (
            <tr key={s.id} className="hover:bg-white/5 transition-colors duration-150 text-xs">
              <td className="px-6 py-4 font-bold text-white uppercase">{s.name}</td>
              <td className="px-6 py-4 font-bold text-gaming-neonCyan uppercase text-[10px]">{s.gameMode}</td>
              <td className="px-6 py-4 text-gaming-gray">
                <div className="flex items-center gap-1">
                  <Calendar size={12} />
                  <span>{s.createdDate}</span>
                </div>
              </td>
              <td className="px-6 py-4 font-semibold text-white">{s.players?.length || 0} Players</td>
              <td className="px-6 py-4">
                <span className="text-[9px] uppercase font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                  {s.status || 'Active'}
                </span>
              </td>
              <td className="px-6 py-4">
                <button
                  onClick={() => setViewingSquad(s)}
                  className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-gaming-neonPurple hover:underline cursor-pointer"
                >
                  <Eye size={12} />
                  View Lineup
                </button>
              </td>
            </tr>
          ))}
        </Table>
      )}

      {/* Roster Details Modal */}
      <Modal
        isOpen={!!viewingSquad}
        onClose={() => setViewingSquad(null)}
        title={viewingSquad?.name}
      >
        {viewingSquad && (
          <div className="space-y-4 text-xs text-gaming-lightGray">
            <div className="bg-gaming-dark/60 border border-white/5 rounded p-3 flex justify-between uppercase font-bold">
              <span>Game Mode: <strong className="text-gaming-neonCyan">{viewingSquad.gameMode}</strong></span>
              <span>Roster Size: <strong className="text-white">{viewingSquad.players?.length || 0}</strong></span>
            </div>

            <div className="space-y-3">
              {viewingSquad.players?.map((player, idx) => (
                <div key={idx} className="bg-gaming-darker border border-white/5 rounded p-3.5 flex items-start gap-4">
                  {player.screenshot ? (
                    <img
                      src={player.screenshot}
                      alt={player.name}
                      className="h-12 w-12 rounded object-cover border border-white/15"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded bg-gaming-black flex items-center justify-center border border-white/5 text-gaming-gray">
                      <User size={16} />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-white uppercase text-xs truncate max-w-[150px]">
                        {player.name} {idx === 0 && '(Leader)'}
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-gaming-gray">
                        {player.gender}
                      </span>
                    </div>

                    <div className="text-[10px] text-gaming-gray mt-1.5 flex flex-col gap-0.5">
                      <span>UID: <strong className="text-white font-mono">{player.uid}</strong></span>
                      <span>Mobile: <strong className="text-white">{player.mobile}</strong></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default SquadManagement;
