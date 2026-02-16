"use client";

import clsx from "clsx";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { createUrl } from "lib/utils";
import { useFilterTransition } from "./filter-transition-context";

type OptionGroup = {
  name: string;
  displayName: string;
  isColor: boolean;
  isSize: boolean;
  values: string[];
};

// Color: hex + French label
const COLOR_DATA: Record<string, { hex: string; fr: string }> = {
  // English → hex + French
  black: { hex: "#000000", fr: "Noir" },
  white: { hex: "#FFFFFF", fr: "Blanc" },
  red: { hex: "#DC2626", fr: "Rouge" },
  blue: { hex: "#2563EB", fr: "Bleu" },
  green: { hex: "#16A34A", fr: "Vert" },
  yellow: { hex: "#EAB308", fr: "Jaune" },
  orange: { hex: "#EA580C", fr: "Orange" },
  purple: { hex: "#9333EA", fr: "Violet" },
  pink: { hex: "#EC4899", fr: "Rose" },
  grey: { hex: "#6B7280", fr: "Gris" },
  gray: { hex: "#6B7280", fr: "Gris" },
  brown: { hex: "#92400E", fr: "Marron" },
  navy: { hex: "#1E3A5F", fr: "Marine" },
  beige: { hex: "#D4C5A9", fr: "Beige" },
  khaki: { hex: "#6B6F45", fr: "Kaki" },
  coral: { hex: "#F97316", fr: "Corail" },
  salmon: { hex: "#FA8072", fr: "Saumon" },
  ivory: { hex: "#FFFFF0", fr: "Ivoire" },
  silver: { hex: "#C0C0C0", fr: "Argent" },
  gold: { hex: "#FFD700", fr: "Doré" },
  teal: { hex: "#0D9488", fr: "Sarcelle" },
  tan: { hex: "#D2B48C", fr: "Fauve" },
  // French (déjà en français, on capitalise juste)
  noir: { hex: "#000000", fr: "Noir" },
  blanc: { hex: "#FFFFFF", fr: "Blanc" },
  rouge: { hex: "#DC2626", fr: "Rouge" },
  bleu: { hex: "#2563EB", fr: "Bleu" },
  vert: { hex: "#16A34A", fr: "Vert" },
  jaune: { hex: "#EAB308", fr: "Jaune" },
  violet: { hex: "#9333EA", fr: "Violet" },
  rose: { hex: "#EC4899", fr: "Rose" },
  gris: { hex: "#6B7280", fr: "Gris" },
  marron: { hex: "#92400E", fr: "Marron" },
  marine: { hex: "#1E3A5F", fr: "Marine" },
  kaki: { hex: "#6B6F45", fr: "Kaki" },
  bordeaux: { hex: "#800020", fr: "Bordeaux" },
  turquoise: { hex: "#06B6D4", fr: "Turquoise" },
  corail: { hex: "#F97316", fr: "Corail" },
  saumon: { hex: "#FA8072", fr: "Saumon" },
  ivoire: { hex: "#FFFFF0", fr: "Ivoire" },
  anthracite: { hex: "#383838", fr: "Anthracite" },
  argent: { hex: "#C0C0C0", fr: "Argent" },
  or: { hex: "#FFD700", fr: "Doré" },
  doré: { hex: "#FFD700", fr: "Doré" },
};

function getColorInfo(colorName: string): { hex: string; label: string } | null {
  const data = COLOR_DATA[colorName.toLowerCase()];
  if (data) return { hex: data.hex, label: data.fr };
  return null;
}

export function OptionFilters({ options }: { options: OptionGroup[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { startTransition } = useFilterTransition();

  if (options.length === 0) return null;

  function getSelected(optionName: string): string[] {
    const raw = searchParams.get(optionName);
    return raw ? raw.split(",") : [];
  }

  function toggleValue(optionName: string, value: string) {
    const newParams = new URLSearchParams(searchParams.toString());
    const selected = getSelected(optionName);

    const next = selected.includes(value)
      ? selected.filter((v) => v !== value)
      : [...selected, value];

    if (next.length > 0) {
      newParams.set(optionName, next.join(","));
    } else {
      newParams.delete(optionName);
    }

    startTransition(() => router.replace(createUrl(pathname, newParams)));
  }

  return (
    <>
      {options.map((group) => (
        <details
          key={group.name}
          open
          className="group border-b border-neutral-200 pb-4 pt-4"
        >
          <summary className="flex cursor-pointer items-center justify-between py-2 text-xs font-semibold uppercase tracking-wide text-neutral-500 [&::-webkit-details-marker]:hidden">
            {group.displayName}
            <svg
              className="h-4 w-4 shrink-0 transition-transform duration-200"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </summary>
          <div
            className={clsx(
              "mt-2 grid gap-2",
              group.isColor ? "grid-cols-2" : "grid-cols-3",
            )}
          >
            {group.values.map((value) => {
              const selected = getSelected(group.name).includes(value);
              const colorInfo = group.isColor ? getColorInfo(value) : null;

              if (group.isColor) {
                const label = colorInfo?.label || value;
                return (
                  <button
                    key={value}
                    onClick={() => toggleValue(group.name, value)}
                    className={clsx(
                      "flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors",
                      selected
                        ? "border-yellow-electric bg-yellow-electric font-bold text-dark-900"
                        : "border-neutral-300 bg-white text-neutral-700 hover:border-yellow-electric",
                    )}
                  >
                    {colorInfo && (
                      <span
                        className={clsx(
                          "inline-block h-4 w-4 shrink-0 rounded-full",
                          colorInfo.hex === "#FFFFFF" && "border border-neutral-300",
                        )}
                        style={{ backgroundColor: colorInfo.hex }}
                      />
                    )}
                    {label}
                  </button>
                );
              }

              return (
                <button
                  key={value}
                  onClick={() => toggleValue(group.name, value)}
                  className={clsx(
                    "cursor-pointer rounded-lg border py-2 text-center text-xs font-medium transition-colors",
                    selected
                      ? "border-yellow-electric bg-yellow-electric font-bold text-dark-900"
                      : "border-neutral-300 bg-white text-neutral-700 hover:border-yellow-electric",
                  )}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </details>
      ))}
    </>
  );
}
