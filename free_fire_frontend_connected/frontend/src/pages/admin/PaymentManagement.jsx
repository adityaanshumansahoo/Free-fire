import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import Table from '../../components/Table';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import EmptyState from '../../components/EmptyState';
import { CreditCard, Eye, Check, X, Calendar } from 'lucide-react';
import { toast } from 'react-toastify';
import { formatDistanceToNow } from 'date-fns';
import clsx from 'clsx';

export const PaymentManagement = () => {
  const { payments, approvePayment, rejectPayment } = useData();
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'Pending', 'Approved', 'Rejected'
  const [viewingScreenshot, setViewingScreenshot] = useState(null);

  const tabs = [
    { id: 'all', name: 'All Payments' },
    { id: 'Pending', name: 'Pending Review' },
    { id: 'Approved', name: 'Approved' },
    { id: 'Rejected', name: 'Rejected' }
  ];

  // Filtering
  const filteredPayments = payments.filter((p) => {
    if (activeTab === 'all') return true;
    return p.status === activeTab;
  });

  const handleApprove = (id, squadName) => {
    approvePayment(id);
    toast.success(`Registration approved for Squad "${squadName}"! 🎉`);
  };

  const handleReject = (id, squadName) => {
    if (window.confirm(`Are you sure you want to REJECT the payment registration for Squad "${squadName}"?`)) {
      rejectPayment(id);
      toast.warning(`Registration rejected for Squad "${squadName}". ❌`);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-lg font-black uppercase text-white tracking-wide">
          Payment & UTR Verification Desk
        </h2>
        <p className="text-xs text-gaming-gray uppercase tracking-wider">
          Verify 12-digit UTR numbers, match screenshots, and approve squad placements
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-white/5 pb-3 overflow-x-auto select-none">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={clsx(
              'px-4 py-2 text-xs font-bold uppercase tracking-wider rounded border transition-all duration-300 whitespace-nowrap cursor-pointer',
              activeTab === tab.id
                ? 'bg-gaming-neonCyan/10 border-gaming-neonCyan text-gaming-neonCyan shadow-neon-cyan/5'
                : 'bg-gaming-card border-white/5 text-gaming-gray hover:text-white hover:border-white/10'
            )}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Table */}
      {filteredPayments.length === 0 ? (
        <EmptyState
          icon={CreditCard}
          title="No registrations active"
          description="There are no payment slips matching your selected category filters."
        />
      ) : (
        <Table headers={['Squad Name', 'Tournament Title', 'UTR / Ref No', 'Amount', 'Date Submitted', 'Receipt', 'Status', 'Approve/Reject']}>
          {filteredPayments.map((p) => {
            const timeDistance = p.submittedAt ? formatDistanceToNow(new Date(p.submittedAt), { addSuffix: true }) : '';
            return (
              <tr key={p.id} className="hover:bg-white/5 transition-colors duration-150">
                <td className="px-6 py-4 font-bold text-white uppercase truncate max-w-[120px]">{p.squadName}</td>
                <td className="px-6 py-4 text-xs font-semibold uppercase text-gaming-gray truncate max-w-[150px]">{p.tournamentTitle}</td>
                <td className="px-6 py-4 font-mono text-xs text-gaming-neonCyan font-bold">{p.utr}</td>
                <td className="px-6 py-4 text-xs font-bold text-white">₹{p.fee || 100}</td>
                <td className="px-6 py-4 text-[10px] font-bold text-gaming-gray flex items-center gap-1 mt-2.5">
                  <Calendar size={12} />
                  <span>{timeDistance}</span>
                </td>
                <td className="px-6 py-4">
                  {p.screenshot ? (
                    <button
                      onClick={() => setViewingScreenshot(p.screenshot)}
                      className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-gaming-neonPurple hover:underline cursor-pointer"
                    >
                      <Eye size={12} />
                      Preview
                    </button>
                  ) : (
                    <span className="text-[10px] text-gaming-gray uppercase font-semibold">No Slip</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <Badge status={p.status}>{p.status}</Badge>
                </td>
                <td className="px-6 py-4">
                  {p.status === 'Pending' ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApprove(p.id, p.squadName)}
                        className="p-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded hover:bg-emerald-500 hover:text-white transition-all"
                        title="Approve registration"
                      >
                        <Check size={14} />
                      </button>
                      <button
                        onClick={() => handleReject(p.id, p.squadName)}
                        className="p-1.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded hover:bg-red-500 hover:text-white transition-all"
                        title="Reject registration"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <span className="text-[10px] text-gaming-gray/60 font-semibold uppercase select-none">Locked</span>
                  )}
                </td>
              </tr>
            );
          })}
        </Table>
      )}

      {/* Screenshot Preview Modal */}
      <Modal
        isOpen={!!viewingScreenshot}
        onClose={() => setViewingScreenshot(null)}
        title="Transaction Slip Screenshot Preview"
        maxWidth="max-w-xl"
      >
        <div className="flex justify-center bg-gaming-black p-4 rounded border border-white/5 shadow-inner">
          <img
            src={viewingScreenshot}
            alt="Payment receipt proof"
            className="max-h-[60vh] object-contain rounded border border-white/10"
          />
        </div>
      </Modal>
    </div>
  );
};

export default PaymentManagement;
