'use client';

import { InfoDrawer } from 'components/ui/info-drawer';
import Link from 'next/link';

export function ShippingDrawer({
  trigger,
}: {
  trigger: React.ReactElement<{ onClick: () => void }>;
}) {
  return (
    <InfoDrawer trigger={trigger} title="Livraison & Retours">
      <div className="space-y-6">
        {/* Délais */}
        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-dark-900">
            Délais de livraison
          </h3>
          <ul className="mt-3 space-y-3">
            {[
              { mode: 'Standard', delay: '3 à 5 jours ouvrables' },
              { mode: 'Express', delay: '24 à 48h' },
              { mode: 'Click & Collect', delay: 'Sous 2h' },
            ].map((item) => (
              <li
                key={item.mode}
                className="flex items-center justify-between border-b border-neutral-100 pb-2 text-sm"
              >
                <span className="font-medium text-dark-900">{item.mode}</span>
                <span className="font-mono text-xs text-dark-500">
                  {item.delay}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tarifs */}
        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-dark-900">
            Tarifs
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-dark-500">
            <li className="flex justify-between">
              <span>&lt; 150&#8239;&#8364; HT</span>
              <span>dès 9,90&#8239;&#8364;</span>
            </li>
            <li className="flex justify-between">
              <span>150 - 500&#8239;&#8364; HT</span>
              <span>dès 5,90&#8239;&#8364;</span>
            </li>
            <li className="flex justify-between font-medium text-dark-900">
              <span>&gt; 500&#8239;&#8364; HT</span>
              <span className="text-yellow-hover">Gratuit</span>
            </li>
          </ul>
        </div>

        {/* Retours */}
        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-dark-900">
            Retours
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-dark-500">
            Retour possible sous 14 jours. Produit dans son emballage d&apos;origine,
            non utilisé. Étiquette de retour fournie.
          </p>
        </div>

        {/* Lien page complète */}
        <Link
          href="/livraison"
          className="mt-4 block w-full bg-dark-900 py-3 text-center text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-dark-800"
        >
          Voir tous les détails
        </Link>
      </div>
    </InfoDrawer>
  );
}
