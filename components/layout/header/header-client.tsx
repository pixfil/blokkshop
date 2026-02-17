"use client";

import { useEffect, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { Collection, Menu, Product } from "lib/shopify/types";
import { SearchOverlay } from "components/layout/header/search-overlay";
import { AnnouncementBar } from "components/layout/header/announcement-bar";
import { MegaMenuDropdown } from "components/layout/header/mega-menu-dropdown";
import { UserIcon } from "@heroicons/react/24/outline";
import CartModal from "components/cart/modal";
import MobileMenu from "components/layout/navbar/mobile-menu";

type NavChild = { title: string; path: string; description: string };

type NavItem = {
  id: string;
  title: string;
  path?: string;
  megaMenu?: boolean;
  children?: NavChild[];
};

const NAV_LINKS: NavItem[] = [
  { id: "shop", title: "Shop", path: "/catalogue", megaMenu: true },
  {
    id: "histoire",
    title: "Notre Histoire",
    children: [
      { title: "À propos", path: "/about", description: "Découvrez notre histoire et nos valeurs" },
      { title: "Presse", path: "/#presse", description: "Ils parlent de nous dans les médias" },
      { title: "Contact", path: "/contact", description: "Contactez notre équipe d'experts" },
    ],
  },
  {
    id: "aide",
    title: "Aide & Info",
    children: [
      {
        title: "Livraison",
        path: "/livraison",
        description: "Délais et tarifs de livraison",
      },
      { title: "FAQ", path: "/faq", description: "Réponses à vos questions fréquentes" },
      {
        title: "Certifications",
        path: "/certifications",
        description: "Nos certifications et normes qualité",
      },
    ],
  },
  { id: "actus", title: "Les Actus", path: "/blog" },
];

export function HeaderClient({
  menu,
  collections,
  accountUrl,
  products = [],
}: {
  menu: Menu[];
  collections: Collection[];
  accountUrl: string;
  products?: Product[];
}) {
  const pathname = usePathname();
  const hasHero = ["/", "/about", "/certifications", "/livraison", "/faq", "/contact", "/blog"].includes(pathname) || pathname.startsWith("/blog/");
  const [scrolled, setScrolled] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [navHovered, setNavHovered] = useState(false);

  const menuOpen = hoveredMenu !== null;
  const isSolid = !hasHero || scrolled || navHovered || menuOpen;

  useEffect(() => {
    if (!hasHero) return;

    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hasHero]);

  const closeMenu = useCallback(() => setHoveredMenu(null), []);

  return (
    <header
      className="fixed left-0 right-0 top-0 z-40"
      onMouseLeave={() => {
        closeMenu();
        setNavHovered(false);
      }}
    >
      {/* Top bar */}
      <AnnouncementBar />

      {/* Main nav */}
      <nav
        className={`transition-all duration-300 ${
          isSolid ? "bg-white shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-6">
          {/* Logo */}
          <Link href="/" prefetch={true} className="flex-none">
            <span
              className={`font-heading text-2xl font-bold tracking-tight transition-colors duration-300 lg:text-3xl ${
                isSolid ? "text-dark-900" : "text-white"
              }`}
            >
              RIGGING
              <span className="text-yellow-electric">SHOP</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <ul
            className="hidden items-center gap-6 md:flex"
            onMouseEnter={() => setNavHovered(true)}
            onMouseLeave={() => setNavHovered(false)}
          >
            {NAV_LINKS.map((item) => {
              const isActive = hoveredMenu === item.id;
              const hasDropdown = item.megaMenu || !!item.children;

              return (
                <li
                  key={item.id}
                  className=""
                  onMouseEnter={() =>
                    hasDropdown ? setHoveredMenu(item.id) : setHoveredMenu(null)
                  }
                >
                  {item.path ? (
                    <Link
                      href={item.path}
                      prefetch={true}
                      className={`inline-flex items-center gap-1 rounded px-2 py-1 text-sm font-medium uppercase tracking-wider transition-colors hover:bg-yellow-electric hover:text-dark-900 ${
                        isActive
                          ? "bg-yellow-electric text-dark-900"
                          : isSolid
                            ? "text-dark-700"
                            : "text-white/90"
                      }`}
                    >
                      {item.title}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className={`inline-flex items-center gap-1 rounded px-2 py-1 text-sm font-medium uppercase tracking-wider transition-colors hover:bg-yellow-electric hover:text-dark-900 ${
                        isActive
                          ? "bg-yellow-electric text-dark-900"
                          : isSolid
                            ? "text-dark-700"
                            : "text-white/90"
                      }`}
                    >
                      {item.title}
                      <svg
                        className={`h-3 w-3 transition-transform ${isActive ? "rotate-180" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right: search + cart + mobile */}
          <div className="flex flex-none items-center gap-3">
            <Suspense fallback={null}>
              <SearchOverlay isSolid={isSolid} />
            </Suspense>
            <a
              href={accountUrl}
              aria-label="Mon compte"
              className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-yellow-electric hover:text-dark-900 ${
                isSolid ? "text-dark-900" : "text-white"
              }`}
            >
              <UserIcon className="h-5 w-5" />
            </a>
            <CartModal isSolid={isSolid} products={products} />
            <div className="md:hidden">
              <Suspense fallback={null}>
                <MobileMenu menu={menu} collections={collections} isSolid={isSolid} />
              </Suspense>
            </div>
          </div>
        </div>

        {/* Mega menu — Shop (collections) */}
        <MegaMenuDropdown
          collections={collections}
          isVisible={hoveredMenu === "shop"}
          onMouseEnter={() => setHoveredMenu("shop")}
          onMouseLeave={closeMenu}
        />

        {/* Mega menu panels — Notre Histoire / Aide & Info */}
        {NAV_LINKS.filter((item) => item.children && hoveredMenu === item.id).map(
          (item) => (
            <div
              key={item.id}
              className="absolute left-0 right-0 top-full z-50"
              onMouseEnter={() => setHoveredMenu(item.id)}
              onMouseLeave={closeMenu}
            >
              <div className="border-t-2 border-yellow-electric bg-white shadow-lg">
                <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
                  <h3 className="mb-1 font-heading text-lg font-bold text-dark-900">
                    {item.title}
                  </h3>
                  <p className="mb-5 text-sm text-dark-500">
                    {item.id === "histoire"
                      ? "Apprenez-en plus sur Rigging Shop"
                      : "Tout ce qu'il faut savoir avant de commander"}
                  </p>
                  <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
                    {item.children!.map((child) => (
                      <Link
                        key={child.path}
                        href={child.path}
                        prefetch={true}
                        className="group rounded-lg border border-dark-100 p-5 transition-colors hover:border-yellow-electric hover:bg-yellow-electric/5"
                      >
                        <span className="font-heading text-sm font-bold uppercase tracking-wider text-dark-900 group-hover:text-yellow-electric">
                          {child.title}
                        </span>
                        <span className="mt-1 block text-sm text-dark-500">
                          {child.description}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ),
        )}
      </nav>
    </header>
  );
}
