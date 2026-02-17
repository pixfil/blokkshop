"use client";

import { ArrowRightIcon, PlusIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { addItem } from "components/cart/actions";
import { showCartToast } from "components/cart/cart-toast";
import { Product, ProductVariant } from "lib/shopify/types";
import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useCart } from "./cart-context";

function SubmitButton({
  availableForSale,
  selectedVariantId,
}: {
  availableForSale: boolean;
  selectedVariantId: string | undefined;
}) {
  const { pending } = useFormStatus();
  const buttonClasses =
    "group relative flex w-full items-center justify-center rounded bg-yellow-electric p-4 font-medium tracking-wide text-dark-900 transition-all";
  const disabledClasses = "cursor-not-allowed opacity-60";

  if (!availableForSale) {
    return (
      <button disabled className={clsx(buttonClasses, disabledClasses)}>
        Rupture de stock
      </button>
    );
  }

  if (!selectedVariantId) {
    return (
      <button
        aria-label="Veuillez sélectionner une option"
        disabled
        className={clsx(buttonClasses, disabledClasses)}
      >
        <div className="absolute left-0 ml-4">
          <PlusIcon className="h-5" />
        </div>
        Ajouter au panier
      </button>
    );
  }

  return (
    <button
      aria-label="Ajouter au panier"
      disabled={pending}
      className={clsx(buttonClasses, "cursor-pointer hover:brightness-105 disabled:opacity-80")}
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

export function AddToCart({ product }: { product: Product }) {
  const { variants, availableForSale } = product;
  const { addCartItem } = useCart();
  const searchParams = useSearchParams();
  const [message, formAction] = useActionState(addItem, null);

  const variant = variants.find((variant: ProductVariant) =>
    variant.selectedOptions.every(
      (option) => option.value === searchParams.get(option.name.toLowerCase()),
    ),
  );
  const defaultVariantId = variants.length === 1 ? variants[0]?.id : undefined;
  const selectedVariantId = variant?.id || defaultVariantId;
  const addItemAction = formAction.bind(null, selectedVariantId);
  const finalVariant = variants.find(
    (variant) => variant.id === selectedVariantId,
  )!;

  return (
    <form
      action={async () => {
        addCartItem(finalVariant, product);
        addItemAction();
        showCartToast(product.title);
      }}
    >
      <SubmitButton
        availableForSale={availableForSale}
        selectedVariantId={selectedVariantId}
      />
      <p aria-live="polite" className="sr-only" role="status">
        {message}
      </p>
    </form>
  );
}
