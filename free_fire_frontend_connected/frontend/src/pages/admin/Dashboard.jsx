import React from 'react';
import { useData } from '../../context/DataContext';
import StatisticCard from '../../components/StatisticCard';
import Badge from '../../components/Badge';
import { 
  Users, CreditCard, Play, Award, 
  Clock, TrendingUp, ShieldCheck, HelpCircle 
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export const Dashboard = () => {
  const { tournaments, payments, squads } = useData();

  // Calculate statistics
  const allUsers = JSON.parse(localStorage.getItem('ffa_users')) || [];
  const totalUsers = allUsers.length;
  
  const approvedPayments = payments.filter(p => p.status === 'Approved');
  const totalRevenue = approvedPayments.reduce((acc, current) => acc + current.fee, 0);

  const pendingPaymentsCount = payments.filter(p => p.status === 'Pending').length;
  const liveMatchesCount = tournaments.filter(t => t.status === 'live').length;
  const completedMatchesCount = tournaments.filter(t => t.status === 'completed').length;

  // Recent payment transactions
  const recentPayments = payments.slice(0, 5);

  // Recent squads created
  const recentSquads = squads.slice(0, 5);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-lg font-black uppercase text-white tracking-wide flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-gaming-neonCyan shadow-neon-cyan animate-pulse"></span>
          Overview Console & Stats
        </h2>
        <p className="text-xs text-gaming-gray uppercase tracking-wider">
          Platform-wide operations metrics, transaction details, and active rooms
        </p>
      </div>

      {/* Grid of stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatisticCard
          title="Total Users"
          value={totalUsers}
          icon={Users}
          change="+8%"
          color="purple"
        />
        <StatisticCard
          title="Revenue"
          value={`₹${totalRevenue}`}
          icon={CreditCard}
          change="+15%"
          color="cyan"
          showChart={true}
        />
        <StatisticCard
          title="Pending Payments"
          value={pendingPaymentsCount}
          icon={Clock}
          change={pendingPaymentsCount > 0 ? `${pendingPaymentsCount} active` : '0 active'}
          color="gold"
        />
        <StatisticCard
          title="Live Arenas"
          value={liveMatchesCount}
          icon={Play}
          change="Real-time"
          color="red"
        />
        <StatisticCard
          title="Completed"
          value={completedMatchesCount}
          icon={Award}
          change="History"
          color="purple"
        />
      </div>

      {/* Middle activities block */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent registrations / payments */}
        <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center justify-between">
            <span>Recent Payment Submissions</span>
            <TrendingUp size={14} className="text-gaming-neonCyan" />
          </h3>

          <div className="divide-y divide-white/5 space-y-3">
            {recentPayments.length === 0 ? (
              <p className="text-xs text-gaming-gray py-4">No recent payments logged.</p>
            ) : (
              recentPayments.map((p) => {
                const timeDistance = p.submittedAt ? formatDistanceToNow(new Date(p.submittedAt), { addSuffix: true }) : '';
                return (
                  <div key={p.id} className="flex justify-between items-center py-2.5 first:pt-0 last:pb-0 text-xs">
                    <div>
                      <span className="block font-bold text-white uppercase">{p.squadName}</span>
                      <span className="text-[10px] text-gaming-gray mt-0.5 block">{p.tournamentTitle}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-gaming-neonCyan font-bold">₹{p.fee}</span>
                      <div className="mt-1 flex items-center gap-1.5 justify-end">
                        <Badge status={p.status} className="px-2 py-0.5 text-[8px]">{p.status}</Badge>
                        <span className="text-[8px] font-bold text-gaming-gray/50 uppercase">{timeDistance}</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Recent squads */}
        <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center justify-between">
            <span>Recent Squad Registrations</span>
            <ShieldCheck size={14} className="text-gaming-neonPurple" />
          </h3>

          <div className="divide-y divide-white/5 space-y-3">
            {recentSquads.length === 0 ? (
              <p className="text-xs text-gaming-gray py-4">No squads registered yet.</p>
            ) : (
              recentSquads.map((s) => (
                <div key={s.id} className="flex justify-between items-center py-2.5 first:pt-0 last:pb-0 text-xs">
                  <div>
                    <span className="block font-bold text-white uppercase">{s.name}</span>
                    <span className="text-[9px] text-gaming-neonCyan font-bold uppercase mt-0.5 inline-block">{s.gameMode}</span>
                  </div>
                  <div className="text-right text-xs">
                    <span className="block text-gaming-gray font-semibold">{s.players?.length || 4} Players</span>
                    <span className="text-[8px] font-bold text-gaming-gray/50 mt-1 block uppercase">Created {s.createdDate}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
