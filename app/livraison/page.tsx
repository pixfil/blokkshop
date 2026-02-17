import Footer from 'components/layout/footer';
import { Breadcrumbs } from 'components/layout/breadcrumbs';
import {
  TruckIcon,
  BoltIcon,
  BuildingStorefrontIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata = {
  title: 'Livraison & Retours - Rigging Shop',
  description:
    'Informations sur la livraison, les délais, les tarifs et la politique de retours de Rigging Shop.',
};

export default function LivraisonPage() {
  return (
    <>
      {/* Hero compact */}
      <section className="relative flex min-h-[40vh] items-center overflow-hidden bg-dark-900">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:pb-28 md:pt-48">
          <Breadcrumbs
            items={[
              { label: 'Accueil', href: '/' },
              { label: 'Livraison & Retours' },
            ]}
          />
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-yellow-electric">
            Informations pratiques
          </p>
          <h1 className="mt-4 font-heading text-5xl font-bold text-white md:text-7xl">
            LIVRAISON<span className="text-yellow-electric"> &</span>
            <br />
            RETOURS
          </h1>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-electric" />
      </section>

      {/* Modes de livraison - grille 3 colonnes */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="font-mono text-xs uppercase tracking-widest text-dark-400">
            Nos modes de livraison
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold text-dark-900 md:text-5xl">
            Rapide et fiable.
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: TruckIcon,
                title: 'Standard',
                delay: '3 à 5 jours ouvrables',
                desc: 'Livraison par transporteur professionnel. Suivi en temps réel inclus.',
              },
              {
                icon: BoltIcon,
                title: 'Express',
                delay: '24 à 48h',
                desc: 'Pour vos urgences chantier. Disponible en France métropolitaine.',
              },
              {
                icon: BuildingStorefrontIcon,
                title: 'Click & Collect',
                delay: 'Sous 2h',
                desc: 'Retirez votre commande directement dans nos locaux à Paris.',
              },
            ].map((mode) => (
              <div
                key={mode.title}
                className="border border-neutral-200 p-8 transition-colors hover:border-yellow-electric"
              >
                <mode.icon className="h-8 w-8 text-dark-900" />
                <h3 className="mt-4 font-heading text-xl font-bold text-dark-900">
                  {mode.title}
                </h3>
                <p className="mt-1 font-mono text-sm text-yellow-hover">
                  {mode.delay}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-dark-500">
                  {mode.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tarifs - fond jaune */}
      <section className="bg-yellow-electric">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="font-mono text-xs uppercase tracking-widest text-dark-600">
            Grille tarifaire
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold text-dark-900 md:text-5xl">
            Tarifs transparents.
          </h2>
          <div className="mt-10 overflow-hidden rounded border border-dark-900/20">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-dark-900 text-white">
                  <th className="px-6 py-4 font-heading font-semibold">
                    Montant de commande
                  </th>
                  <th className="px-6 py-4 font-heading font-semibold">
                    Standard
                  </th>
                  <th className="px-6 py-4 font-heading font-semibold">
                    Express
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-900/10">
                <tr className="bg-yellow-light/50">
                  <td className="px-6 py-4 font-medium text-dark-900">
                    Moins de 150&#8239;&#8364; HT
                  </td>
                  <td className="px-6 py-4 text-dark-700">9,90&#8239;&#8364;</td>
                  <td className="px-6 py-4 text-dark-700">19,90&#8239;&#8364;</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-dark-900">
                    De 150 à 500&#8239;&#8364; HT
                  </td>
                  <td className="px-6 py-4 text-dark-700">5,90&#8239;&#8364;</td>
                  <td className="px-6 py-4 text-dark-700">14,90&#8239;&#8364;</td>
                </tr>
                <tr className="bg-yellow-light/50">
                  <td className="px-6 py-4 font-medium text-dark-900">
                    Plus de 500&#8239;&#8364; HT
                  </td>
                  <td className="px-6 py-4 font-bold text-dark-900">
                    Gratuit
                  </td>
                  <td className="px-6 py-4 text-dark-700">9,90&#8239;&#8364;</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-dark-600">
            * Tarifs valables pour la France métropolitaine. DOM-TOM et international sur devis.
          </p>
        </div>
      </section>

      {/* Politique retours */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="font-mono text-xs uppercase tracking-widest text-dark-400">
            Politique de retours
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold text-dark-900 md:text-5xl">
            Retours simplifiés.
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                title: 'Délai de retour',
                desc: '14 jours à compter de la réception pour nous retourner un produit. Le produit doit être dans son emballage d\'origine, non utilisé.',
              },
              {
                title: 'Conditions',
                desc: 'Les produits doivent être retournés dans leur état d\'origine avec tous les accessoires. Les produits sur mesure ou coupés ne sont pas repris.',
              },
              {
                title: 'Procédure',
                desc: 'Contactez notre service client par email ou téléphone. Nous vous fournirons une étiquette de retour prépayée et procéderons au remboursement sous 5 jours ouvrables.',
              },
            ].map((item) => (
              <div key={item.title}>
                <div className="mb-4 h-1 w-12 bg-yellow-electric" />
                <h3 className="font-heading text-lg font-bold text-dark-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dark-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-dark-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-16 text-center md:flex-row md:justify-between md:py-20 md:text-left">
          <div>
            <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
              Une question sur votre livraison ?
            </h2>
            <p className="mt-2 text-dark-300">
              Notre équipe logistique est à votre écoute.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center bg-yellow-electric px-8 py-4 text-sm font-bold uppercase tracking-wider text-dark-900 transition-all hover:bg-yellow-hover"
          >
            Nous contacter
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
