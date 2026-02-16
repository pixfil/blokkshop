"use client";

import { FacebookIcon, InstagramIcon, YouTubeIcon } from "components/icons/social";

export function AnnouncementBar() {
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

        {/* Center: promo text */}
        <p className="flex-1 text-center font-medium tracking-wide text-white sm:flex-none">
          Livraison offerte dès 500€ HT
        </p>

        {/* Right: currency / language */}
        <div className="hidden items-center gap-1 sm:flex">
          <span className="text-neutral-300">EUR € | Français</span>
        </div>
      </div>
    </div>
  );
}
