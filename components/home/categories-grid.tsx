import { getCollections } from "lib/shopify";
import Image from "next/image";
import Link from "next/link";

export async function CategoriesGrid() {
  const collections = await getCollections();
  const filtered = collections
    .filter((c) => c.handle !== "" && c.handle !== "featured")
    .slice(0, 4);

  if (!filtered.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <div className="mb-10 text-center">
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-dark-400">
          Parcourir
        </p>
        <h2 className="font-heading text-3xl font-bold md:text-4xl">
          Nos catégories
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {filtered.map((collection) => (
          <Link
            key={collection.handle}
            href={collection.path}
            className="group block"
          >
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
              {collection.image?.url ? (
                <Image
                  src={collection.image.url}
                  alt={collection.image.altText || collection.title}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-dark-800">
                  <span className="text-dark-500">Image</span>
                </div>
              )}
            </div>
            {/* Text below image */}
            <div className="mt-4">
              <h3 className="font-heading text-xl font-bold uppercase tracking-wide md:text-2xl">
                {collection.title}
              </h3>
              <span className="mt-1 inline-block border-b border-dark-900 pb-0.5 text-sm font-medium text-dark-600 transition-colors group-hover:border-yellow-electric group-hover:text-dark-900">
                Voir la collection
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
