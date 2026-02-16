"use client";

import { XMarkIcon } from "@heroicons/react/20/solid";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { createUrl } from "lib/utils";
import { useFilterTransition } from "./filter-transition-context";

const LABEL_FR: Record<string, string> = {
  availability: "Disponibilité",
  sort: "Tri",
  q: "Recherche",
  Color: "Couleur",
  Colour: "Couleur",
  Size: "Taille",
  Material: "Matériau",
  Length: "Longueur",
  Weight: "Poids",
  Style: "Style",
};

const VALUE_FR: Record<string, string> = {
  "in-stock": "En stock",
};

const HIDDEN_PARAMS = new Set(["sort", "q"]);

export function ActiveFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { startTransition } = useFilterTransition();

  // Collect active filters (skip sort & q which are not "filters" per se)
  const filters: { key: string; value: string; label: string; displayValue: string }[] = [];

  searchParams.forEach((rawValue, key) => {
    if (HIDDEN_PARAMS.has(key)) return;

    if (key === "availability") {
      filters.push({
        key,
        value: rawValue,
        label: LABEL_FR[key] || key,
        displayValue: VALUE_FR[rawValue] || rawValue,
      });
    } else {
      // Multi-value option filters (e.g. Color=Red,Blue)
      const values = rawValue.split(",");
      for (const v of values) {
        filters.push({
          key,
          value: v,
          label: LABEL_FR[key] || key,
          displayValue: v,
        });
      }
    }
  });

  if (filters.length === 0) return null;

  function removeFilter(key: string, value: string) {
    const newParams = new URLSearchParams(searchParams.toString());

    if (key === "availability") {
      newParams.delete(key);
    } else {
      const current = newParams.get(key)?.split(",") || [];
      const next = current.filter((v) => v !== value);
      if (next.length > 0) {
        newParams.set(key, next.join(","));
      } else {
        newParams.delete(key);
      }
    }

    startTransition(() => router.replace(createUrl(pathname, newParams)));
  }

  function clearAll() {
    const newParams = new URLSearchParams();
    // Preserve only sort & q
    const sort = searchParams.get("sort");
    const q = searchParams.get("q");
    if (sort) newParams.set("sort", sort);
    if (q) newParams.set("q", q);
    startTransition(() => router.replace(createUrl(pathname, newParams)));
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((f) => (
        <span
          key={`${f.key}-${f.value}`}
          className="inline-flex items-center gap-1 rounded bg-yellow-electric px-2.5 py-1 text-xs font-semibold text-dark-900"
        >
          <span className="text-dark-900/60">{f.label} :</span> {f.displayValue}
          <button
            onClick={() => removeFilter(f.key, f.value)}
            className="ml-0.5 cursor-pointer rounded-full p-0.5 transition-colors hover:bg-dark-900/10"
            aria-label={`Retirer le filtre ${f.label} ${f.displayValue}`}
          >
            <XMarkIcon className="h-3.5 w-3.5" />
          </button>
        </span>
      ))}
      {filters.length > 1 && (
        <button
          onClick={clearAll}
          className="cursor-pointer text-xs font-medium text-dark-900/60 underline underline-offset-2 transition-colors hover:text-dark-900"
        >
          Tout effacer
        </button>
      )}
    </div>
  );
}
