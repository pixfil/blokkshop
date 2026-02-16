"use client";

import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Form from "next/form";
import { useSearchParams } from "next/navigation";
import { useState, useRef, useEffect } from "react";

export function SearchOverlay({ isSolid = true }: { isSolid?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Desktop: icon only. Mobile: icon only (overlay opens fullscreen) */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Rechercher"
        className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-md transition-colors ${
          isSolid
            ? "text-dark-900 hover:text-yellow-electric"
            : "text-white hover:text-yellow-electric"
        }`}
      >
        <MagnifyingGlassIcon className="h-5" />
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-dark-900/95 backdrop-blur-md">
          <div className="flex items-center justify-end p-4">
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Fermer la recherche"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-dark-700 text-white"
            >
              <XMarkIcon className="h-6" />
            </button>
          </div>
          <div className="flex flex-1 items-start justify-center px-6 pt-20">
            <Form
              action="/catalogue"
              onSubmit={() => setIsOpen(false)}
              className="w-full max-w-xl"
            >
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  name="q"
                  placeholder="Rechercher des produits..."
                  autoComplete="off"
                  defaultValue={searchParams?.get("q") || ""}
                  className="w-full rounded border-2 border-yellow-electric bg-dark-800 px-6 py-4 text-lg text-white placeholder:text-dark-400"
                />
                <button
                  type="submit"
                  className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <MagnifyingGlassIcon className="h-6 text-yellow-electric" />
                </button>
              </div>
              <p className="mt-4 text-center text-sm text-dark-400">
                Appuyez sur Entrée pour rechercher ou Échap pour fermer
              </p>
            </Form>
          </div>
        </div>
      ) : null}
    </>
  );
}
