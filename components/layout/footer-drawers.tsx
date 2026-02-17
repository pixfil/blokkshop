'use client';

import { ShippingDrawer } from 'components/info/shipping-drawer';
import { FaqDrawer } from 'components/info/faq-drawer';

export function FooterDrawers() {
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      <ShippingDrawer
        trigger={
          <span className="inline-flex cursor-pointer border border-dark-500 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-dark-300 transition-colors hover:border-accent hover:text-accent">
            Livraison rapide
          </span>
        }
      />
      <FaqDrawer
        trigger={
          <span className="inline-flex cursor-pointer border border-dark-500 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-dark-300 transition-colors hover:border-accent hover:text-accent">
            FAQ rapide
          </span>
        }
      />
    </div>
  );
}
