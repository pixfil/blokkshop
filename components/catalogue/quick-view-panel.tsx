"use client";

import { ArrowRightIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { addItem } from "components/cart/actions";
import { useCart } from "components/cart/cart-context";
import { showCartToast } from "components/cart/cart-toast";
import Price from "components/price";
import { Product, ProductVariant } from "lib/shopify/types";
import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";

const OPTION_NAME_FR: Record<string, string> = {
  Color: "Couleur",
  Colour: "Couleur",
  Size: "Taille",
  Material: "Matériau",
  Length: "Longueur",
  Weight: "Poids",
  Style: "Style",
};
import { useFormStatus } from "react-dom";

function AddToCartButton() {
  const { pending } = useFormStatus();

  return (
    <button
      aria-label="Ajouter au panier"
      disabled={pending}
      className="group relative flex w-full cursor-pointer items-center justify-center rounded bg-yellow-electric p-4 font-medium tracking-wide text-dark-900 transition-all hover:brightness-105 disabled:opacity-80"
    >
      {pending ? (
        <span className="flex items-center gap-1">
          <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-dark-900 [animation-delay:-0.3s] [animation-duration:0.6s]" />
          <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-dark-900 [animation-delay:-0.15s] [animation-duration:0.6s]" />
          <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-dark-900 [animation-duration:0.6s]" />
        </span>
      ) : (
        <>
          <div className="absolute left-0 ml-4">
            <PlusIcon className="h-5" />
          </div>
          Ajouter au panier
          <ArrowRightIcon className="ml-2 h-4 w-4 translate-x-0 opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100" />
        </>
      )}
    </button>
  );
}

type Combination = {
  id: string;
  availableForSale: boolean;
  [key: string]: string | boolean;
};

export function QuickViewPanel({
  product,
  onClose,
  triangleOffset,
}: {
  product: Product;
  onClose: () => void;
  triangleOffset?: number;
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const { addCartItem } = useCart();
  const [message, formAction] = useActionState(addItem, null);

  // Build combinations from variants
  const combinations: Combination[] = product.variants.map((variant) => ({
    id: variant.id,
    availableForSale: variant.availableForSale,
    ...variant.selectedOptions.reduce(
      (acc, option) => ({ ...acc, [option.name.toLowerCase()]: option.value }),
      {},
    ),
  }));

  // Derive selected variant from local state
  const selectedVariant = product.variants.find((variant: ProductVariant) =>
    variant.selectedOptions.every(
      (option) => selectedOptions[option.name.toLowerCase()] === option.value,
    ),
  );
  const defaultVariantId = product.variants.length === 1 ? product.variants[0]?.id : undefined;
  const selectedVariantId = selectedVariant?.id || defaultVariantId;

  const hasNoOptionsOrJustOneOption =
    !product.options.length ||
    (product.options.length === 1 && product.options[0]?.values.length === 1);

  // Animate in on mount
  useEffect(() => {
    requestAnimationFrame(() => setIsOpen(true));
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const images = product.images.length > 0 ? product.images : product.featuredImage ? [product.featuredImage] : [];

  return (
    <div className="col-span-full relative" ref={panelRef}>
      {/* Triangle pointer */}
      <div
        className="absolute -top-2 z-10 h-0 w-0 border-x-8 border-b-8 border-x-transparent border-b-neutral-200"
        style={{ left: triangleOffset ? `${triangleOffset}px` : "50%" }}
      />

      {/* Panel */}
      <div
        className={clsx(
          "overflow-hidden border border-neutral-200 bg-white transition-all duration-300 ease-out",
          isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="flex flex-col gap-6 p-6 md:flex-row">
          {/* Left: Images */}
          <div className="flex flex-col gap-3 md:w-2/5">
            {/* Main image */}
            <div className="relative aspect-square w-full overflow-hidden border border-neutral-100 bg-white">
              {images[selectedImage] ? (
                <Image
                  src={images[selectedImage]!.url}
                  alt={images[selectedImage]!.altText || product.title}
                  fill
                  className="object-contain"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-neutral-400">
                  Pas d&apos;image
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {images.slice(0, 5).map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={clsx(
                      "relative h-16 w-16 flex-none cursor-pointer overflow-hidden border",
                      idx === selectedImage
                        ? "border-dark-900"
                        : "border-neutral-200 hover:border-neutral-400",
                    )}
                  >
                    <Image
                      src={img.url}
                      alt={img.altText || `${product.title} ${idx + 1}`}
                      fill
                      className="object-contain"
                      sizes="64px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product info */}
          <div className="flex flex-1 flex-col">
            {/* Close button */}
            <button
              onClick={onClose}
              className="mb-2 cursor-pointer self-end p-2 text-neutral-500 transition-colors hover:text-dark-900"
              aria-label="Fermer"
            >
              <XMarkIcon className="h-10 w-10" />
            </button>

            {/* Title */}
            <h3 className="mb-2 text-lg font-bold text-dark-900">
              {product.title}
            </h3>

            {/* Price */}
            <div className="mb-4">
              <Price
                className="inline-block bg-yellow-electric px-3 py-1 text-sm font-bold text-dark-900"
                amount={product.priceRange.minVariantPrice.amount}
                currencyCode={product.priceRange.minVariantPrice.currencyCode}
                suffix="HT"
              />
            </div>

            {/* Variant selector (local state — does not touch the URL) */}
            {!hasNoOptionsOrJustOneOption && (
              <div className="mb-4">
                {product.options.map((option) => (
                  <dl key={option.id} className="mb-4">
                    <dt className="mb-2 text-sm uppercase tracking-wide">{OPTION_NAME_FR[option.name] || option.name}</dt>
                    <dd className="flex flex-wrap gap-2">
                      {option.values.map((value) => {
                        const optionNameLC = option.name.toLowerCase();
                        const optionParams: Record<string, string> = {
                          ...selectedOptions,
                          [optionNameLC]: value,
                        };
                        const filtered = Object.entries(optionParams).filter(
                          ([key, val]) =>
                            product.options.find(
                              (o) => o.name.toLowerCase() === key && o.values.includes(val),
                            ),
                        );
                        const isAvailableForSale = combinations.some((combination) =>
                          filtered.every(
                            ([key, val]) =>
                              combination[key] === val && combination.availableForSale,
                          ),
                        );
                        const isActive = selectedOptions[optionNameLC] === value;

                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() =>
                              setSelectedOptions((prev) => ({ ...prev, [optionNameLC]: value }))
                            }
                            aria-disabled={!isAvailableForSale}
                            disabled={!isAvailableForSale}
                            title={`${option.name} ${value}${!isAvailableForSale ? " (Rupture de stock)" : ""}`}
                            className={clsx(
                              "flex min-w-[48px] cursor-pointer items-center justify-center rounded border px-2 py-1 text-sm",
                              {
                                "cursor-default border-yellow-electric bg-yellow-electric font-bold text-dark-900": isActive,
                                "bg-neutral-100 ring-1 ring-transparent transition duration-300 ease-in-out hover:ring-yellow-electric":
                                  !isActive && isAvailableForSale,
                                "relative z-10 cursor-not-allowed overflow-hidden bg-neutral-100 text-neutral-500 ring-1 ring-neutral-300 before:absolute before:inset-x-0 before:-z-10 before:h-px before:-rotate-45 before:bg-neutral-300 before:transition-transform":
                                  !isAvailableForSale,
                              },
                            )}
                          >
                            {value}
                          </button>
                        );
                      })}
                    </dd>
                  </dl>
                ))}
              </div>
            )}

            {/* Add to cart (local state — uses selectedVariantId directly) */}
            <div className="mb-4">
              {!product.availableForSale ? (
                <button
                  disabled
                  className="relative flex w-full cursor-not-allowed items-center justify-center rounded bg-yellow-electric p-4 tracking-wide text-dark-900 opacity-60"
                >
                  Rupture de stock
                </button>
              ) : !selectedVariantId ? (
                <button
                  disabled
                  className="relative flex w-full cursor-not-allowed items-center justify-center rounded bg-yellow-electric p-4 tracking-wide text-dark-900 opacity-60"
                >
                  <div className="absolute left-0 ml-4">
                    <PlusIcon className="h-5" />
                  </div>
                  Ajouter au panier
                </button>
              ) : (
                <form
                  action={async () => {
                    const finalVariant = product.variants.find((v) => v.id === selectedVariantId)!;
                    addCartItem(finalVariant, product);
                    formAction(selectedVariantId);
                    showCartToast(product.title);
                  }}
                >
                  <AddToCartButton />
                  <p aria-live="polite" className="sr-only" role="status">
                    {message}
                  </p>
                </form>
              )}
            </div>

            {/* Details link */}
            <Link
              href={`/product/${product.handle}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-dark-900 underline underline-offset-4 transition-colors hover:text-yellow-electric"
            >
              Voir les détails
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
