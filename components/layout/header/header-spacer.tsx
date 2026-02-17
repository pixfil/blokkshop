"use client";

import { usePathname } from "next/navigation";

const HERO_PAGES = ["/", "/about", "/certifications", "/livraison", "/faq", "/contact", "/blog"];

export function HeaderSpacer() {
  const pathname = usePathname();
  if (HERO_PAGES.includes(pathname) || pathname.startsWith("/blog/")) return null;
  return <div className="h-[120px]" />;
}
