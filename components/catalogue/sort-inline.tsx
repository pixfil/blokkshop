"use client";

import { ChevronDownIcon, CheckIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { sorting } from "lib/constants";
import { createUrl } from "lib/utils";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useFilterTransition } from "./filter-transition-context";
import { useRef, useState, useEffect } from "react";

export function SortInline() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { startTransition } = useFilterTransition();
  const currentSort = searchParams.get("sort") || "";
  const activeLabel =
    sorting.find((s) => s.slug === currentSort)?.title || sorting[0]?.title || "Trier";

  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on click outside
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClick);
      return () => document.removeEventListener("mousedown", handleClick);
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("keydown", handleKey);
      return () => document.removeEventListener("keydown", handleKey);
    }
  }, [open]);

  function select(slug: string) {
    const newParams = new URLSearchParams(searchParams.toString());
    if (slug) {
      newParams.set("sort", slug);
    } else {
      newParams.delete("sort");
    }
    startTransition(() => router.replace(createUrl(pathname, newParams)));
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      {/* Trigger button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className={clsx(
          "inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-all duration-200",
          open
            ? "border-yellow-electric bg-yellow-electric/10 text-dark-900 shadow-sm"
            : "border-neutral-300 bg-white text-dark-900 hover:border-yellow-electric hover:shadow-sm",
        )}
      >
        <span className="text-neutral-500 font-medium">Trier :</span>
        {activeLabel}
        <ChevronDownIcon
          className={clsx(
            "h-4 w-4 text-neutral-400 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      {/* Dropdown panel */}
      <div
        className={clsx(
          "absolute right-0 z-50 mt-2 min-w-[200px] origin-top-right rounded-xl border border-white/20 p-1.5 shadow-xl",
          // Glassmorphism
          "bg-white/70 backdrop-blur-xl",
          // Animation
          "transition-all duration-200 ease-out",
          open
            ? "scale-100 opacity-100 translate-y-0"
            : "pointer-events-none scale-95 opacity-0 -translate-y-1",
        )}
      >
        {sorting.map((s) => {
          const isActive = (s.slug || "") === currentSort;
          return (
            <button
              key={s.slug || "__default"}
              onClick={() => select(s.slug || "")}
              className={clsx(
                "flex w-full cursor-pointer items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-150",
                isActive
                  ? "bg-yellow-electric/15 text-dark-900"
                  : "text-neutral-700 hover:bg-neutral-100/80",
              )}
            >
              {s.title}
              {isActive && <CheckIcon className="h-4 w-4 text-yellow-electric" strokeWidth={2.5} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
