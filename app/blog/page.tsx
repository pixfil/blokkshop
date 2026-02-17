import Footer from "components/layout/footer";
import { Breadcrumbs } from "components/layout/breadcrumbs";
import { BlogGrid } from "components/blog/blog-grid";
import { getBlogArticles } from "lib/shopify";

export const metadata = {
  title: "Blog - Rigging Shop",
  description: "Actualités et conseils techniques sur le rigging professionnel.",
};

export default async function BlogPage() {
  const articles = await getBlogArticles().catch(() => []);

  return (
    <>
      {/* Hero compact */}
      <section className="relative flex min-h-[40vh] items-center overflow-hidden bg-dark-900">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:pb-28 md:pt-48">
          <Breadcrumbs
            items={[
              { label: "Accueil", href: "/" },
              { label: "Blog" },
            ]}
          />
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-yellow-electric">
            Actualités & Conseils
          </p>
          <h1 className="mt-4 font-heading text-5xl font-bold text-white md:text-7xl">
            LES <span className="text-yellow-electric">ACTUS</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-dark-300">
            Guides techniques, nouveautés produits et actualités du secteur.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-electric" />
      </section>

      {/* Blog content */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          {articles.length > 0 ? (
            <BlogGrid articles={articles} />
          ) : (
            <p className="text-dark-400">Aucun article pour le moment.</p>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
