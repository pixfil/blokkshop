import { Suspense } from "react";
import { getCollections, getProducts } from "lib/shopify";
import { sorting } from "lib/constants";
import { FilterItemList } from "components/layout/search/filter";
import { AvailabilityFilter } from "./availability-filter";
import { OptionFilters } from "./option-filters";
import { BrandFilter } from "./brand-filter";
import { PriceFilter } from "./price-filter";

async function CollectionItems() {
  const collections = await getCollections();
  return <FilterItemList list={collections} />;
}

function SortItems() {
  return <FilterItemList list={sorting} />;
}

// Translate Shopify option names to French
const OPTION_NAME_FR: Record<string, string> = {
  Color: "Couleur",
  Colour: "Couleur",
  Size: "Taille",
  Material: "Matériau",
  Length: "Longueur",
  Weight: "Poids",
  Style: "Style",
};

// Option names that represent colors
const COLOR_OPTION_NAMES = new Set([
  "Color",
  "Colour",
  "Couleur",
  "color",
  "colour",
  "couleur",
]);

// Option names that represent sizes
const SIZE_OPTION_NAMES = new Set([
  "Size",
  "Taille",
  "size",
  "taille",
]);

// Skip "Default Title" and other non-meaningful option names
const IGNORED_OPTIONS = new Set(["Title"]);

async function DynamicFilters() {
  const products = await getProducts({});

  // --- Brand filter (from metafields) ---
  const brandCounts = new Map<string, number>();
  for (const product of products) {
    const brandMeta = product.metafields?.find((m) => m?.key === "marque");
    if (brandMeta?.value) {
      brandCounts.set(brandMeta.value, (brandCounts.get(brandMeta.value) || 0) + 1);
    }
  }
  const brands = Array.from(brandCounts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));

  // --- Price filter (min/max from all products) ---
  let priceMin = Infinity;
  let priceMax = 0;
  for (const product of products) {
    const low = parseFloat(product.priceRange.minVariantPrice.amount);
    const high = parseFloat(product.priceRange.maxVariantPrice.amount);
    if (low < priceMin) priceMin = low;
    if (high > priceMax) priceMax = high;
  }
  if (priceMin === Infinity) priceMin = 0;

  // --- Dynamic option filters (Couleur, Taille, etc.) ---
  const optionMap = new Map<string, Set<string>>();
  for (const product of products) {
    for (const option of product.options) {
      if (IGNORED_OPTIONS.has(option.name)) continue;
      if (option.values.length === 1 && option.values[0] === "Default Title") continue;
      if (!optionMap.has(option.name)) optionMap.set(option.name, new Set());
      const set = optionMap.get(option.name)!;
      for (const v of option.values) set.add(v);
    }
  }
  const options = Array.from(optionMap.entries()).map(([name, values]) => ({
    name,
    displayName: OPTION_NAME_FR[name] || name,
    isColor: COLOR_OPTION_NAMES.has(name),
    isSize: SIZE_OPTION_NAMES.has(name),
    values: Array.from(values).sort(),
  }));

  return (
    <>
      {/* Brand filter */}
      {brands.length > 0 && (
        <details open className="group border-b border-neutral-200 pb-4 pt-4">
          <summary className="flex cursor-pointer items-center justify-between py-2 text-xs font-semibold uppercase tracking-wide text-neutral-500 [&::-webkit-details-marker]:hidden">
            Marque
            <ChevronIcon />
          </summary>
          <div className="mt-2 max-h-48 overflow-y-auto">
            <BrandFilter brands={brands} />
          </div>
        </details>
      )}

      {/* Price filter */}
      {priceMax > priceMin && (
        <details open className="group border-b border-neutral-200 pb-4 pt-4">
          <summary className="flex cursor-pointer items-center justify-between py-2 text-xs font-semibold uppercase tracking-wide text-neutral-500 [&::-webkit-details-marker]:hidden">
            Prix
            <ChevronIcon />
          </summary>
          <div className="mt-2">
            <PriceFilter min={Math.floor(priceMin)} max={Math.ceil(priceMax)} />
          </div>
        </details>
      )}

      {/* Dynamic option filters */}
      {options.length > 0 && <OptionFilters options={options} />}
    </>
  );
}

function ChevronIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0 transition-transform duration-200"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export function CatalogueSidebar() {
  return (
    <aside className="sticky top-[136px] hidden w-full flex-none self-start md:block md:max-w-[250px]">
      {/* Availability */}
      <details open className="group border-b border-neutral-200 pb-4">
        <summary className="flex cursor-pointer items-center justify-between py-2 text-xs font-semibold uppercase tracking-wide text-neutral-500 [&::-webkit-details-marker]:hidden">
          Disponibilité
          <ChevronIcon />
        </summary>
        <div className="mt-2">
          <Suspense fallback={null}>
            <AvailabilityFilter />
          </Suspense>
        </div>
      </details>

      {/* Brand + Price + Dynamic option filters (all from products data) */}
      <Suspense fallback={null}>
        <DynamicFilters />
      </Suspense>

      {/* Categories */}
      <details open className="group border-b border-neutral-200 pb-4 pt-4">
        <summary className="flex cursor-pointer items-center justify-between py-2 text-xs font-semibold uppercase tracking-wide text-neutral-500 [&::-webkit-details-marker]:hidden">
          Catégories
          <ChevronIcon />
        </summary>
        <ul className="mt-1">
          <Suspense fallback={null}>
            <CollectionItems />
          </Suspense>
        </ul>
      </details>

      {/* Sort */}
      <details open className="group pb-4 pt-4">
        <summary className="flex cursor-pointer items-center justify-between py-2 text-xs font-semibold uppercase tracking-wide text-neutral-500 [&::-webkit-details-marker]:hidden">
          Trier par
          <ChevronIcon />
        </summary>
        <ul className="mt-1">
          <Suspense fallback={null}>
            <SortItems />
          </Suspense>
        </ul>
      </details>
    </aside>
  );
}
