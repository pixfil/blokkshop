"use client";

import { ChevronDownIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { sorting } from "lib/constants";
import { createUrl } from "lib/utils";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function SortInline() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentSort = searchParams.get("sort") || "";
  const activeLabel =
    sorting.find((s) => s.slug === currentSort)?.title || sorting[0]?.title || "Trier";

  function onChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newParams = new URLSearchParams(searchParams.toString());
    const slug = e.target.value;
    if (slug) {
      newParams.set("sort", slug);
    } else {
      newParams.delete("sort");
    }
    router.replace(createUrl(pathname, newParams));
  }

  return (
    <div className="relative inline-flex items-center">
      <select
        value={currentSort}
        onChange={onChange}
        className="cursor-pointer appearance-none rounded border border-neutral-300 bg-white py-1.5 pl-3 pr-8 text-xs font-medium text-dark-900 transition-colors hover:border-yellow-electric focus:border-yellow-electric focus:outline-none"
      >
        {sorting.map((s) => (
          <option key={s.slug || "__default"} value={s.slug || ""}>
            {s.title}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-neutral-500" />
    </div>
  );
}
