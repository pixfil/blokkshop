"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920&q=80",
    subtitle: "Équipement professionnel certifié",
    title: "RIGGING",
    description: "Élingues, manilles et accessoires certifiés.",
    cta: { label: "Voir le catalogue", href: "/search" },
  },
  {
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1920&q=80",
    subtitle: "Levage et manutention",
    title: "LEVAGE",
    description: "Moteurs, palans et solutions de levage professionnel.",
    cta: { label: "Découvrir", href: "/search" },
  },
  {
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1920&q=80",
    subtitle: "Spectacle et événementiel",
    title: "SCÈNE",
    description: "Tout le matériel pour vos structures et installations.",
    cta: { label: "Explorer", href: "/search" },
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-[85vh] w-full overflow-hidden bg-dark-900">
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-dark-900/50" />

          {/* Content */}
          <div className="relative z-10 flex h-full items-end pb-20 md:pb-28">
            <div className="mx-auto w-full max-w-7xl px-6">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-yellow-electric sm:text-sm">
                {slide.subtitle}
              </p>
              <h1 className="font-heading text-[4rem] font-bold leading-[0.9] tracking-tight text-yellow-electric sm:text-[6rem] md:text-[8rem] lg:text-[10rem]">
                {slide.title}
              </h1>
              <p className="mt-4 max-w-md text-base text-dark-200 md:text-lg">
                {slide.description}
              </p>
              <Link
                href={slide.cta.href}
                className="mt-6 inline-block border-b-2 border-white pb-1 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-yellow-electric hover:text-yellow-electric"
              >
                {slide.cta.label}
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation dots */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-3 w-3 rounded-full border-2 transition-all ${
              i === current
                ? "border-yellow-electric bg-yellow-electric"
                : "border-white/60 bg-transparent"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Side arrow (desktop) */}
      <button
        onClick={next}
        className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 text-white/60 transition-colors hover:text-white md:block"
        aria-label="Slide suivant"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="h-10 w-10"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m8.25 4.5 7.5 7.5-7.5 7.5"
          />
        </svg>
      </button>
    </section>
  );
}
