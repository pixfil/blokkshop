'use client';

import { InfoDrawer } from 'components/ui/info-drawer';
import { Accordion } from 'components/ui/accordion';
import Link from 'next/link';

const topQuestions = [
  {
    question: 'Quels sont les délais de livraison ?',
    answer:
      'Standard : 3 à 5 jours ouvrables. Express : 24 à 48h. Click & Collect : sous 2h.',
  },
  {
    question: 'Vos produits sont-ils certifiés ?',
    answer:
      'Oui, tous nos produits portent le marquage CE et respectent les normes EN applicables (EN 1492, EN 13414, EN 818).',
  },
  {
    question: 'La livraison est-elle gratuite ?',
    answer:
      'Oui, pour toute commande supérieure à 500\u202F\u20AC HT en France métropolitaine. En dessous, les frais sont de 5,90 à 9,90\u202F\u20AC.',
  },
  {
    question: 'Puis-je retourner un produit ?',
    answer:
      'Oui, vous disposez de 14 jours pour retourner un produit non utilisé dans son emballage d\'origine.',
  },
  {
    question: 'Proposez-vous des devis ?',
    answer:
      'Oui, nous établissons des devis gratuits pour les professionnels. Contactez-nous via la page contact.',
  },
];

export function FaqDrawer({
  trigger,
}: {
  trigger: React.ReactElement<{ onClick: () => void }>;
}) {
  return (
    <InfoDrawer trigger={trigger} title="Questions fréquentes">
      <div className="space-y-6">
        <Accordion items={topQuestions} />

        <Link
          href="/faq"
          className="mt-4 block w-full bg-dark-900 py-3 text-center text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-dark-800"
        >
          Voir toutes les FAQ
        </Link>
      </div>
    </InfoDrawer>
  );
}
