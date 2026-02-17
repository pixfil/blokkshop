'use client';

import { useEffect, useState } from 'react';

type TimeLeft = {
  jours: number;
  heures: number;
  minutes: number;
  secondes: number;
};

function calcTimeLeft(target: Date): TimeLeft | null {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return null;

  return {
    jours: Math.floor(diff / (1000 * 60 * 60 * 24)),
    heures: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    secondes: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer({
  targetDate,
  label,
  onExpire,
}: {
  targetDate: Date;
  label?: string;
  onExpire?: () => void;
}) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() =>
    calcTimeLeft(targetDate),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const tl = calcTimeLeft(targetDate);
      setTimeLeft(tl);
      if (!tl) {
        clearInterval(interval);
        onExpire?.();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate, onExpire]);

  if (!timeLeft) return null;

  return (
    <div className="flex flex-col items-center gap-2">
      {label && (
        <p className="text-sm font-bold uppercase tracking-wider">{label}</p>
      )}
      <div className="flex gap-3">
        {(Object.entries(timeLeft) as [string, number][]).map(([unit, val]) => (
          <div key={unit} className="flex flex-col items-center">
            <span className="font-mono text-2xl font-bold tabular-nums md:text-3xl">
              {String(val).padStart(2, '0')}
            </span>
            <span className="text-xs uppercase tracking-wide text-dark-400">
              {unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
