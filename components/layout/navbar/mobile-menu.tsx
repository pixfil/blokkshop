"use client";

import { Dialog, Transition } from "@headlessui/react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Fragment, useEffect, useState } from "react";
import Form from "next/form";
import clsx from "clsx";

import {
  Bars3Icon,
  XMarkIcon,
  MagnifyingGlassIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import type { Collection, Menu } from "lib/shopify/types";

const TABS = [
  { id: "menu", label: "Menu" },
  { id: "produits", label: "Produits" },
] as const;

type Tab = (typeof TABS)[number]["id"];

// Mirror of desktop NAV_LINKS
const NAV_SECTIONS = [
  {
    title: "Shop",
    links: [{ title: "Tout le catalogue", path: "/catalogue" }],
  },
  {
    title: "Notre Histoire",
    links: [
      { title: "À propos", path: "/about" },
      { title: "Presse", path: "/#presse" },
      { title: "Contact", path: "/contact" },
    ],
  },
  {
    title: "Aide & Info",
    links: [
      { title: "Livraison", path: "/livraison" },
      { title: "FAQ", path: "/faq" },
      { title: "Certifications", path: "/certifications" },
    ],
  },
  {
    title: "Les Actus",
    links: [{ title: "Blog", path: "/blog" }],
  },
];

export default function MobileMenu({
  menu,
  collections,
  isSolid = true,
}: {
  menu: Menu[];
  collections: Collection[];
  isSolid?: boolean;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("menu");
  const openMobileMenu = () => setIsOpen(true);
  const closeMobileMenu = () => setIsOpen(false);

  // Filter out "Tous" empty-handle collection
  const filteredCollections = collections.filter((c) => c.handle !== "");

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname, searchParams]);

  return (
    <>
      <button
        onClick={openMobileMenu}
        aria-label="Ouvrir le menu"
        className={`flex h-11 w-11 items-center justify-center rounded-md transition-colors md:hidden ${
          isSolid
            ? "text-dark-900 hover:text-yellow-electric"
            : "text-white hover:text-yellow-electric"
        }`}
      >
        <Bars3Icon className="h-5" />
      </button>
      <Transition show={isOpen}>
        <Dialog onClose={closeMobileMenu} className="relative z-50">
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
            enterFrom="translate-x-[-100%]"
            enterTo="translate-x-0"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-[-100%]"
          >
            <Dialog.Panel className="fixed bottom-0 left-0 right-0 top-0 flex h-full w-full flex-col bg-dark-900">
              {/* Header: close + search */}
              <div className="shrink-0 p-4 pb-0">
                <button
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-md border border-dark-700 text-white transition-colors"
                  onClick={closeMobileMenu}
                  aria-label="Fermer le menu"
                >
                  <XMarkIcon className="h-6" />
                </button>

                <div className="mb-4 w-full">
                  <Form
                    action="/catalogue"
                    onSubmit={closeMobileMenu}
                    className="relative w-full"
                  >
                    <input
                      type="text"
                      name="q"
                      placeholder="Rechercher..."
                      autoComplete="off"
                      defaultValue={searchParams?.get("q") || ""}
                      className="w-full border-b border-dark-600 bg-transparent px-0 py-2 text-sm text-white placeholder:text-dark-500 focus:border-yellow-electric focus:outline-none"
                    />
                    <div className="absolute right-0 top-0 flex h-full items-center">
                      <MagnifyingGlassIcon className="h-4 text-dark-500" />
                    </div>
                  </Form>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-dark-700">
                  {TABS.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={clsx(
                        "flex-1 cursor-pointer py-3 text-center text-sm font-bold uppercase tracking-wider transition-colors",
                        activeTab === tab.id
                          ? "border-b-2 border-yellow-electric text-yellow-electric"
                          : "text-dark-400 hover:text-white",
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable content */}
              <div className="flex-1 overflow-y-auto p-4">
                {activeTab === "menu" ? (
                  /* ===== TAB MENU ===== */
                  <div className="space-y-6">
                    {NAV_SECTIONS.map((section) => (
                      <div key={section.title}>
                        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-dark-500">
                          {section.title}
                        </p>
                        <ul>
                          {section.links.map((link) => (
                            <li key={link.path}>
                              <Link
                                href={link.path}
                                prefetch={true}
                                onClick={closeMobileMenu}
                                className="flex items-center justify-between py-2.5 text-lg text-white transition-colors hover:text-yellow-electric"
                              >
                                {link.title}
                                <ChevronRightIcon className="h-4 w-4 text-dark-600" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* ===== TAB PRODUITS ===== */
                  <div>
                    {/* CTA voir tout */}
                    <Link
                      href="/catalogue"
                      onClick={closeMobileMenu}
                      className="mb-4 flex items-center justify-between rounded bg-yellow-electric px-4 py-3 font-bold uppercase tracking-wider text-dark-900 transition-colors hover:bg-yellow-400"
                    >
                      Tous les produits
                      <ChevronRightIcon className="h-4 w-4" />
                    </Link>

                    {/* Collections */}
                    {filteredCollections.length > 0 ? (
                      <>
                        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-dark-500">
                          Catégories
                        </p>
                        <ul>
                          {filteredCollections.map((collection) => (
                            <li key={collection.handle}>
                              <Link
                                href={collection.path}
                                prefetch={true}
                                onClick={closeMobileMenu}
                                className="flex items-center justify-between py-2.5 text-lg text-white transition-colors hover:text-yellow-electric"
                              >
                                {collection.title}
                                <ChevronRightIcon className="h-4 w-4 text-dark-600" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      /* Fallback sans Shopify */
                      <>
                        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-dark-500">
                          Catégories
                        </p>
                        <ul>
                          {[
                            { title: "Rigging", path: "/catalogue/rigging" },
                            { title: "Levage", path: "/catalogue/levage" },
                            { title: "Scène", path: "/catalogue/scene" },
                            { title: "Accessoires", path: "/catalogue/accessoires" },
                          ].map((item) => (
                            <li key={item.path}>
                              <Link
                                href={item.path}
                                onClick={closeMobileMenu}
                                className="flex items-center justify-between py-2.5 text-lg text-white transition-colors hover:text-yellow-electric"
                              >
                                {item.title}
                                <ChevronRightIcon className="h-4 w-4 text-dark-600" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="shrink-0 border-t border-dark-700 p-4">
                <p className="text-center text-xs text-dark-500">
                  EUR € | Français
                </p>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
}
