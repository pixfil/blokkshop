import { getBlogArticles, getCollections, getPages, getProducts } from "lib/shopify";
import { baseUrl, validateEnvironmentVariables } from "lib/utils";
import { MetadataRoute } from "next";

type Route = {
  url: string;
  lastModified: string;
};

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  validateEnvironmentVariables();

  const now = new Date().toISOString();

  const routesMap = ["", "/about", "/contact", "/blog", "/livraison", "/faq", "/certifications", "/legal/mentions-legales", "/legal/cgv", "/legal/politique-confidentialite"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
  }));

  const collectionsPromise = getCollections().then((collections) =>
    collections.map((collection) => ({
      url: `${baseUrl}${collection.path}`,
      lastModified: now,
    })),
  );

  const productsPromise = getProducts({}).then((products) =>
    products.map((product) => ({
      url: `${baseUrl}/product/${product.handle}`,
      lastModified: now,
    })),
  );

  const pagesPromise = getPages().then((pages) =>
    pages.map((page) => ({
      url: `${baseUrl}/${page.handle}`,
      lastModified: page.createdAt,
    })),
  );

  const blogPromise = getBlogArticles().then((articles) =>
    articles.map((article) => ({
      url: `${baseUrl}/blog/${article.handle}`,
      lastModified: article.publishedAt,
    })),
  ).catch(() => []);

  let fetchedRoutes: Route[] = [];

  try {
    fetchedRoutes = (
      await Promise.all([collectionsPromise, productsPromise, pagesPromise, blogPromise])
    ).flat();
  } catch (error) {
    throw JSON.stringify(error, null, 2);
  }

  return [...routesMap, ...fetchedRoutes];
}
