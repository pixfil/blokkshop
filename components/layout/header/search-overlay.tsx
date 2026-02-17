"use client";

import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Price from "components/price";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { searchPredictive, type PredictiveSearchResults } from "lib/actions/search";
import { strings } from "lib/constants/strings.fr";

const POPULAR_TAGS = [
  { label: "Rigging", href: "/catalogue/rigging" },
  { label: "Levage", href: "/catalogue/levage" },
  { label: "Scène", href: "/catalogue/scene" },
  { label: "Manilles", href: "/catalogue?q=manilles" },
  { label: "Élingues", href: "/catalogue?q=élingues" },
  { label: "Mousquetons", href: "/catalogue?q=mousquetons" },
  { label: "Truss", href: "/catalogue?q=truss" },
  { label: "Moteurs", href: "/catalogue?q=moteurs" },
];

const EMPTY_RESULTS: PredictiveSearchResults = {
  products: [],
  collections: [],
  articles: [],
};

export function SearchOverlay({ isSolid = true }: { isSolid?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PredictiveSearchResults>(EMPTY_RESULTS);
  const [hasSearched, setHasSearched] = useState(false);
  const [isPending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const hasResults =
    results.products.length > 0 ||
    results.collections.length > 0 ||
    results.articles.length > 0;

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setResults(EMPTY_RESULTS);
    setHasSearched(false);
  }, []);

  // Auto-focus on open
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Escape to close + lock scroll
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  // Debounced search
  useEffect(() => {
    if (query.length < 2) {
      setResults(EMPTY_RESULTS);
      setHasSearched(false);
      return;
    }

    const timer = setTimeout(() => {
      startTransition(async () => {
        const data = await searchPredictive(query);
        setResults(data);
        setHasSearched(true);
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const navigateAndClose = (href: string) => {
    close();
    router.push(href);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigateAndClose(`/catalogue?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Rechercher"
        className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-md transition-colors focus-visible:ring-0 focus-visible:ring-offset-0 ${
          isSolid
            ? "text-dark-900 hover:text-yellow-electric"
            : "text-white hover:text-yellow-electric"
        }`}
      >
        <MagnifyingGlassIcon className="h-5" />
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-dark-900/95 backdrop-blur-md">
          {/* Close button */}
          <div className="flex items-center justify-end p-4">
            <button
              onClick={close}
              aria-label="Fermer la recherche"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-dark-700 text-white hover:border-yellow-electric hover:text-yellow-electric transition-colors"
            >
              <XMarkIcon className="h-6" />
            </button>
          </div>

          <div className="flex flex-1 flex-col items-center px-6 pt-20 overflow-y-auto">
            <div className="w-full max-w-xl">
              {/* Search input */}
              <form onSubmit={handleSubmit}>
                <div className="relative">
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={strings.searchPlaceholder}
                    autoComplete="off"
                    className="w-full rounded border-2 border-yellow-electric bg-dark-800 px-6 py-4 text-lg text-white placeholder:text-dark-400 focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    <MagnifyingGlassIcon className="h-6 text-yellow-electric" />
                  </button>
                </div>
              </form>

              {/* Results area */}
              {query.length >= 2 ? (
                <div className="mt-6">
                  {/* Loading state */}
                  {isPending ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="h-6 w-6 animate-spin rounded-full border-2 border-dark-600 border-t-yellow-electric" />
                      <span className="ml-3 text-sm text-dark-400">
                        {strings.searchLoading}
                      </span>
                    </div>
                  ) : hasSearched && !hasResults ? (
                    /* No results */
                    <div className="py-8">
                      <p className="text-center text-dark-400">
                        {strings.searchNoResults}
                      </p>
                      <div className="mt-6">
                        <PopularTags onNavigate={navigateAndClose} />
                      </div>
                    </div>
                  ) : hasResults ? (
                    <div className="space-y-6">
                      {/* Products */}
                      {results.products.length > 0 && (
                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-dark-400">
                            Produits
                          </p>
                          <div className="space-y-1">
                            {results.products.map((product) => (
                              <button
                                key={product.handle}
                                onClick={() =>
                                  navigateAndClose(`/product/${product.handle}`)
                                }
                                className="flex w-full items-center gap-4 rounded-lg px-3 py-3 text-left transition-colors hover:bg-dark-800 cursor-pointer"
                              >
                                {product.featuredImage?.url ? (
                                  <Image
                                    src={product.featuredImage.url}
                                    alt={product.featuredImage.altText || product.title}
                                    width={48}
                                    height={48}
                                    className="h-12 w-12 rounded object-cover bg-dark-700"
                                  />
                                ) : (
                                  <div className="flex h-12 w-12 items-center justify-center rounded bg-dark-700">
                                    <MagnifyingGlassIcon className="h-5 text-dark-500" />
                                  </div>
                                )}
                                <div className="flex-1 min-w-0">
                                  <p className="truncate text-sm font-medium text-white">
                                    {product.title}
                                  </p>
                                  <Price
                                    amount={product.price.amount}
                                    currencyCode={product.price.currencyCode}
                                    className="text-sm text-yellow-electric"
                                    currencyCodeClassName="text-xs text-dark-400"
                                  />
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Collections */}
                      {results.collections.length > 0 && (
                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-dark-400">
                            {strings.searchCategories}
                          </p>
                          <div className="space-y-1">
                            {results.collections.map((collection) => (
                              <button
                                key={collection.handle}
                                onClick={() =>
                                  navigateAndClose(`/catalogue/${collection.handle}`)
                                }
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-dark-800 cursor-pointer"
                              >
                                <div className="flex h-8 w-8 items-center justify-center rounded bg-dark-700">
                                  <span className="text-xs text-dark-400">#</span>
                                </div>
                                <span className="text-sm font-medium text-white">
                                  {collection.title}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Articles */}
                      {results.articles.length > 0 && (
                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-dark-400">
                            Articles
                          </p>
                          <div className="space-y-1">
                            {results.articles.map((article) => (
                              <button
                                key={article.handle}
                                onClick={() =>
                                  navigateAndClose(`/blog/${article.handle}`)
                                }
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-dark-800 cursor-pointer"
                              >
                                <div className="flex h-8 w-8 items-center justify-center rounded bg-dark-700">
                                  <span className="text-xs text-dark-400">B</span>
                                </div>
                                <span className="text-sm font-medium text-white">
                                  {article.title}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : null}

                  {/* View all results button */}
                  {hasSearched && !isPending && (
                    <button
                      onClick={() =>
                        navigateAndClose(
                          `/catalogue?q=${encodeURIComponent(query.trim())}`
                        )
                      }
                      className="mt-4 w-full rounded bg-yellow-electric px-6 py-3 text-center font-bold text-dark-900 transition-colors hover:bg-yellow-400 cursor-pointer"
                    >
                      {strings.searchViewAll}
                    </button>
                  )}
                </div>
              ) : (
                /* Popular tags (initial state) */
                <div className="mt-8">
                  <PopularTags onNavigate={navigateAndClose} />
                </div>
              )}

              <p className="mt-6 text-center text-sm text-dark-400">
                Échap pour fermer
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function PopularTags({
  onNavigate,
}: {
  onNavigate: (href: string) => void;
}) {
  return (
    <div>
      <p className="mb-3 text-sm font-medium text-dark-400">
        {strings.searchPopular}
      </p>
      <div className="flex flex-wrap gap-2">
        {POPULAR_TAGS.map((tag) => (
          <button
            key={tag.label}
            onClick={() => onNavigate(tag.href)}
            className="rounded-full bg-dark-700 px-4 py-2 text-sm text-white transition-colors hover:bg-yellow-electric hover:text-dark-900 cursor-pointer"
          >
            {tag.label}
          </button>
        ))}
      </div>
    </div>
  );
}
