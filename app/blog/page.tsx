import Footer from "components/layout/footer";
import { Breadcrumbs } from "components/layout/breadcrumbs";
import { getBlogArticles } from "lib/shopify";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Blog",
  description: "Actualites et conseils techniques sur le rigging professionnel.",
};

export default async function BlogPage() {
  const articles = await getBlogArticles().catch(() => []);

  return (
    <>
      <div className="mx-auto max-w-7xl px-6 py-12">
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "Blog" },
          ]}
        />
        <h1 className="mb-8 font-heading text-4xl font-bold">Blog</h1>
        {articles.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.handle}
                href={`/blog/${article.handle}`}
                className="group overflow-hidden rounded border border-neutral-200 bg-white transition-all hover:border-yellow-electric hover:shadow-md"
              >
                {article.image ? (
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={article.image.url}
                      alt={article.image.altText || article.title}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    />
                  </div>
                ) : null}
                <div className="p-4">
                  <h2 className="mb-2 font-heading text-lg font-semibold group-hover:text-yellow-hover">
                    {article.title}
                  </h2>
                  {article.excerpt ? (
                    <p className="line-clamp-2 text-sm text-dark-400">
                      {article.excerpt}
                    </p>
                  ) : null}
                  <p className="mt-3 text-xs text-dark-300">
                    {new Date(article.publishedAt).toLocaleDateString("fr-FR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-dark-400">Aucun article pour le moment.</p>
        )}
      </div>
      <Footer />
    </>
  );
}
