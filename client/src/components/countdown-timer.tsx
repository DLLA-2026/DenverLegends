import { useState, useEffect } from 'react';

interface CountdownTimerProps {
  targetDate?: Date;
}

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    if (!targetDate) {
      // Default to 30 days from now if no target date provided
      targetDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    }

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = targetDate.getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-md mx-auto">
      <p className="text-legend-gold font-semibold mb-3 text-center">Voting Closes In:</p>
      <div className="grid grid-cols-4 gap-2 text-center">
        <div className="bg-legend-gold text-legend-blue rounded-lg p-3">
          <div className="text-2xl font-bold">{String(timeLeft.days).padStart(2, '0')}</div>
          <div className="text-xs">Days</div>
        </div>
        <div className="bg-legend-gold text-legend-blue rounded-lg p-3">
          <div className="text-2xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
          <div className="text-xs">Hours</div>
        </div>
        <div className="bg-legend-gold text-legend-blue rounded-lg p-3">
          <div className="text-2xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
          <div className="text-xs">Mins</div>
        </div>
        <div className="bg-legend-gold text-legend-blue rounded-lg p-3">
          <div className="text-2xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
          <div className="text-xs">Secs</div>
        </div>
      </div>
    </div>
  );
}
