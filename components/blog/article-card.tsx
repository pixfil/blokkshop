import Image from "next/image";
import Link from "next/link";
import { Badge } from "components/ui/badge";
import { ReadingTime } from "./reading-time";
import type { Article } from "lib/shopify/types";
import { strings } from "lib/constants/strings.fr";
import clsx from "clsx";

type ArticleCardVariant = "featured" | "default" | "compact";

export function ArticleCard({
  article,
  variant = "default",
}: {
  article: Article;
  variant?: ArticleCardVariant;
}) {
  const dateStr = new Date(article.publishedAt).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  if (variant === "featured") {
    return (
      <Link
        href={`/blog/${article.handle}`}
        className="group grid overflow-hidden border border-neutral-200 bg-white transition-all hover:border-yellow-electric hover:shadow-md md:grid-cols-2"
      >
        {article.image ? (
          <div className="relative aspect-video overflow-hidden md:aspect-auto md:min-h-[320px]">
            <Image
              src={article.image.url}
              alt={article.image.altText || article.title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              sizes="(min-width: 768px) 50vw, 100vw"
              priority
            />
          </div>
        ) : null}
        <div className="flex flex-col justify-center p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            {article.category ? (
              <Badge variant="yellow">{article.category}</Badge>
            ) : null}
            <span className="text-xs text-dark-400">{dateStr}</span>
            <ReadingTime html={article.contentHtml} />
          </div>
          <h2 className="mt-4 font-heading text-2xl font-bold text-dark-900 group-hover:text-yellow-hover md:text-3xl">
            {article.title}
          </h2>
          {article.excerpt ? (
            <p className="mt-3 line-clamp-3 text-sm text-dark-500">
              {article.excerpt}
            </p>
          ) : null}
          <span className="mt-6 inline-flex items-center gap-2 font-heading text-sm font-semibold text-dark-900 group-hover:text-yellow-hover">
            {strings.blogReadMore}
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </span>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        href={`/blog/${article.handle}`}
        className="group flex gap-4 border border-neutral-200 bg-white p-3 transition-all hover:border-yellow-electric hover:shadow-sm"
      >
        {article.image ? (
          <div className="relative h-20 w-20 shrink-0 overflow-hidden">
            <Image
              src={article.image.url}
              alt={article.image.altText || article.title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              sizes="80px"
            />
          </div>
        ) : null}
        <div className="flex flex-col justify-center">
          {article.category ? (
            <span className="text-[10px] font-semibold uppercase tracking-wider text-yellow-hover">
              {article.category}
            </span>
          ) : null}
          <h3 className="mt-1 line-clamp-2 font-heading text-sm font-bold text-dark-900 group-hover:text-yellow-hover">
            {article.title}
          </h3>
          <span className="mt-1 text-[11px] text-dark-400">{dateStr}</span>
        </div>
      </Link>
    );
  }

  // Default variant
  return (
    <Link
      href={`/blog/${article.handle}`}
      className={clsx(
        "group flex flex-col overflow-hidden border border-neutral-200 bg-white transition-all hover:border-yellow-electric hover:shadow-md",
      )}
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
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          {article.category ? (
            <Badge variant="yellow">{article.category}</Badge>
          ) : null}
          <span className="text-xs text-dark-400">{dateStr}</span>
        </div>
        <h2 className="mt-3 font-heading text-lg font-bold text-dark-900 group-hover:text-yellow-hover">
          {article.title}
        </h2>
        {article.excerpt ? (
          <p className="mt-2 line-clamp-2 text-sm text-dark-500">
            {article.excerpt}
          </p>
        ) : null}
        <div className="mt-auto pt-4">
          <ReadingTime html={article.contentHtml} />
        </div>
      </div>
    </Link>
  );
}
