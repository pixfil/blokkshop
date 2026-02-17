"use client";

import { strings } from "lib/constants/strings.fr";
import clsx from "clsx";

export function BlogSidebar({
  categories,
  dateFilters,
  activeCategory,
  activeDate,
  search,
  onCategoryChange,
  onDateChange,
  onSearchChange,
}: {
  categories: { label: string; count: number }[];
  dateFilters: { label: string; value: string }[];
  activeCategory: string;
  activeDate: string;
  search: string;
  onCategoryChange: (category: string) => void;
  onDateChange: (date: string) => void;
  onSearchChange: (search: string) => void;
}) {
  return (
    <aside className="hidden w-[250px] shrink-0 lg:block">
      <div className="sticky top-28 space-y-6">
        {/* Search */}
        <div>
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={strings.blogSearch}
              className="w-full border border-dark-200 bg-white py-2.5 pl-10 pr-3 text-sm text-dark-900 placeholder:text-dark-400 focus:border-yellow-electric focus:outline-none"
            />
          </div>
        </div>

        {/* Categories */}
        <details open>
          <summary className="flex cursor-pointer items-center justify-between border-b border-dark-200 pb-2 font-heading text-sm font-bold uppercase tracking-wider text-dark-900">
            {strings.blogCategories}
            <svg
              className="h-4 w-4 text-dark-400 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </summary>
          <ul className="mt-3 space-y-1">
            <li>
              <button
                onClick={() => onCategoryChange("")}
                className={clsx(
                  "flex w-full items-center justify-between px-2 py-1.5 text-left text-sm transition-colors",
                  !activeCategory
                    ? "bg-yellow-electric/10 font-semibold text-dark-900"
                    : "text-dark-500 hover:text-dark-900",
                )}
              >
                {strings.blogAllCategories}
              </button>
            </li>
            {categories.map((cat) => (
              <li key={cat.label}>
                <button
                  onClick={() => onCategoryChange(cat.label)}
                  className={clsx(
                    "flex w-full items-center justify-between px-2 py-1.5 text-left text-sm transition-colors",
                    activeCategory === cat.label
                      ? "bg-yellow-electric/10 font-semibold text-dark-900"
                      : "text-dark-500 hover:text-dark-900",
                  )}
                >
                  <span>{cat.label}</span>
                  <span className="text-xs text-dark-400">{cat.count}</span>
                </button>
              </li>
            ))}
          </ul>
        </details>

        {/* Archives */}
        <details open>
          <summary className="flex cursor-pointer items-center justify-between border-b border-dark-200 pb-2 font-heading text-sm font-bold uppercase tracking-wider text-dark-900">
            {strings.blogArchives}
            <svg
              className="h-4 w-4 text-dark-400 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </summary>
          <ul className="mt-3 space-y-1">
            <li>
              <button
                onClick={() => onDateChange("")}
                className={clsx(
                  "flex w-full items-center justify-between px-2 py-1.5 text-left text-sm transition-colors",
                  !activeDate
                    ? "bg-yellow-electric/10 font-semibold text-dark-900"
                    : "text-dark-500 hover:text-dark-900",
                )}
              >
                {strings.blogAllDates}
              </button>
            </li>
            {dateFilters.map((df) => (
              <li key={df.value}>
                <button
                  onClick={() => onDateChange(df.value)}
                  className={clsx(
                    "w-full px-2 py-1.5 text-left text-sm transition-colors",
                    activeDate === df.value
                      ? "bg-yellow-electric/10 font-semibold text-dark-900"
                      : "text-dark-500 hover:text-dark-900",
                  )}
                >
                  {df.label}
                </button>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </aside>
  );
}
