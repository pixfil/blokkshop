"use client";

import clsx from "clsx";
import type { SortFilterItem } from "lib/constants";
import { createUrl } from "lib/utils";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { ListItem, PathFilterItem } from ".";

function PathFilterItem({ item }: { item: PathFilterItem }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active = pathname === item.path;
  const newParams = new URLSearchParams(searchParams.toString());
  const DynamicTag = active ? "p" : Link;

  newParams.delete("q");

  return (
    <li className="mt-2 flex" key={item.title}>
      <DynamicTag
        href={createUrl(item.path, newParams)}
        className={clsx(
          "w-full cursor-pointer rounded px-3 py-1.5 text-sm transition-colors",
          active
            ? "bg-yellow-electric font-bold text-dark-900"
            : "text-black hover:bg-yellow-electric/20",
        )}
      >
        {item.title}
      </DynamicTag>
    </li>
  );
}

function SortFilterItem({ item }: { item: SortFilterItem }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active = searchParams.get("sort") === item.slug;
  // Preserve all existing params (filters, availability, etc.) when changing sort
  const newParams = new URLSearchParams(searchParams.toString());
  if (item.slug && item.slug.length) {
    newParams.set("sort", item.slug);
  } else {
    newParams.delete("sort");
  }
  const href = createUrl(pathname, newParams);
  const DynamicTag = active ? "p" : Link;

  return (
    <li
      className="mt-2 flex text-sm"
      key={item.title}
    >
      <DynamicTag
        prefetch={!active ? false : undefined}
        href={href}
        className={clsx(
          "w-full cursor-pointer rounded px-3 py-1.5 transition-colors",
          active
            ? "bg-yellow-electric font-bold text-dark-900"
            : "text-black hover:bg-yellow-electric/20",
        )}
      >
        {item.title}
      </DynamicTag>
    </li>
  );
}

export function FilterItem({ item }: { item: ListItem }) {
  return "path" in item ? (
    <PathFilterItem item={item} />
  ) : (
    <SortFilterItem item={item} />
  );
}
