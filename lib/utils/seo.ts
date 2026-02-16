import { baseUrl } from "lib/utils";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Rigging Shop",
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+33-1-23-45-67-89",
      contactType: "customer service",
      availableLanguage: "French",
    },
    sameAs: [],
  };
}

export function breadcrumbJsonLd(
  items: { name: string; url?: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: item.url } : {}),
    })),
  };
}

export function productJsonLd({
  name,
  description,
  image,
  sku,
  availability,
  priceCurrency,
  lowPrice,
  highPrice,
}: {
  name: string;
  description: string;
  image: string;
  sku?: string;
  availability: boolean;
  priceCurrency: string;
  lowPrice: string;
  highPrice: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image,
    ...(sku ? { sku } : {}),
    offers: {
      "@type": "AggregateOffer",
      availability: availability
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      priceCurrency,
      highPrice,
      lowPrice,
    },
  };
}
