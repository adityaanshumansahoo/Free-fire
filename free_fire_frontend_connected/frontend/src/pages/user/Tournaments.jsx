import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import TournamentCard from '../../components/TournamentCard';
import SearchBar from '../../components/SearchBar';
import EmptyState from '../../components/EmptyState';
import { Trophy } from 'lucide-react';
import clsx from 'clsx';

export const Tournaments = () => {
  const { tournaments } = useData();
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all'); // 'all', 'upcoming', 'live', 'completed'

  const categories = [
    { id: 'all', name: 'All matches' },
    { id: 'upcoming', name: 'Upcoming' },
    { id: 'live', name: 'Live Arenas' },
    { id: 'completed', name: 'Completed' }
  ];

  // Filtering logic
  const filteredTournaments = tournaments.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || 
                          t.mode.toLowerCase().includes(search.toLowerCase()) ||
                          t.map.toLowerCase().includes(search.toLowerCase());
    
    if (activeFilter === 'all') return matchesSearch;
    return matchesSearch && t.status === activeFilter;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black uppercase text-white tracking-wide">
            Leagues & Custom Tournaments
          </h2>
          <p className="text-xs text-gaming-gray uppercase tracking-wider">
            Explore daily competitive matches, entry fees, and prize structures
          </p>
        </div>
        
        {/* Search Bar */}
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by title, mode, or map..."
        />
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 border-b border-white/5 pb-3 overflow-x-auto select-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveFilter(cat.id)}
            className={clsx(
              'px-4 py-2 text-xs font-bold uppercase tracking-wider rounded border transition-all duration-300 whitespace-nowrap cursor-pointer',
              activeFilter === cat.id
                ? 'bg-gaming-neonPurple/10 border-gaming-neonPurple text-gaming-neonPurple shadow-neon-purple/5'
                : 'bg-gaming-card border-white/5 text-gaming-gray hover:text-white hover:border-white/10'
            )}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Tournaments Grid */}
      {filteredTournaments.length === 0 ? (
        <EmptyState
          icon={Trophy}
          title="No Match Found"
          description="There are no tournaments matching your search or filters at the moment. Try adjusting your parameters."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTournaments.map((tournament) => (
            <TournamentCard
              key={tournament.id}
              tournament={tournament}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Tournaments;
