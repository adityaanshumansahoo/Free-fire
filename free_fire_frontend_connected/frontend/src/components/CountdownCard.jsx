import React, { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

export const CountdownCard = ({ targetDate, targetTime, title = "Next Battle Starts In" }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    if (!targetDate) return;

    const calculateTimeLeft = () => {
      // Parse ISO or combined date+time
      const targetStr = targetTime ? `${targetDate}T${targetTime}:00` : targetDate;
      const difference = +new Date(targetStr) - +new Date();
      
      let newTimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
        setIsExpired(false);
      } else {
        setIsExpired(true);
      }
      setTimeLeft(newTimeLeft);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate, targetTime]);

  const timeBlocks = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  if (isExpired) {
    return (
      <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4 flex items-center justify-center gap-3 text-red-400 font-bold uppercase tracking-wider text-xs shadow-[0_0_15px_rgba(239,68,68,0.1)]">
        <Timer size={18} className="animate-pulse" />
        <span>Match is currently Live or Finished!</span>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-white/5 bg-gaming-card p-5 flex flex-col items-center justify-center text-center glass-card">
      <span className="text-xs uppercase font-bold tracking-widest text-gaming-neonPurple flex items-center gap-1.5 mb-3 text-glow-purple">
        <Timer size={14} className="animate-spin" style={{ animationDuration: '6s' }} />
        {title}
      </span>
      
      <div className="flex gap-3">
        {timeBlocks.map((block, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className="h-12 w-12 rounded-md bg-gaming-black border border-white/5 flex items-center justify-center font-mono text-lg font-black text-white text-glow-purple shadow-inner">
              {String(block.value).padStart(2, '0')}
            </div>
            <span className="text-[9px] uppercase font-bold text-gaming-gray mt-1.5 tracking-wider">
              {block.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountdownCard;
