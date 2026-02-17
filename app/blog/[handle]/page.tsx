import Footer from "components/layout/footer";
import { Breadcrumbs } from "components/layout/breadcrumbs";
import Prose from "components/prose";
import { Badge } from "components/ui/badge";
import { ReadingTime } from "components/blog/reading-time";
import { ShareButtons } from "components/blog/share-buttons";
import { ArticleCard } from "components/blog/article-card";
import { getBlogArticle, getBlogArticles } from "lib/shopify";
import { strings } from "lib/constants/strings.fr";
import { blogPostingJsonLd } from "lib/utils/seo";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata(props: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const article = await getBlogArticle(params.handle).catch(() => undefined);

  if (!article) return {};

  return {
    title: article.seo?.title || article.title,
    description: article.seo?.description || article.excerpt,
  };
}

export default async function BlogArticlePage(props: {
  params: Promise<{ handle: string }>;
}) {
  const params = await props.params;
  const [article, allArticles] = await Promise.all([
    getBlogArticle(params.handle).catch(() => undefined),
    getBlogArticles().catch(() => []),
  ]);

  if (!article) return notFound();

  // Related articles: prioritize same category, then fill with others
  const others = allArticles.filter((a) => a.handle !== params.handle);
  const sameCategory = article.category
    ? others.filter((a) => a.category === article.category)
    : [];
  const differentCategory = others.filter(
    (a) => !sameCategory.includes(a),
  );
  const relatedArticles = [...sameCategory, ...differentCategory].slice(0, 3);

  const articleUrl = `https://rigging-shop.fr/blog/${article.handle}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            blogPostingJsonLd({
              title: article.title,
              description: article.seo?.description || article.excerpt || '',
              image: article.image?.url,
              datePublished: article.publishedAt,
              url: articleUrl,
            }),
          ),
        }}
      />
      {/* Hero article */}
      <section className="relative flex min-h-[45vh] items-end overflow-hidden bg-dark-900">
        {article.image ? (
          <>
            <Image
              src={article.image.url}
              alt={article.image.altText || article.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-dark-900/60" />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900" />
        )}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-40 md:pb-20 md:pt-48">
          <Breadcrumbs
            items={[
              { label: "Accueil", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: article.title },
            ]}
          />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {article.category ? (
              <Badge variant="yellow">{article.category}</Badge>
            ) : null}
            <span className="font-mono text-xs uppercase tracking-widest text-yellow-electric">
              {new Date(article.publishedAt).toLocaleDateString("fr-FR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <ReadingTime html={article.contentHtml} />
          </div>
          <h1 className="mt-4 max-w-4xl font-heading text-4xl font-bold leading-tight text-white md:text-6xl">
            {article.title}
          </h1>
          {article.excerpt ? (
            <p className="mt-4 max-w-2xl text-lg text-dark-300">
              {article.excerpt}
            </p>
          ) : null}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-electric" />
      </section>

      {/* Article content */}
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
          {/* Share top */}
          <div className="mb-10 border-b border-dark-100 pb-6">
            <ShareButtons title={article.title} url={articleUrl} />
          </div>

          {/* Content */}
          {article.contentHtml ? <Prose html={article.contentHtml} /> : null}

          {/* Tags */}
          {article.tags && article.tags.length > 0 ? (
            <div className="mt-12 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center border border-dark-200 px-3 py-1 text-xs text-dark-500"
                >
                  #{tag}
                </span>
              ))}
            </div>
          ) : null}

          {/* Share bottom */}
          <div className="mt-10 border-t border-dark-100 pt-6">
            <ShareButtons title={article.title} url={articleUrl} />
          </div>
        </div>
      </section>

      {/* Related articles */}
      {relatedArticles.length > 0 ? (
        <section className="bg-neutral-50">
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
            <p className="font-mono text-xs uppercase tracking-widest text-dark-400">
              {strings.blogRelatedSubtitle}
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-dark-900 md:text-4xl">
              {strings.blogRelated}
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {relatedArticles.map((related) => (
                <ArticleCard
                  key={related.id}
                  article={related}
                  variant="default"
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <Footer />
    </>
  );
}
