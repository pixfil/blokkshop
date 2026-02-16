import Footer from "components/layout/footer";
import { Breadcrumbs } from "components/layout/breadcrumbs";
import Prose from "components/prose";
import { getBlogArticle, getBlogArticles } from "lib/shopify";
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
  const article = await getBlogArticle(params.handle).catch(() => undefined);

  if (!article) return notFound();

  return (
    <>
      <article className="mx-auto max-w-4xl px-6 py-12">
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: article.title },
          ]}
        />
        <h1 className="mb-4 font-heading text-4xl font-bold">{article.title}</h1>
        <p className="mb-8 text-sm text-dark-400">
          {new Date(article.publishedAt).toLocaleDateString("fr-FR", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        {article.image ? (
          <div className="relative mb-8 aspect-video overflow-hidden rounded">
            <Image
              src={article.image.url}
              alt={article.image.altText || article.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        ) : null}
        {article.contentHtml ? (
          <Prose html={article.contentHtml} />
        ) : null}
      </article>
      <Footer />
    </>
  );
}
