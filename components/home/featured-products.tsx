import { getCollectionProducts } from "lib/shopify";
import { ProductCarousel } from "./product-carousel";

export async function FeaturedProducts() {
  // Try "featured" collection first, fallback to all products
  let products = await getCollectionProducts({
    collection: "featured",
  }).then((r) => r.products).catch(() => [] as Awaited<ReturnType<typeof getCollectionProducts>>["products"]);

  if (!products.length) {
    products = await getCollectionProducts({
      collection: "tops",
    }).then((r) => r.products).catch(() => []);
  }

  if (!products.length) return null;

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center">
          <h2 className="font-heading text-2xl font-bold uppercase tracking-wide md:text-3xl">
            Produits vedettes
          </h2>
          <a
            href="/catalogue"
            className="mt-2 inline-block text-sm text-dark-500 transition-colors hover:text-dark-900"
          >
            Voir tout
          </a>
        </div>
      </div>
      <ProductCarousel products={products.slice(0, 12)} />
    </section>
  );
}
