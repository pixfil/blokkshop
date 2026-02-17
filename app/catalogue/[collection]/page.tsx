import { getCollection, getCollectionProducts } from "lib/shopify";
import { Metadata } from "next";
import { notFound } from "next/navigation";

import { ActiveFilters } from "components/catalogue/active-filters";
import { ProductGridClient } from "components/catalogue/product-grid-client";
import { SortInline } from "components/catalogue/sort-inline";
import { defaultSort, sorting } from "lib/constants";
import { Suspense } from "react";

export async function generateMetadata(props: {
  params: Promise<{ collection: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const collection = await getCollection(params.collection);

  if (!collection) return notFound();

  return {
    title: collection.seo?.title || collection.title,
    description:
      collection.seo?.description ||
      collection.description ||
      `Produits ${collection.title}`,
  };
}

const RESERVED_PARAMS = new Set(["sort", "q", "availability", "brand", "priceMin", "priceMax"]);

export default async function CategoryPage(props: {
  params: Promise<{ collection: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const params = await props.params;
  const { sort, availability, brand, priceMin, priceMax } = searchParams as { [key: string]: string };
  const { sortKey, reverse } =
    sorting.find((item) => item.slug === sort) || defaultSort;

  const collectionResult = await getCollectionProducts({
    collection: params.collection,
    sortKey,
    reverse,
  });
  let products = collectionResult.products;

  if (availability === "in-stock") {
    products = products.filter((p) => p.availableForSale);
  }

  // Filter by brand
  if (brand) {
    const brands = brand.split(",").filter(Boolean);
    products = products.filter((p) => {
      const brandMeta = p.metafields?.find((m) => m?.key === "marque");
      return brandMeta?.value && brands.includes(brandMeta.value);
    });
  }

  // Filter by price range
  if (priceMin || priceMax) {
    const min = priceMin ? parseFloat(priceMin) : 0;
    const max = priceMax ? parseFloat(priceMax) : Infinity;
    products = products.filter((p) => {
      const price = parseFloat(p.priceRange.minVariantPrice.amount);
      return price >= min && price <= max;
    });
  }

  // Filter by dynamic options (Couleur, Taille, etc.)
  const optionFilters = Object.entries(searchParams as Record<string, string>).filter(
    ([key]) => !RESERVED_PARAMS.has(key) && typeof (searchParams as Record<string, string>)[key] === "string",
  );

  if (optionFilters.length > 0) {
    products = products.filter((p) =>
      optionFilters.every(([optionName, rawValues]) => {
        const values = (rawValues as string).split(",");
        return p.options.some(
          (opt) =>
            opt.name === optionName &&
            opt.values.some((v) => values.includes(v)),
        );
      }),
    );
  }

  const count = products.length;

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <p className="text-sm text-neutral-500">
          {count} produit{count > 1 ? "s" : ""}
        </p>
        <Suspense fallback={null}>
          <ActiveFilters />
        </Suspense>
        <div className="ml-auto">
          <Suspense fallback={null}>
            <SortInline />
          </Suspense>
        </div>
      </div>
      {count === 0 ? (
        <p className="py-3 text-lg">Aucun produit dans cette collection</p>
      ) : (
        <ProductGridClient products={products} />
      )}
    </section>
  );
}
