import { ActiveFilters } from "components/catalogue/active-filters";
import { ProductGridClient } from "components/catalogue/product-grid-client";
import { SortInline } from "components/catalogue/sort-inline";
import { defaultSort, sorting } from "lib/constants";
import { getProducts } from "lib/shopify";
import { Suspense } from "react";

export const metadata = {
  title: "Catalogue",
  description: "Parcourir notre catalogue de matériel de levage et manutention.",
};

const RESERVED_PARAMS = new Set(["sort", "q", "availability"]);

export default async function CataloguePage(props: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const { sort, q: searchValue, availability } = searchParams as {
    [key: string]: string;
  };
  const { sortKey, reverse } =
    sorting.find((item) => item.slug === sort) || defaultSort;

  let products = await getProducts({ sortKey, reverse, query: searchValue });

  if (availability === "in-stock") {
    products = products.filter((p) => p.availableForSale);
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

  const resultsText = products.length > 1 ? "résultats" : "résultat";
  const count = products.length;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        {searchValue ? (
          <p className="text-sm">
            {count === 0
              ? "Aucun produit ne correspond à "
              : `${count} ${resultsText} pour `}
            <span className="font-bold">&quot;{searchValue}&quot;</span>
          </p>
        ) : (
          <p className="text-sm text-neutral-500">
            {count} produit{count > 1 ? "s" : ""}
          </p>
        )}
        <Suspense fallback={null}>
          <ActiveFilters />
        </Suspense>
        <div className="ml-auto">
          <Suspense fallback={null}>
            <SortInline />
          </Suspense>
        </div>
      </div>
      {count > 0 ? (
        <ProductGridClient products={products} />
      ) : null}
    </>
  );
}
