import { getCollections } from "lib/shopify";
import Image from "next/image";
import Link from "next/link";

export async function CategoryCards() {
  const collections = await getCollections();
  const filtered = collections
    .filter((c) => c.handle !== "" && c.handle !== "featured")
    .slice(0, 4);

  if (!filtered.length) return null;

  return (
    <div className="mx-auto max-w-(--breakpoint-2xl) px-4 pt-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {filtered.map((collection) => (
          <Link
            key={collection.handle}
            href={collection.path}
            className="group relative aspect-[3/2] overflow-hidden rounded-lg"
          >
            {collection.image?.url ? (
              <Image
                src={collection.image.url}
                alt={collection.image.altText || collection.title}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="h-full w-full bg-dark-800" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <span className="absolute inset-0 flex items-center justify-center text-center font-heading text-xl font-black uppercase tracking-wide text-yellow-electric drop-shadow-md md:text-2xl">
              {collection.title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
