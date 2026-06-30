import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import Textarea from '../../components/Textarea';
import Button from '../../components/Button';
import { Save, ShieldAlert, AlertTriangle } from 'lucide-react';
import { toast } from 'react-toastify';

export const RuleManagement = () => {
  const { rules, updateRules } = useData();
  const [homeRulesText, setHomeRulesText] = useState('');
  const [announcementsText, setAnnouncementsText] = useState('');

  // Load initial rules into text areas (one per line)
  useEffect(() => {
    if (rules) {
      if (Array.isArray(rules.homeRules)) {
        setHomeRulesText(rules.homeRules.join('\n'));
      }
      if (Array.isArray(rules.announcements)) {
        setAnnouncementsText(rules.announcements.join('\n'));
      }
    }
  }, [rules]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Convert text blocks back to arrays, filtering out empty lines
    const updatedHomeRules = homeRulesText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);

    const updatedAnnouncements = announcementsText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);

    updateRules({
      homeRules: updatedHomeRules,
      announcements: updatedAnnouncements
    });

    toast.success('Platform rules and announcements successfully saved! 📝');
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-lg font-black uppercase text-white tracking-wide">
          Rules & Announcement Composers
        </h2>
        <p className="text-xs text-gaming-gray uppercase tracking-wider">
          Edit community rules, lobby settings, and alert announcements. Put one entry per line
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Rules */}
        <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center gap-1.5">
            <ShieldAlert size={14} className="text-gaming-neonPurple" />
            Home Lobby Rules (One per line)
          </h3>

          <Textarea
            value={homeRulesText}
            onChange={(e) => setHomeRulesText(e.target.value)}
            placeholder="No emulator players allowed...&#10;Hacking leads to permanent ban..."
            rows={8}
            required
          />
        </div>

        {/* Announcements */}
        <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center gap-1.5">
            <AlertTriangle size={14} className="text-gaming-gold" />
            Alert Announcements Banner (One per line)
          </h3>

          <Textarea
            value={announcementsText}
            onChange={(e) => setAnnouncementsText(e.target.value)}
            placeholder="Bermuda tournament registrations open!&#10;System maintenance scheduled..."
            rows={5}
            required
          />
        </div>

        {/* Action Button */}
        <div className="flex justify-end pt-2 border-t border-white/5">
          <Button
            type="submit"
            variant="primary"
            className="gap-1.5"
          >
            <Save size={16} />
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
};

export default RuleManagement;
