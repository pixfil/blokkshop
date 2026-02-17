"use client";

import clsx from "clsx";
import { Dialog, Transition } from "@headlessui/react";
import { ShoppingCartIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { CartRecommendations } from "components/cart/cart-recommendations";
import Price from "components/price";
import { DEFAULT_OPTION } from "lib/constants";
import type { Product } from "lib/shopify/types";
import { createUrl } from "lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { createCartAndSetCookie, redirectToCheckout } from "./actions";
import { useCart } from "./cart-context";
import { CartNoteInput } from "./cart-note";
import { DeleteItemButton } from "./delete-item-button";
import { EditItemQuantityButton } from "./edit-item-quantity-button";
import OpenCart from "./open-cart";

type MerchandiseSearchParams = {
  [key: string]: string;
};

export default function CartModal({
  isSolid = true,
  products = [],
}: {
  isSolid?: boolean;
  products?: Product[];
}) {
  const { cart, updateCartItem } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const quantityRef = useRef(cart?.totalQuantity);
  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const hasItems = cart && cart.lines.length > 0;

  useEffect(() => {
    if (!cart) {
      createCartAndSetCookie();
    }
  }, [cart]);

  useEffect(() => {
    if (cart?.totalQuantity) {
      quantityRef.current = cart.totalQuantity;
    }
  }, [cart?.totalQuantity]);

  return (
    <>
      <button aria-label="Ouvrir le panier" className="cursor-pointer" onClick={openCart}>
        <OpenCart quantity={cart?.totalQuantity} isSolid={isSolid} />
      </button>
      <Transition show={isOpen}>
        <Dialog onClose={closeCart} className="relative z-50">
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="opacity-0 backdrop-blur-none"
            enterTo="opacity-100 backdrop-blur-[.5px]"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="opacity-100 backdrop-blur-[.5px]"
            leaveTo="opacity-0 backdrop-blur-none"
          >
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          </Transition.Child>
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="translate-x-full"
            enterTo="translate-x-0"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
          >
            <Dialog.Panel
              className={clsx(
                "fixed bottom-0 right-0 top-0 z-10 flex h-full w-full flex-col border-l py-6 pl-6 pr-8 md:w-[520px]",
                hasItems
                  ? "border-neutral-200 bg-white text-dark-900"
                  : "border-dark-900/10 bg-gradient-to-b from-[#FFFA63] to-[#FEE702] text-dark-900",
              )}
            >

              {/* Header */}
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold uppercase tracking-wide">
                  Votre panier{" "}
                  {hasItems && (
                    <span className="text-base font-normal">({cart.totalQuantity})</span>
                  )}
                </p>
                <button
                  aria-label="Fermer le panier"
                  onClick={closeCart}
                  className="cursor-pointer p-1 text-dark-900/60 transition-colors hover:text-dark-900"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              {/* Empty state */}
              {!hasItems ? (
                <div className="flex h-full flex-col items-center justify-center overflow-hidden">
                  <ShoppingCartIcon className="h-16 text-dark-900" />
                  <p className="mt-6 text-center text-2xl font-bold">
                    Votre panier est vide.
                  </p>
                  <p className="mt-2 text-center text-sm text-dark-900/60">
                    Découvrez notre sélection de matériel professionnel.
                  </p>
                  <Link
                    href="/catalogue"
                    onClick={closeCart}
                    className="mt-8 block w-full rounded bg-white px-8 py-4 text-center text-sm font-bold uppercase tracking-wide text-dark-900 shadow-sm transition-all hover:shadow-md"
                  >
                    Faire mon shopping
                  </Link>
                  <Link
                    href="/about"
                    onClick={closeCart}
                    className="mt-4 text-sm text-dark-900/60 underline underline-offset-4 transition-colors hover:text-dark-900"
                  >
                    À propos de Rigging Shop
                  </Link>
                </div>
              ) : (
                /* Filled state */
                <div className="flex h-full flex-col overflow-hidden">
                  {/* Cart items — scrollable */}
                  <ul className="grow overflow-auto py-4 pr-2">
                    {cart.lines
                      .sort((a, b) =>
                        a.merchandise.product.title.localeCompare(
                          b.merchandise.product.title,
                        ),
                      )
                      .map((item, i) => {
                        const merchandiseSearchParams =
                          {} as MerchandiseSearchParams;

                        item.merchandise.selectedOptions.forEach(
                          ({ name, value }) => {
                            if (value !== DEFAULT_OPTION) {
                              merchandiseSearchParams[name.toLowerCase()] =
                                value;
                            }
                          },
                        );

                        const merchandiseUrl = createUrl(
                          `/product/${item.merchandise.product.handle}`,
                          new URLSearchParams(merchandiseSearchParams),
                        );

                        return (
                          <li
                            key={i}
                            className="flex w-full flex-col border-b border-neutral-200"
                          >
                            <div className="relative flex w-full flex-row justify-between px-1 py-4">
                              <div className="absolute z-40 -ml-1 -mt-2">
                                <DeleteItemButton
                                  item={item}
                                  optimisticUpdate={updateCartItem}
                                />
                              </div>
                              <div className="flex flex-row">
                                <div className="relative h-16 w-16 overflow-hidden rounded-md border border-neutral-200 bg-neutral-50">
                                  <Image
                                    className="h-full w-full object-cover"
                                    width={64}
                                    height={64}
                                    alt={
                                      item.merchandise.product.featuredImage
                                        .altText ||
                                      item.merchandise.product.title
                                    }
                                    src={
                                      item.merchandise.product.featuredImage.url
                                    }
                                  />
                                </div>
                                <Link
                                  href={merchandiseUrl}
                                  onClick={closeCart}
                                  className="z-30 ml-3 flex flex-row space-x-4"
                                >
                                  <div className="flex flex-1 flex-col text-base">
                                    <span className="font-medium leading-tight">
                                      {item.merchandise.product.title}
                                    </span>
                                    {item.merchandise.title !==
                                    DEFAULT_OPTION ? (
                                      <p className="text-sm text-neutral-500">
                                        {item.merchandise.title}
                                      </p>
                                    ) : null}
                                  </div>
                                </Link>
                              </div>
                              <div className="flex h-16 flex-col justify-between">
                                <Price
                                  className="flex justify-end space-y-2 text-right text-sm font-semibold"
                                  amount={item.cost.totalAmount.amount}
                                  currencyCode={
                                    item.cost.totalAmount.currencyCode
                                  }
                                />
                                <div className="ml-auto flex h-9 flex-row items-center rounded-full border border-neutral-200">
                                  <EditItemQuantityButton
                                    item={item}
                                    type="minus"
                                    optimisticUpdate={updateCartItem}
                                  />
                                  <p className="w-6 text-center">
                                    <span className="w-full text-sm">
                                      {item.quantity}
                                    </span>
                                  </p>
                                  <EditItemQuantityButton
                                    item={item}
                                    type="plus"
                                    optimisticUpdate={updateCartItem}
                                  />
                                </div>
                              </div>
                            </div>
                          </li>
                        );
                      })}

                    {/* Recommendations */}
                    {products.length > 0 && (
                      <CartRecommendations
                        products={products}
                        cart={cart}
                        onNavigate={closeCart}
                      />
                    )}
                  </ul>

                  {/* Footer — fixed at bottom */}
                  <div className="shrink-0 border-t border-neutral-200 pt-4">
                    <CartNoteInput initialNote={cart.note} />
                    <div className="mb-1 mt-3 flex items-center justify-between">
                      <p className="text-base font-bold uppercase">Sous-total :</p>
                      <Price
                        className="text-base font-bold"
                        amount={cart.cost.totalAmount.amount}
                        currencyCode={cart.cost.totalAmount.currencyCode}
                      />
                    </div>
                    <p className="mb-4 text-xs text-neutral-500">
                      Taxe incluse, frais de livraison calculés au paiement.
                    </p>
                    <form action={redirectToCheckout}>
                      <CheckoutButton />
                    </form>
                  </div>
                </div>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
}

function CheckoutButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className="block w-full cursor-pointer rounded bg-dark-900 p-3.5 text-center text-sm font-bold uppercase tracking-wide text-white hover:opacity-90 disabled:cursor-wait"
      type="submit"
      disabled={pending}
    >
      {pending ? (
        <svg className="h-5 w-5 animate-spin text-white" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : "Paiement"}
    </button>
  );
}
