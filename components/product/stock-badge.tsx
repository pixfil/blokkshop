'use client';

import { Badge } from 'components/ui/badge';
import { strings } from 'lib/constants/strings.fr';
import type { ProductVariant } from 'lib/shopify/types';
import { useSearchParams } from 'next/navigation';

export function StockBadge({ variants }: { variants: ProductVariant[] }) {
  const searchParams = useSearchParams();

  // Find the selected variant based on URL params
  const selectedVariant = variants.find((variant) =>
    variant.selectedOptions.every(
      (opt) => searchParams.get(opt.name.toLowerCase()) === opt.value,
    ),
  ) || variants[0];

  if (!selectedVariant) return null;

  const qty = selectedVariant.quantityAvailable;

  if (qty === undefined || qty === null) return null;

  if (qty <= 0) return null;

  if (qty <= 5) {
    return (
      <Badge variant="warning">{strings.stockLow(qty)}</Badge>
    );
  }

  return null;
}
