import { AddToCart } from "components/cart/add-to-cart";
import Price from "components/price";
import { Badge } from "components/ui/badge";
import { strings } from "lib/constants/strings.fr";
import { Product } from "lib/shopify/types";
import Link from "next/link";
import { DeliveryBlock } from "./delivery-block";
import { StockBadge } from "./stock-badge";
import { VariantSelector } from "./variant-selector";
import { ProductTabs } from "./product-tabs";

export function ProductDescription({ product }: { product: Product }) {
  const refFabricant = product.metafields?.find(
    (mf) => mf?.key === "reference_fabricant",
  );

  return (
    <>
      <div className="mb-6 flex flex-col border-b pb-6">
        <h1 className="mb-2 font-heading text-4xl font-bold">{product.title}</h1>
        {refFabricant ? (
          <p className="mb-3 font-mono text-sm text-dark-400">
            Ref. {refFabricant.value}
          </p>
        ) : null}
        <div className="flex items-center gap-3">
          <div className="rounded bg-yellow-electric px-3 py-1.5 text-sm font-semibold text-dark-900">
            <Price
              amount={product.priceRange.maxVariantPrice.amount}
              currencyCode={product.priceRange.maxVariantPrice.currencyCode}
              suffix="HT"
            />
          </div>
          <Badge variant={product.availableForSale ? "success" : "danger"}>
            {product.availableForSale ? "En stock" : "Indisponible"}
          </Badge>
          <StockBadge variants={product.variants} />
        </div>
      </div>
      <VariantSelector options={product.options} variants={product.variants} />
      <AddToCart product={product} />
      <DeliveryBlock />
      <div className="mt-8">
        <ProductTabs
          descriptionHtml={product.descriptionHtml}
          metafields={product.metafields || []}
        />
      </div>
    </>
  );
}
