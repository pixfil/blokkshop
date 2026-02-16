"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import Price from "components/price";
import type { Cart, Product } from "lib/shopify/types";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export function CartRecommendations({
  products,
  cart,
  onNavigate,
}: {
  products: Product[];
  cart: Cart;
  onNavigate: () => void;
}) {
  const [scrollIndex, setScrollIndex] = useState(0);

  // Filter out products already in cart
  const cartHandles = new Set(cart.lines.map((l) => l.merchandise.product.handle));
  const recommendations = products.filter((p) => !cartHandles.has(p.handle)).slice(0, 8);

  useEffect(() => {
    setScrollIndex(0);
  }, [cart.lines.length]);

  if (recommendations.length === 0) return null;

  const visibleCount = 2;
  const maxIndex = Math.max(0, recommendations.length - visibleCount);
  const canPrev = scrollIndex > 0;
  const canNext = scrollIndex < maxIndex;

  return (
    <div className="border-t border-neutral-200 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-sm font-bold uppercase tracking-wide text-dark-900">
          Vous aimerez aussi
        </h4>
        <div className="flex gap-1">
          <button
            onClick={() => setScrollIndex((i) => Math.max(0, i - 1))}
            disabled={!canPrev}
            className="cursor-pointer rounded p-1 text-dark-900 transition-colors hover:bg-neutral-100 disabled:cursor-default disabled:opacity-30"
            aria-label="Précédent"
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <button
            onClick={() => setScrollIndex((i) => Math.min(maxIndex, i + 1))}
            disabled={!canNext}
            className="cursor-pointer rounded p-1 text-dark-900 transition-colors hover:bg-neutral-100 disabled:cursor-default disabled:opacity-30"
            aria-label="Suivant"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="overflow-hidden">
        <div
          className="flex gap-3 transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${scrollIndex * (50 + 6)}%)` }}
        >
          {recommendations.map((product) => (
            <Link
              key={product.handle}
              href={`/product/${product.handle}`}
              onClick={onNavigate}
              className="group w-[calc(50%-6px)] shrink-0"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded border border-neutral-200 bg-neutral-50">
                {product.featuredImage?.url ? (
                  <Image
                    src={product.featuredImage.url}
                    alt={product.featuredImage.altText || product.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="200px"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-neutral-400">
                    Pas d&apos;image
                  </div>
                )}
              </div>
              <p className="mt-1.5 truncate text-xs font-medium text-dark-900">
                {product.title}
              </p>
              <Price
                className="text-xs text-neutral-600"
                amount={product.priceRange.minVariantPrice.amount}
                currencyCode={product.priceRange.minVariantPrice.currencyCode}
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
