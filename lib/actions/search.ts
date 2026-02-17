"use server";

import { getProducts, predictiveSearch } from "lib/shopify";

type SearchProduct = {
  handle: string;
  title: string;
  featuredImage: { url: string; altText: string; width: number; height: number };
  price: { amount: string; currencyCode: string };
};

type SearchCollection = {
  handle: string;
  title: string;
};

type SearchArticle = {
  handle: string;
  title: string;
  blogHandle: string;
};

export type PredictiveSearchResults = {
  products: SearchProduct[];
  collections: SearchCollection[];
  articles: SearchArticle[];
};

export async function searchProducts(query: string): Promise<SearchProduct[]> {
  if (!query || query.length < 2) return [];

  try {
    const result = await predictiveSearch(query, 5);
    if (result.products.length > 0) {
      return result.products.map((p) => ({
        handle: p.handle,
        title: p.title,
        featuredImage: p.featuredImage || { url: '', altText: '', width: 0, height: 0 },
        price: p.priceRange.minVariantPrice,
      }));
    }
  } catch {
    // Fallback to old search
  }

  const products = await getProducts({ query, sortKey: "RELEVANCE" });
  return products.slice(0, 5).map((p) => ({
    handle: p.handle,
    title: p.title,
    featuredImage: p.featuredImage,
    price: p.priceRange.minVariantPrice,
  }));
}

export async function searchPredictive(query: string): Promise<PredictiveSearchResults> {
  if (!query || query.length < 2) {
    return { products: [], collections: [], articles: [] };
  }

  try {
    const result = await predictiveSearch(query, 5);
    return {
      products: result.products.map((p) => ({
        handle: p.handle,
        title: p.title,
        featuredImage: p.featuredImage || { url: '', altText: '', width: 0, height: 0 },
        price: p.priceRange.minVariantPrice,
      })),
      collections: result.collections.map((c) => ({
        handle: c.handle,
        title: c.title,
      })),
      articles: result.articles.map((a) => ({
        handle: a.handle,
        title: a.title,
        blogHandle: a.blog.handle,
      })),
    };
  } catch {
    // Fallback
    const products = await getProducts({ query, sortKey: "RELEVANCE" });
    return {
      products: products.slice(0, 5).map((p) => ({
        handle: p.handle,
        title: p.title,
        featuredImage: p.featuredImage,
        price: p.priceRange.minVariantPrice,
      })),
      collections: [],
      articles: [],
    };
  }
}
