"use server";

import { getProducts } from "lib/shopify";

export async function searchProducts(query: string) {
  if (!query || query.length < 2) return [];

  const products = await getProducts({ query, sortKey: "RELEVANCE" });

  return products.slice(0, 5).map((p) => ({
    handle: p.handle,
    title: p.title,
    featuredImage: p.featuredImage,
    price: p.priceRange.minVariantPrice,
  }));
}
