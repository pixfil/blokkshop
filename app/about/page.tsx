import Footer from 'components/layout/footer';
import { Breadcrumbs } from 'components/layout/breadcrumbs';
import Link from 'next/link';

export const metadata = {
  title: 'À propos - Blokk Shop',
  description:
    'Découvrez Blokk Shop, votre spécialiste en équipement d\'escalade, travail en hauteur et EPI. Petzl, Kong, Camp et les meilleures marques certifiées.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero editorial */}
      <section className="relative flex min-h-[50vh] items-center overflow-hidden bg-dark-900">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/70 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:pb-28 md:pt-48">
          <Breadcrumbs
            items={[
              { label: 'Accueil', href: '/' },
              { label: 'À propos' },
            ]}
          />
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-accent">
            Notre histoire
          </p>
          <h1 className="mt-4 font-heading text-5xl font-bold leading-[1.05] text-white md:text-7xl">
            BLOKK<span className="text-accent"> SHOP</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-dark-300">
            Votre partenaire équipement d&apos;escalade, travail en hauteur
            et EPI certifié.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-accent" />
      </section>

      {/* Mission - 2 columns */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-dark-400">
              Notre mission
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-dark-900 md:text-5xl">
              Équiper ceux
              <br />
              qui prennent de la hauteur.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-dark-500">
              Blokk Shop est né d&apos;une passion pour la verticalité. Grimpeurs,
              cordistes, techniciens en hauteur : tous méritent un accès rapide
              à du matériel certifié, au meilleur prix. Nous sélectionnons
              rigoureusement chaque produit auprès des marques leaders : Petzl,
              Kong, Camp, Beal, Singing Rock.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                'Équipement conforme aux normes EN 362, EN 12492, EN 1891',
                'Conseil technique par des grimpeurs passionnés',
                'Livraison rapide sur toute la France',
                'Service après-vente réactif',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-dark-600">
                  <span className="mt-1 block h-2 w-2 shrink-0 bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative h-[400px] md:h-[500px]">
            <div className="absolute right-0 top-0 h-[70%] w-[65%] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80"
                alt="Équipement d'escalade professionnel"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 h-[55%] w-[55%] overflow-hidden border-4 border-accent">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&q=80"
                alt="Baudrier et EPI"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Chiffres clés - fond jaune */}
      <section className="bg-accent">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="font-mono text-xs uppercase tracking-widest text-dark-600">
            En quelques chiffres
          </p>
          <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
            {[
              { value: '450+', label: 'Produits référencés' },
              { value: '2 500+', label: 'Clients grimpeurs & pros' },
              { value: '100%', label: 'Produits certifiés' },
              { value: '10+', label: 'Marques partenaires' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-4xl font-bold text-dark-900 md:text-6xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-dark-700">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div className="relative h-[350px] md:h-[450px]">
            <div className="absolute inset-0 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80"
                alt="Contrôle qualité"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 h-24 w-24 bg-accent md:-bottom-6 md:-right-6 md:h-32 md:w-32" />
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-dark-400">
              Notre engagement
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-dark-900 md:text-5xl">
              La sécurité,
              <br />
              sans compromis.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-dark-500">
              Tous nos produits sont conformes aux directives européennes et
              disposent des certifications nécessaires : marquage CE, normes EN
              362, EN 12492, EN 1891, EN 358. Nous travaillons exclusivement
              avec des fabricants reconnus : Petzl, Kong, Camp, Beal.
            </p>
            <Link
              href="/certifications"
              className="mt-8 inline-block bg-dark-900 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-dark-800"
            >
              Voir nos certifications
            </Link>
          </div>
        </div>
      </section>

      {/* CTA bandeau dark */}
      <section className="bg-dark-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-16 text-center md:flex-row md:justify-between md:py-20 md:text-left">
          <div>
            <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
              Besoin d&apos;un devis ?
            </h2>
            <p className="mt-2 text-dark-300">
              Notre équipe vous répond sous 24h.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center bg-accent px-8 py-4 text-sm font-bold uppercase tracking-wider text-dark-900 transition-all hover:bg-accent-hover"
          >
            Nous contacter
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
