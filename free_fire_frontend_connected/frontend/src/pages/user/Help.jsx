import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import Input from '../../components/Input';
import Textarea from '../../components/Textarea';
import Button from '../../components/Button';
import { toast } from 'react-toastify';
import { 
  MessageCircle, Send, Phone, Mail, 
  ChevronDown, ChevronUp, HelpCircle, LifeBuoy 
} from 'lucide-react';

export const Help = () => {
  const { settings } = useData();
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const faqs = [
    {
      q: 'How long does registration payment approval take?',
      a: 'UTR verifications generally take between 15 to 30 minutes. Ensure you upload a clear snapshot slip and copy the correct 12-digit transaction ID.'
    },
    {
      q: 'Where do I find my custom lobby Room ID and Password?',
      a: 'Once your payment is approved, check the "Registered Matches" tab. Keys are released exactly 15 minutes before the scheduled start time.'
    },
    {
      q: 'What happens if my squad plays with unregistered players?',
      a: 'Only player UIDs registered in your squad roster are allowed in the custom room. Unregistered players will be kicked automatically, and points forfeited.'
    },
    {
      q: 'Are Garena Free Fire emulators allowed?',
      a: 'Emulator players are strictly prohibited in mobile leagues. If emulators are allowed, it will be explicitly marked on the details card.'
    }
  ];

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    if (!ticketSubject || !ticketMessage) {
      toast.error('Please enter subject and message.');
      return;
    }
    toast.success('Support ticket submitted successfully! We will contact you shortly. ✉️');
    setTicketSubject('');
    setTicketMessage('');
  };

  const toggleFaq = (idx) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-lg font-black uppercase text-white tracking-wide">
          Arena Support & Help Center
        </h2>
        <p className="text-xs text-gaming-gray uppercase tracking-wider">
          Read common FAQs or reach out directly to matchmaking administrators
        </p>
      </div>

      {/* Support channels block */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* WhatsApp */}
        <a 
          href={settings?.socialLinks?.whatsapp || '#'} 
          target="_blank" 
          rel="noopener noreferrer"
          className="border border-white/5 bg-gaming-card hover:border-emerald-500/30 p-5 rounded-lg text-center flex flex-col items-center justify-between gap-3 transition-all duration-300 group glass-card hover:shadow-[0_0_15px_rgba(16,185,129,0.05)]"
        >
          <div className="h-10 w-10 rounded-full bg-gaming-black flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
            <MessageCircle size={20} />
          </div>
          <div>
            <span className="block text-xs font-bold text-white uppercase tracking-wider">WhatsApp</span>
            <span className="text-[9px] text-gaming-gray font-semibold mt-0.5 block">24/7 Live Chat</span>
          </div>
        </a>

        {/* Telegram */}
        <a 
          href={settings?.socialLinks?.telegram || '#'} 
          target="_blank" 
          rel="noopener noreferrer"
          className="border border-white/5 bg-gaming-card hover:border-cyan-500/30 p-5 rounded-lg text-center flex flex-col items-center justify-between gap-3 transition-all duration-300 group glass-card hover:shadow-[0_0_15px_rgba(6,182,212,0.05)]"
        >
          <div className="h-10 w-10 rounded-full bg-gaming-black flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
            <Send size={18} />
          </div>
          <div>
            <span className="block text-xs font-bold text-white uppercase tracking-wider">Telegram</span>
            <span className="text-[9px] text-gaming-gray font-semibold mt-0.5 block">Join Channel</span>
          </div>
        </a>

        {/* Telephone */}
        <a 
          href={`tel:${settings?.contactPhone || '9999999999'}`}
          className="border border-white/5 bg-gaming-card hover:border-gaming-neonPurple/30 p-5 rounded-lg text-center flex flex-col items-center justify-between gap-3 transition-all duration-300 group glass-card hover:shadow-[0_0_15px_rgba(168,85,247,0.05)]"
        >
          <div className="h-10 w-10 rounded-full bg-gaming-black flex items-center justify-center text-gaming-neonPurple group-hover:scale-110 transition-transform">
            <Phone size={18} />
          </div>
          <div>
            <span className="block text-xs font-bold text-white uppercase tracking-wider">Hotline</span>
            <span className="text-[9px] text-gaming-gray font-semibold mt-0.5 block">{settings?.contactPhone || '+91 99999 99999'}</span>
          </div>
        </a>

        {/* Email */}
        <a 
          href={`mailto:${settings?.contactEmail || 'support@ffarena.gg'}`}
          className="border border-white/5 bg-gaming-card hover:border-gaming-neonCyan/30 p-5 rounded-lg text-center flex flex-col items-center justify-between gap-3 transition-all duration-300 group glass-card hover:shadow-[0_0_15px_rgba(0,240,255,0.05)]"
        >
          <div className="h-10 w-10 rounded-full bg-gaming-black flex items-center justify-center text-gaming-neonCyan group-hover:scale-110 transition-transform">
            <Mail size={18} />
          </div>
          <div>
            <span className="block text-xs font-bold text-white uppercase tracking-wider">Email</span>
            <span className="text-[9px] text-gaming-gray font-semibold mt-0.5 block">{settings?.contactEmail || 'support@arena.gg'}</span>
          </div>
        </a>
      </div>

      {/* FAQs and Mail Ticket forms grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Accordions */}
        <div className="md:col-span-2 bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
          <h3 className="text-sm font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 mb-2 flex items-center gap-2">
            <HelpCircle size={16} className="text-gaming-neonPurple" />
            Frequently Asked Questions
          </h3>

          <div className="divide-y divide-white/5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="py-4.5 first:pt-0 last:pb-0">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between text-left text-xs font-bold text-white uppercase tracking-wide hover:text-gaming-neonPurple transition-colors duration-200 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {isOpen && (
                    <p className="text-xs text-gaming-gray mt-2.5 leading-relaxed leading-normal">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
          <h3 className="text-sm font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center gap-2">
            <LifeBuoy size={16} className="text-gaming-neonCyan" />
            Submit Ticket
          </h3>

          <form onSubmit={handleSupportSubmit} className="space-y-4">
            <Input
              label="Subject / Issue Title"
              placeholder="e.g. Payment verified delayed"
              value={ticketSubject}
              onChange={(e) => setTicketSubject(e.target.value)}
              required
            />

            <Textarea
              label="Describe details"
              placeholder="Provide UTR reference details or squad names..."
              value={ticketMessage}
              onChange={(e) => setTicketMessage(e.target.value)}
              rows={4}
              required
            />

            <Button
              type="submit"
              variant="primary"
              className="w-full"
            >
              Submit Ticket
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Help;
