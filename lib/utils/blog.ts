import type { Article } from "lib/shopify/types";

/**
 * Estimate reading time from HTML content.
 * Returns a French string like "3 min de lecture".
 */
export function getReadingTime(html: string): string {
  const text = html.replace(/<[^>]*>/g, "");
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min de lecture`;
}

/**
 * Extract unique categories from articles.
 */
export function extractCategories(
  articles: Article[],
): { label: string; count: number }[] {
  const map = new Map<string, number>();
  for (const article of articles) {
    if (article.category) {
      map.set(article.category, (map.get(article.category) || 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Extract date filters (month/year) from articles.
 */
export function extractDateFilters(
  articles: Article[],
): { label: string; value: string }[] {
  const seen = new Set<string>();
  const results: { label: string; value: string }[] = [];

  for (const article of articles) {
    const d = new Date(article.publishedAt);
    const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    if (!seen.has(value)) {
      seen.add(value);
      const label = d.toLocaleDateString("fr-FR", {
        month: "long",
        year: "numeric",
      });
      // Capitalize first letter
      results.push({ label: label.charAt(0).toUpperCase() + label.slice(1), value });
    }
  }

  return results.sort((a, b) => b.value.localeCompare(a.value));
}

/**
 * Filter articles by search, category, and date.
 */
export function filterArticles(
  articles: Article[],
  filters: { search?: string; category?: string; date?: string },
): Article[] {
  let result = articles;

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        (a.tags && a.tags.some((t) => t.toLowerCase().includes(q))),
    );
  }

  if (filters.category) {
    result = result.filter((a) => a.category === filters.category);
  }

  if (filters.date) {
    result = result.filter((a) => {
      const d = new Date(a.publishedAt);
      const val = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      return val === filters.date;
    });
  }

  return result;
}
