"use client";

import { FacebookIcon, InstagramIcon, YouTubeIcon } from "components/icons/social";
import { useEffect, useState } from "react";

// Countdown target — change this date for your next promo
const PROMO_END = new Date("2026-03-15T23:59:59");

function useCountdown(target: Date) {
  const [timeLeft, setTimeLeft] = useState<{
    j: number;
    h: number;
    m: number;
    s: number;
  } | null>(null);

  useEffect(() => {
    function calc() {
      const diff = target.getTime() - Date.now();
      if (diff <= 0) return null;
      return {
        j: Math.floor(diff / (1000 * 60 * 60 * 24)),
        h: Math.floor((diff / (1000 * 60 * 60)) % 24),
        m: Math.floor((diff / (1000 * 60)) % 60),
        s: Math.floor((diff / 1000) % 60),
      };
    }

    setTimeLeft(calc());
    const interval = setInterval(() => setTimeLeft(calc()), 1000);
    return () => clearInterval(interval);
  }, [target]);

  return timeLeft;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function AnnouncementBar() {
  const countdown = useCountdown(PROMO_END);

  return (
    <div className="bg-dark-900 text-neutral-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs lg:px-6">
        {/* Left: social icons */}
        <div className="hidden items-center gap-4 sm:flex">
          <a href="#" aria-label="Facebook" className="text-neutral-400 transition-colors hover:text-white">
            <FacebookIcon className="h-3.5 w-3.5" />
          </a>
          <a href="#" aria-label="Instagram" className="text-neutral-400 transition-colors hover:text-white">
            <InstagramIcon className="h-3.5 w-3.5" />
          </a>
          <a href="#" aria-label="YouTube" className="text-neutral-400 transition-colors hover:text-white">
            <YouTubeIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Center: promo text + countdown */}
        <div className="flex flex-1 items-center justify-center gap-3 sm:flex-none">
          <p className="font-medium tracking-wide text-white">
            Livraison offerte dès 500€ HT
          </p>
          {countdown && (
            <>
              <span className="hidden text-dark-500 sm:inline">|</span>
              <p className="hidden items-center gap-1 sm:flex">
                <span className="text-yellow-electric">Offre flash</span>
                <span className="font-mono tabular-nums text-white">
                  {pad(countdown.j)}j {pad(countdown.h)}h {pad(countdown.m)}m {pad(countdown.s)}s
                </span>
              </p>
            </>
          )}
        </div>

        {/* Right: currency / language */}
        <div className="hidden items-center gap-1 sm:flex">
          <span className="text-neutral-300">EUR € | Français</span>
        </div>
      </div>
    </div>
  );
}
