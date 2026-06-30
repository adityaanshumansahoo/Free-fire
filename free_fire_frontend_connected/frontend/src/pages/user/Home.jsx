import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import CountdownCard from '../../components/CountdownCard';
import TournamentCard from '../../components/TournamentCard';
import Button from '../../components/Button';
import { ArrowDown, Bell, Shield, Award, Play } from 'lucide-react';
import { motion } from 'framer-motion';

export const Home = () => {
  const { tournaments, rules, banners, settings } = useData();

  // Find nearest upcoming tournament
  const upcomingTournaments = tournaments.filter(t => t.status === 'upcoming');
  const nearestTournament = upcomingTournaments.reduce((nearest, current) => {
    if (!nearest) return current;
    return new Date(current.date + 'T' + current.time) < new Date(nearest.date + 'T' + nearest.time) ? current : nearest;
  }, null);

  // Render announcements
  const announcementsList = rules?.announcements || [];
  const rulesList = rules?.homeRules || [];

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner Section */}
      <div
        className="relative h-[300px] sm:h-[400px] rounded-lg overflow-hidden border border-white/5 flex flex-col justify-end p-6 sm:p-10 shadow-glass"
        style={
          banners?.homeVideo?.type && banners.homeVideo.type !== 'none'
            ? {}
            : {
                backgroundImage: `linear-gradient(to top, rgba(11, 11, 15, 0.95) 0%, rgba(11, 11, 15, 0.4) 70%, transparent 100%), url(${banners?.homeBanner || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80'})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
        }
      >
        {/* Home screen video background (uploaded file or external URL) */}
        {banners?.homeVideo?.type === 'upload' && banners.homeVideo.url && (
          <>
            <video
              src={banners.homeVideo.url}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gaming-black/95 via-gaming-black/40 to-transparent z-0" />
          </>
        )}
        {banners?.homeVideo?.type === 'url' && banners.homeVideo.url && (
          <>
            <iframe
              src={banners.homeVideo.url}
              title="Home screen video"
              allow="autoplay; encrypted-media"
              className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
              frameBorder="0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gaming-black/95 via-gaming-black/40 to-transparent z-0" />
          </>
        )}

        <div className="max-w-xl z-10 space-y-3 sm:space-y-4">
          <span className="text-[10px] sm:text-xs uppercase font-extrabold tracking-widest bg-gaming-neonPurple text-white px-3 py-1 rounded-sm w-max shadow-neon-purple">
            Platform Announcement
          </span>
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-white tracking-wide leading-none">
            Join the Ultimate <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gaming-neonPurple to-gaming-neonCyan text-glow-purple">
              Free Fire Custom Leagues
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-gaming-gray leading-relaxed">
            Participate in daily scrims, custom matchmaking pools, and high-tier competitive brackets. Form your squad, submit entries, and claim your share of the prize pool.
          </p>
          <div className="pt-2 flex items-center gap-3">
            <Link to="/tournaments">
              <Button variant="primary" className="py-2.5 px-6 text-xs flex items-center gap-1.5 shadow-lg">
                <Play size={14} fill="currentColor" />
                Register Now
              </Button>
            </Link>
          </div>
        </div>

        {/* Floating animated arrow */}
        <div className="absolute right-10 bottom-10 hidden lg:flex flex-col items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gaming-gray rotate-90 mb-4">
            Scroll Down
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-gaming-neonPurple"
          >
            <ArrowDown size={24} />
          </motion.div>
        </div>
      </div>

      {/* Announcements ticker */}
      {announcementsList.length > 0 && (
        <div className="bg-gaming-card border border-white/5 rounded-lg p-4 flex items-center gap-3 glass-card overflow-hidden">
          <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-gaming-neonPurple shrink-0 bg-gaming-black/50 border border-white/5 py-1 px-2.5 rounded">
            <Bell size={14} className="animate-bounce" />
            <span>Alerts:</span>
          </div>
          <div className="flex-1 overflow-x-auto whitespace-nowrap text-xs text-gaming-lightGray flex gap-8 items-center py-0.5 select-none">
            {announcementsList.map((ann, idx) => (
              <span key={idx} className="inline-block hover:text-white transition-colors duration-200">
                • {ann}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Middle dashboard grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Rules column (2/3 width on large) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card">
            <h3 className="text-sm font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 mb-4 flex items-center gap-2">
              <Shield size={16} className="text-gaming-neonPurple" />
              Platform Rules & Regulations
            </h3>
            
            <div className="space-y-4">
              {rulesList.length === 0 ? (
                <p className="text-xs text-gaming-gray">No rules defined by administrator.</p>
              ) : (
                rulesList.map((rule, idx) => (
                  <div key={idx} className="flex gap-3 text-xs leading-relaxed text-gaming-lightGray">
                    <span className="h-5 w-5 bg-gaming-black border border-white/5 flex items-center justify-center rounded text-[10px] font-black text-gaming-neonPurple shrink-0 shadow-inner">
                      {idx + 1}
                    </span>
                    <p className="flex-1">{rule}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Countdown & Nearest Tournament Widget (1/3 width on large) */}
        <div className="space-y-6">
          {nearestTournament ? (
            <>
              <CountdownCard
                targetDate={nearestTournament.date}
                targetTime={nearestTournament.time}
                title={`Next Battle: ${nearestTournament.title}`}
              />
              
              <div className="space-y-3">
                <span className="block text-xs uppercase font-extrabold tracking-widest text-gaming-gray">
                  Featured Match
                </span>
                <TournamentCard tournament={nearestTournament} />
              </div>
            </>
          ) : (
            <div className="rounded-lg border border-white/5 bg-gaming-card p-6 text-center glass-card">
              <Award size={32} className="text-gaming-gray opacity-20 mx-auto mb-2" />
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-1">
                No Tournaments Scheduled
              </h4>
              <p className="text-xs text-gaming-gray">
                Check back later or check in with help center support channels.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
