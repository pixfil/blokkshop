"use client";

import { useMemo, useState, useTransition } from "react";
import type { Article } from "lib/shopify/types";
import { strings } from "lib/constants/strings.fr";
import {
  extractCategories,
  extractDateFilters,
  filterArticles,
} from "lib/utils/blog";
import { ArticleCard } from "./article-card";
import { BlogSidebar } from "./blog-sidebar";

export function BlogGrid({ articles }: { articles: Article[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [, startTransition] = useTransition();

  const categories = useMemo(() => extractCategories(articles), [articles]);
  const dateFilters = useMemo(() => extractDateFilters(articles), [articles]);

  const hasFilters = !!(search || category || date);

  const filtered = useMemo(
    () => filterArticles(articles, { search, category, date }),
    [articles, search, category, date],
  );

  const featured = !hasFilters ? filtered[0] : undefined;
  const gridArticles = !hasFilters ? filtered.slice(1) : filtered;

  const handleSearch = (val: string) => {
    startTransition(() => setSearch(val));
  };
  const handleCategory = (val: string) => {
    startTransition(() => setCategory(val));
  };
  const handleDate = (val: string) => {
    startTransition(() => setDate(val));
  };

  const removeFilter = (type: "search" | "category" | "date") => {
    startTransition(() => {
      if (type === "search") setSearch("");
      if (type === "category") setCategory("");
      if (type === "date") setDate("");
    });
  };

  return (
    <div className="flex gap-10">
      {/* Sidebar desktop */}
      <BlogSidebar
        categories={categories}
        dateFilters={dateFilters}
        activeCategory={category}
        activeDate={date}
        search={search}
        onCategoryChange={handleCategory}
        onDateChange={handleDate}
        onSearchChange={handleSearch}
      />

      {/* Main content */}
      <div className="min-w-0 flex-1">
        {/* Mobile filters */}
        <div className="mb-6 flex flex-col gap-3 lg:hidden">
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
              onChange={(e) => handleSearch(e.target.value)}
              placeholder={strings.blogSearch}
              className="w-full border border-dark-200 bg-white py-2.5 pl-10 pr-3 text-sm text-dark-900 placeholder:text-dark-400 focus:border-yellow-electric focus:outline-none"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={category}
              onChange={(e) => handleCategory(e.target.value)}
              className="flex-1 border border-dark-200 bg-white px-3 py-2.5 text-sm text-dark-900 focus:border-yellow-electric focus:outline-none"
            >
              <option value="">{strings.blogAllCategories}</option>
              {categories.map((cat) => (
                <option key={cat.label} value={cat.label}>
                  {cat.label} ({cat.count})
                </option>
              ))}
            </select>
            <select
              value={date}
              onChange={(e) => handleDate(e.target.value)}
              className="flex-1 border border-dark-200 bg-white px-3 py-2.5 text-sm text-dark-900 focus:border-yellow-electric focus:outline-none"
            >
              <option value="">{strings.blogAllDates}</option>
              {dateFilters.map((df) => (
                <option key={df.value} value={df.value}>
                  {df.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active filters badges */}
        {hasFilters ? (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-dark-400">
              {strings.blogActiveFilters}
            </span>
            {search ? (
              <button
                onClick={() => removeFilter("search")}
                className="inline-flex items-center gap-1 border border-dark-200 bg-white px-2.5 py-1 text-xs text-dark-700 transition-colors hover:border-yellow-electric"
              >
                &ldquo;{search}&rdquo;
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            ) : null}
            {category ? (
              <button
                onClick={() => removeFilter("category")}
                className="inline-flex items-center gap-1 bg-yellow-electric px-2.5 py-1 text-xs font-semibold text-dark-900 transition-colors hover:bg-yellow-hover"
              >
                {category}
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            ) : null}
            {date ? (
              <button
                onClick={() => removeFilter("date")}
                className="inline-flex items-center gap-1 border border-dark-200 bg-white px-2.5 py-1 text-xs text-dark-700 transition-colors hover:border-yellow-electric"
              >
                {dateFilters.find((df) => df.value === date)?.label}
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            ) : null}
          </div>
        ) : null}

        {/* Results count when filtered */}
        {hasFilters ? (
          <p className="mb-4 text-sm text-dark-400">
            {strings.blogArticles(filtered.length)}
          </p>
        ) : null}

        {/* Featured article (only when no filters) */}
        {featured ? (
          <div className="mb-8">
            <ArticleCard article={featured} variant="featured" />
          </div>
        ) : null}

        {/* Grid */}
        {gridArticles.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {gridArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-dark-400">
            {strings.blogNoResults}
          </p>
        )}
      </div>
    </div>
  );
}
