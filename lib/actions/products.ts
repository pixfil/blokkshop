"use server";

import { getProductsPaginated } from "lib/shopify";
import type { PaginatedProducts } from "lib/shopify/types";

export async function loadMoreProducts({
  query,
  sortKey,
  reverse,
  after,
  first = 24,
}: {
  query?: string;
  sortKey?: string;
  reverse?: boolean;
  after?: string;
  first?: number;
}): Promise<PaginatedProducts> {
  return getProductsPaginated({ query, sortKey, reverse, after, first });
}
