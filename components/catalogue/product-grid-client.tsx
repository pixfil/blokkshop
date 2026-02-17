"use client";

import { ProductBadges } from "components/catalogue/product-badges";
import { QuickViewPanel } from "components/catalogue/quick-view-panel";
import { GridTileImage } from "components/grid/tile";
import { Product } from "lib/shopify/types";
import { useCallback, useEffect, useRef, useState } from "react";

function useColumns() {
  const [cols, setCols] = useState(3);

  useEffect(() => {
    function update() {
      const w = window.innerWidth;
      if (w < 640) setCols(1);
      else if (w < 1024) setCols(2);
      else setCols(3);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return cols;
}

export function ProductGridClient({ products }: { products: Product[] }) {
  const [expandedHandle, setExpandedHandle] = useState<string | null>(null);
  const cols = useColumns();
  const gridRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Map<string, HTMLLIElement>>(new Map());
  const panelRef = useRef<HTMLLIElement>(null);
  const [triangleOffset, setTriangleOffset] = useState<number | undefined>();

  const handleClick = useCallback(
    (handle: string) => {
      if (expandedHandle === handle) {
        setExpandedHandle(null);
      } else {
        setExpandedHandle(handle);
      }
    },
    [expandedHandle],
  );

  // Calculate triangle position and scroll to panel
  useEffect(() => {
    if (!expandedHandle || !gridRef.current) return;

    const itemEl = itemRefs.current.get(expandedHandle);
    const gridEl = gridRef.current;

    if (itemEl && gridEl) {
      const gridRect = gridEl.getBoundingClientRect();
      const itemRect = itemEl.getBoundingClientRect();
      const offset = itemRect.left - gridRect.left + itemRect.width / 2;
      setTriangleOffset(offset);
    }

    // Scroll panel into view after animation
    const timer = setTimeout(() => {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 100);

    return () => clearTimeout(timer);
  }, [expandedHandle, cols]);

  // Build rows with panels inserted after the correct row
  const expandedIndex = expandedHandle
    ? products.findIndex((p) => p.handle === expandedHandle)
    : -1;
  const expandedRowEnd =
    expandedIndex >= 0 ? Math.ceil((expandedIndex + 1) / cols) * cols : -1;
  const expandedProduct =
    expandedIndex >= 0 ? products[expandedIndex] : undefined;

  const items: React.ReactNode[] = [];

  products.forEach((product, idx) => {
    items.push(
      <li
        key={product.handle}
        ref={(el) => {
          if (el) itemRefs.current.set(product.handle, el);
        }}
        className="aspect-square animate-fadeIn transition-opacity"
      >
        <button
          onClick={() => handleClick(product.handle)}
          className="relative block h-full w-full cursor-pointer text-left"
        >
          <ProductBadges product={product} />
          <GridTileImage
            alt={product.title}
            label={{
              title: product.title,
              amount: product.priceRange.maxVariantPrice.amount,
              currencyCode: product.priceRange.maxVariantPrice.currencyCode,
            }}
            src={product.featuredImage?.url}
            hoverSrc={product.images.length > 1 ? product.images[1]?.url : undefined}
            fill
            sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
            active={expandedHandle === product.handle}
          />
        </button>
      </li>,
    );

    // Insert panel after the last item in the expanded product's row
    if (expandedProduct && idx + 1 === Math.min(expandedRowEnd, products.length)) {
      items.push(
        <li
          key="quick-view-panel"
          ref={panelRef}
          className="col-span-full"
          style={{ gridColumn: "1 / -1" }}
        >
          <QuickViewPanel
            product={expandedProduct}
            onClose={() => setExpandedHandle(null)}
            triangleOffset={triangleOffset}
          />
        </li>,
      );
    }
  });

  return (
    <ul
      ref={gridRef}
      className="grid grid-flow-row gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
    >
      {items}
    </ul>
  );
}
