import { Badge } from "components/ui/badge";
import { Product } from "lib/shopify/types";

export function ProductBadges({ product }: { product: Product }) {
  const badges: { label: string; variant: "danger" | "yellow" | "warning" | "success" }[] = [];

  if (!product.availableForSale) {
    badges.push({ label: "Rupture", variant: "danger" });
  }

  const tags = product.tags.map((t) => t.toLowerCase());

  if (tags.includes("nouveau") || tags.includes("new")) {
    badges.push({ label: "Nouveau", variant: "yellow" });
  }

  if (tags.includes("promo") || tags.includes("sale")) {
    badges.push({ label: "Promo", variant: "warning" });
  }

  if (tags.includes("best-seller")) {
    badges.push({ label: "Best-seller", variant: "success" });
  }

  // Show "Stock limité" if any variant has low quantity (1-5)
  if (
    product.availableForSale &&
    product.variants.some(
      (v) =>
        v.quantityAvailable !== undefined &&
        v.quantityAvailable !== null &&
        v.quantityAvailable > 0 &&
        v.quantityAvailable <= 5,
    )
  ) {
    badges.push({ label: "Stock limité", variant: "warning" });
  }

  if (badges.length === 0) return null;

  return (
    <div className="absolute left-2 top-2 z-10 flex flex-col gap-1">
      {badges.map((b) => (
        <Badge key={b.label} variant={b.variant}>
          {b.label}
        </Badge>
      ))}
    </div>
  );
}
