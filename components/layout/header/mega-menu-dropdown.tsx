"use client";

import { Collection } from "lib/shopify/types";
import Link from "next/link";

export function MegaMenuDropdown({
  collections,
  isVisible,
  onMouseEnter,
  onMouseLeave,
}: {
  collections: Collection[];
  isVisible: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  // Filter out the "Tous" / "All" collection
  const filtered = collections.filter((c) => c.handle !== "");

  if (!isVisible) return null;

  return (
    <div
      className="absolute left-0 right-0 top-full z-50"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="border-t-2 border-yellow-electric bg-white shadow-lg">
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
          <div className="flex gap-12">
            {/* Left: collection links in 2 columns */}
            <div className="flex-1">
              <h3 className="mb-1 font-heading text-lg font-bold text-dark-900">
                Shop
              </h3>
              <p className="mb-4 text-sm text-dark-500">
                Parcourez nos catégories de matériel professionnel
              </p>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-3">
                {filtered.length > 0 ? (
                  filtered.map((collection) => (
                    <li key={collection.handle}>
                      <Link
                        href={collection.path}
                        prefetch={true}
                        className="text-sm text-dark-600 transition-colors hover:text-dark-900 hover:underline"
                      >
                        {collection.title}
                      </Link>
                    </li>
                  ))
                ) : (
                  <>
                    <li>
                      <Link
                        href="/search"
                        className="text-sm text-dark-600 transition-colors hover:text-dark-900 hover:underline"
                      >
                        Tous les produits
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/search"
                        className="text-sm text-dark-600 transition-colors hover:text-dark-900 hover:underline"
                      >
                        Nouveautés
                      </Link>
                    </li>
                  </>
                )}
              </ul>
              <Link
                href="/search"
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-dark-900 underline underline-offset-4 hover:text-yellow-electric"
              >
                Voir tout le catalogue &rarr;
              </Link>
            </div>

            {/* Right: 3 placeholder images */}
            <div className="hidden gap-4 lg:flex">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-[4/3] w-40 rounded bg-dark-100"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
