"use client";

import { useEffect, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { Collection, Menu } from "lib/shopify/types";
import { SearchOverlay } from "components/layout/header/search-overlay";
import { AnnouncementBar } from "components/layout/header/announcement-bar";
import { MegaMenuDropdown } from "components/layout/header/mega-menu-dropdown";
import CartModal from "components/cart/modal";
import MobileMenu from "components/layout/navbar/mobile-menu";

const STATIC_LINKS = [
  { title: "Livraison", path: "/livraison" },
  { title: "FAQ", path: "/faq" },
  { title: "Certifications", path: "/certifications" },
];

export function HeaderClient({
  menu,
  collections,
}: {
  menu: Menu[];
  collections: Collection[];
}) {
  const pathname = usePathname();
  const isHomepage = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);

  const isSolid = !isHomepage || scrolled;

  useEffect(() => {
    if (!isHomepage) return;

    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHomepage]);

  const openMega = useCallback(() => setHoveredMenu("catalogue"), []);
  const closeMega = useCallback(() => setHoveredMenu(null), []);

  return (
    <header
      className="fixed left-0 right-0 top-0 z-40"
      onMouseLeave={closeMega}
    >
      {/* Top bar - always dark */}
      <AnnouncementBar />

      {/* Main nav */}
      <nav
        className={`transition-all duration-300 ${
          isSolid
            ? "bg-white shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-6">
          {/* Left: Logo */}
          <Link
            href="/"
            prefetch={true}
            className="flex-none"
          >
            <span
              className={`font-heading text-2xl font-bold tracking-tight lg:text-3xl transition-colors duration-300 ${
                isSolid ? "text-dark-900" : "text-white"
              }`}
            >
              RIGGING
              <span className="text-yellow-electric">SHOP</span>
            </span>
          </Link>

          {/* Center: nav links (desktop) */}
          <ul className="hidden items-center gap-8 md:flex">
            {menu.map((item) => {
              const isCatalogue =
                item.title.toLowerCase() === "shop" ||
                item.title.toLowerCase() === "catalogue" ||
                item.path === "/search";
              return (
                <li
                  key={item.title}
                  onMouseEnter={isCatalogue ? openMega : closeMega}
                >
                  <Link
                    href={item.path}
                    prefetch={true}
                    className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-yellow-electric ${
                      isSolid ? "text-dark-700" : "text-white/90"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
            {STATIC_LINKS.map((item) => (
              <li key={item.path} onMouseEnter={closeMega}>
                <Link
                  href={item.path}
                  prefetch={true}
                  className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-yellow-electric ${
                    isSolid ? "text-dark-700" : "text-white/90"
                  }`}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right: search + cart + mobile burger */}
          <div className="flex flex-none items-center gap-3">
            <Suspense fallback={null}>
              <SearchOverlay isSolid={isSolid} />
            </Suspense>
            <CartModal isSolid={isSolid} />
            <div className="md:hidden">
              <Suspense fallback={null}>
                <MobileMenu menu={menu} isSolid={isSolid} />
              </Suspense>
            </div>
          </div>
        </div>

        {/* Mega menu dropdown */}
        <MegaMenuDropdown
          collections={collections}
          isVisible={hoveredMenu === "catalogue"}
          onMouseEnter={openMega}
          onMouseLeave={closeMega}
        />
      </nav>
    </header>
  );
}
