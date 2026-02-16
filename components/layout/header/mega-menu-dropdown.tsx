"use client";

import { Collection } from "lib/shopify/types";
import Link from "next/link";

const PLACEHOLDER_CATEGORIES = [
  {
    title: "Rigging",
    handle: "rigging",
    path: "/catalogue",
    img: "/images/hero/fond-rigging-01.jpg",
  },
  {
    title: "Levage",
    handle: "levage",
    path: "/catalogue",
    img: "/images/hero/fond-rigging-02.jpg",
  },
  {
    title: "Scène",
    handle: "scene",
    path: "/catalogue",
    img: "/images/hero/fond-rigging-03.jpg",
  },
];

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

  // Pick 3 featured categories: real collections if available, otherwise placeholders
  const featured =
    filtered.length >= 3
      ? filtered.slice(0, 3).map((c) => ({
          title: c.title,
          handle: c.handle,
          path: c.path,
          img: c.image?.url || "/images/hero/fond-rigging-01.jpg",
        }))
      : PLACEHOLDER_CATEGORIES;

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
                        href="/catalogue"
                        className="text-sm text-dark-600 transition-colors hover:text-dark-900 hover:underline"
                      >
                        Tous les produits
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/catalogue"
                        className="text-sm text-dark-600 transition-colors hover:text-dark-900 hover:underline"
                      >
                        Nouveautés
                      </Link>
                    </li>
                  </>
                )}
              </ul>
              <Link
                href="/catalogue"
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-dark-900 underline underline-offset-4 hover:text-yellow-electric"
              >
                Voir tout le catalogue &rarr;
              </Link>
            </div>

            {/* Right: 3 featured category cards with images */}
            <div className="hidden gap-4 lg:flex">
              {featured.map((cat) => (
                <Link
                  key={cat.handle}
                  href={cat.path}
                  prefetch={true}
                  className="group relative w-40 overflow-hidden rounded"
                >
                  <div className="aspect-[3/4] w-full">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                      style={{ backgroundImage: `url('${cat.img}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-dark-900/20 to-transparent" />
                  </div>
                  <span className="absolute bottom-3 left-3 right-3 font-heading text-xs font-bold uppercase tracking-wider text-white group-hover:text-yellow-electric transition-colors">
                    {cat.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
