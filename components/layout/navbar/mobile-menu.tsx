"use client";

import { Dialog, Transition } from "@headlessui/react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Fragment, useEffect, useState } from "react";
import Form from "next/form";

import { Bars3Icon, XMarkIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Menu } from "lib/shopify/types";

export default function MobileMenu({
  menu,
  isSolid = true,
}: {
  menu: Menu[];
  isSolid?: boolean;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const openMobileMenu = () => setIsOpen(true);
  const closeMobileMenu = () => setIsOpen(false);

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
            <Dialog.Panel className="fixed bottom-0 left-0 right-0 top-0 flex h-full w-full flex-col bg-dark-900 pb-6">
              <div className="p-4">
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
                {menu.length ? (
                  <ul className="flex w-full flex-col">
                    {menu.map((item: Menu) => (
                      <li
                        className="py-2 text-xl text-white transition-colors hover:text-yellow-electric"
                        key={item.title}
                      >
                        <Link
                          href={item.path}
                          prefetch={true}
                          onClick={closeMobileMenu}
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {/* Info pages */}
                <div className="mt-6 border-t border-dark-700 pt-6">
                  <p className="mb-3 font-mono text-xs uppercase tracking-widest text-dark-400">
                    Informations
                  </p>
                  <ul className="flex w-full flex-col">
                    {[
                      { title: "À propos", path: "/about" },
                      { title: "Livraison & Retours", path: "/livraison" },
                      { title: "FAQ", path: "/faq" },
                      { title: "Certifications", path: "/certifications" },
                    ].map((item) => (
                      <li
                        className="py-2 text-lg text-dark-300 transition-colors hover:text-yellow-electric"
                        key={item.path}
                      >
                        <Link href={item.path} onClick={closeMobileMenu}>
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
}
