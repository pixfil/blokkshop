"use client";

import Image from "next/image";
import Link from "next/link";
import Price from "components/price";
import { useDragScroll } from "lib/hooks/use-drag-scroll";
import clsx from "clsx";

type CarouselProduct = {
  handle: string;
  title: string;
  featuredImage?: { url: string; altText?: string };
  priceRange: {
    maxVariantPrice: { amount: string; currencyCode: string };
    minVariantPrice: { amount: string; currencyCode: string };
  };
  availableForSale: boolean;
};

export function ProductCarousel({
  products,
}: {
  products: CarouselProduct[];
}) {
  const { ref: scrollRef, isDragging, handlers } = useDragScroll<HTMLDivElement>();

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.6;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      {/* Navigation arrows */}
      <button
        onClick={() => scroll("left")}
        className="absolute -top-14 right-16 z-10 flex h-10 w-10 items-center justify-center border border-dark-200 text-dark-500 transition-colors hover:border-dark-900 hover:text-dark-900 md:-top-16"
        aria-label="Precedent"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="h-5 w-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5 8.25 12l7.5-7.5"
          />
        </svg>
      </button>
      <button
        onClick={() => scroll("right")}
        className="absolute -top-14 right-4 z-10 flex h-10 w-10 items-center justify-center border border-dark-200 text-dark-500 transition-colors hover:border-dark-900 hover:text-dark-900 md:-top-16"
        aria-label="Suivant"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="h-5 w-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m8.25 4.5 7.5 7.5-7.5 7.5"
          />
        </svg>
      </button>

      {/* Scrollable container */}
      <div
        ref={scrollRef}
        {...handlers}
        className={clsx(
          "flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-6 pb-4 scrollbar-hide md:gap-6",
          isDragging ? "cursor-grabbing [&_a]:pointer-events-none" : "cursor-grab",
        )}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {products.map((product) => (
          <Link
            key={product.handle}
            href={`/product/${product.handle}`}
            className="group w-[260px] flex-none snap-start sm:w-[300px] md:w-[320px]"
          >
            {/* Product image */}
            <div className="relative aspect-square overflow-hidden bg-neutral-100">
              {product.featuredImage?.url ? (
                <Image
                  src={product.featuredImage.url}
                  alt={product.featuredImage.altText || product.title}
                  fill
                  sizes="320px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-dark-100">
                  <span className="text-dark-400">Image</span>
                </div>
              )}
              {/* Availability badge */}
              {product.availableForSale ? (
                <span className="absolute right-3 top-3 bg-yellow-electric px-2.5 py-1 text-xs font-bold text-dark-900">
                  En stock
                </span>
              ) : (
                <span className="absolute right-3 top-3 bg-dark-900 px-2.5 py-1 text-xs font-bold text-white">
                  Rupture
                </span>
              )}
            </div>
            {/* Product info */}
            <div className="mt-3">
              <h3 className="text-sm font-medium text-dark-900 group-hover:text-dark-600">
                {product.title}
              </h3>
              <Price
                className="mt-1 text-sm font-bold text-dark-900"
                amount={product.priceRange.minVariantPrice.amount}
                currencyCode={product.priceRange.minVariantPrice.currencyCode}
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
