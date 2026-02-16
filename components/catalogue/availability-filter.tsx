"use client";

import clsx from "clsx";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { createUrl } from "lib/utils";
import { useFilterTransition } from "./filter-transition-context";

export function AvailabilityFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { startTransition } = useFilterTransition();
  const inStockOnly = searchParams.get("availability") === "in-stock";

  function toggle(value: "all" | "in-stock") {
    const newParams = new URLSearchParams(searchParams.toString());
    if (value === "in-stock") {
      newParams.set("availability", "in-stock");
    } else {
      newParams.delete("availability");
    }
    startTransition(() => router.replace(createUrl(pathname, newParams)));
  }

  return (
    <div className="relative flex rounded-lg bg-neutral-200 p-0.5">
      {/* Sliding highlight */}
      <div
        className={clsx(
          "absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] rounded-md bg-white shadow-sm transition-transform duration-200 ease-in-out",
          inStockOnly ? "translate-x-[calc(100%+4px)]" : "translate-x-0",
        )}
      />
      <button
        onClick={() => toggle("all")}
        className={clsx(
          "relative z-10 flex-1 cursor-pointer rounded-md px-3 py-1.5 text-center text-xs font-semibold transition-colors duration-200",
          !inStockOnly ? "text-dark-900" : "text-neutral-500",
        )}
      >
        Tous
      </button>
      <button
        onClick={() => toggle("in-stock")}
        className={clsx(
          "relative z-10 flex-1 cursor-pointer rounded-md px-3 py-1.5 text-center text-xs font-semibold transition-colors duration-200",
          inStockOnly ? "text-dark-900" : "text-neutral-500",
        )}
      >
        En stock
      </button>
    </div>
  );
}
