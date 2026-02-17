"use client";

import { useState, useTransition } from "react";
import type { Product } from "lib/shopify/types";
import { loadMoreProducts } from "lib/actions/products";

export function LoadMoreButton({
  sortKey,
  reverse,
  query,
  initialCursor,
  initialHasMore,
  onLoaded,
}: {
  sortKey?: string;
  reverse?: boolean;
  query?: string;
  initialCursor: string | null;
  initialHasMore: boolean;
  onLoaded: (products: Product[], cursor: string | null, hasMore: boolean) => void;
}) {
  const [cursor, setCursor] = useState(initialCursor);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [isPending, startTransition] = useTransition();

  if (!hasMore) return null;

  const handleClick = () => {
    startTransition(async () => {
      const result = await loadMoreProducts({
        query,
        sortKey,
        reverse,
        after: cursor || undefined,
        first: 24,
      });

      setCursor(result.pageInfo.endCursor);
      setHasMore(result.pageInfo.hasNextPage);
      onLoaded(result.products, result.pageInfo.endCursor, result.pageInfo.hasNextPage);
    });
  };

  return (
    <div className="mt-8 flex justify-center">
      <button
        onClick={handleClick}
        disabled={isPending}
        className="cursor-pointer rounded border border-dark-900 px-8 py-3 text-sm font-bold uppercase tracking-wider text-dark-900 transition-colors hover:bg-dark-900 hover:text-white disabled:cursor-wait disabled:opacity-50"
      >
        {isPending ? (
          <span className="flex items-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Chargement...
          </span>
        ) : (
          "Charger plus de produits"
        )}
      </button>
    </div>
  );
}
