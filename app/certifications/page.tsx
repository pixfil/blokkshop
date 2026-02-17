import Footer from 'components/layout/footer';
import { Breadcrumbs } from 'components/layout/breadcrumbs';
import Link from 'next/link';

export const metadata = {
  title: 'Garanties & Certifications - Rigging Shop',
  description:
    'Découvrez les normes et certifications de nos produits de rigging : CE, EN 1492, EN 13414, EN 818. Engagement qualité et sécurité.',
};

const normes = [
  {
    code: 'CE',
    title: 'Marquage CE',
    desc: 'Conformité aux directives européennes de sécurité. Tous nos produits portent le marquage CE attestant leur conformité aux exigences essentielles de santé et de sécurité.',
  },
  {
    code: 'EN 1492',
    title: 'Élingues textiles',
    desc: 'Norme européenne pour les élingues de levage en textile. Définit les exigences de sécurité, les méthodes d\'essai et le marquage des élingues plates et rondes.',
  },
  {
    code: 'EN 13414',
    title: 'Élingues câbles acier',
    desc: 'Norme régissant les élingues en câbles d\'acier. Couvre la conception, la fabrication, les essais et l\'utilisation des élingues câbles pour le levage.',
  },
  {
    code: 'EN 818',
    title: 'Chaînes de levage',
    desc: 'Norme de référence pour les chaînes de levage à maillons courts. Spécifie les exigences mécaniques, les tolérances dimensionnelles et les conditions d\'essai.',
  },
  {
    code: 'EN 1677',
    title: 'Accessoires de levage',
    desc: 'Norme pour les composants forgés utilisés dans les chaînes de levage : crochets, maillons, manilles. Garantit la résistance et la traçabilité de chaque composant.',
  },
  {
    code: 'EN 12079',
    title: 'Conteneurs offshore',
    desc: 'Norme pour les conteneurs de transport et de levage offshore. Applicable aux équipements utilisés dans les environnements maritimes et industriels exigeants.',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Contrôle réception',
    desc: 'Chaque lot de produits est inspecté à la réception. Vérification des certificats, contrôle visuel et dimensionnel systématique.',
  },
  {
    step: '02',
    title: 'Tests & Essais',
    desc: 'Les produits de levage sont soumis à des essais de charge conformément aux normes EN. Chaque pièce est testée individuellement avant mise en stock.',
  },
  {
    step: '03',
    title: 'Certification & Traçabilité',
    desc: 'Délivrance du certificat de conformité avec numéro de lot, date de fabrication et résultats d\'essais. Traçabilité complète de chaque produit.',
  },
];

export default function CertificationsPage() {
  return (
    <>
      {/* Hero compact */}
      <section className="relative flex min-h-[40vh] items-center overflow-hidden bg-dark-900">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:pb-28 md:pt-48">
          <Breadcrumbs
            items={[
              { label: 'Accueil', href: '/' },
              { label: 'Garanties & Certifications' },
            ]}
          />
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-yellow-electric">
            Qualité & Conformité
          </p>
          <h1 className="mt-4 font-heading text-5xl font-bold text-white md:text-7xl">
            GARANTIES<span className="text-yellow-electric"> &</span>
            <br />
            CERTIFICATIONS
          </h1>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-electric" />
      </section>

      {/* Normes - grille de cartes */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="font-mono text-xs uppercase tracking-widest text-dark-400">
            Normes applicables
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold text-dark-900 md:text-5xl">
            Des standards exigeants.
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {normes.map((norme) => (
              <div
                key={norme.code}
                className="group border border-neutral-200 p-8 transition-all hover:border-yellow-electric hover:shadow-lg"
              >
                <span className="inline-block bg-yellow-electric px-3 py-1 font-mono text-xs font-bold text-dark-900">
                  {norme.code}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-dark-900">
                  {norme.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dark-500">
                  {norme.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement qualité - fond jaune */}
      <section className="bg-yellow-electric">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-dark-600">
              Notre promesse
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-dark-900 md:text-5xl">
              Zéro compromis
              <br />
              sur la qualité.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-dark-700">
              Nous ne référençons que des produits répondant aux normes les plus
              strictes du secteur. Chaque fournisseur est audité, chaque lot est
              contrôlé, chaque certificat est vérifié. C&apos;est notre
              engagement envers les professionnels qui nous font confiance.
            </p>
          </div>
        </div>
      </section>

      {/* Processus - 3 étapes */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="font-mono text-xs uppercase tracking-widest text-dark-400">
            Notre processus
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold text-dark-900 md:text-5xl">
            De la réception à la certification.
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {processSteps.map((step, i) => (
              <div key={step.step} className="relative">
                <span className="font-heading text-6xl font-bold text-yellow-electric/30 md:text-8xl">
                  {step.step}
                </span>
                <h3 className="-mt-4 font-heading text-xl font-bold text-dark-900 md:-mt-6">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dark-500">
                  {step.desc}
                </p>
                {i < processSteps.length - 1 && (
                  <div className="absolute right-0 top-12 hidden text-dark-200 md:block">
                    <svg
                      className="h-8 w-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                      />
                    </svg>
                  </div>
                )}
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
              Besoin d&apos;un certificat ?
            </h2>
            <p className="mt-2 text-dark-300">
              Nous fournissons les documents de conformité pour chaque commande.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center bg-yellow-electric px-8 py-4 text-sm font-bold uppercase tracking-wider text-dark-900 transition-all hover:bg-yellow-hover"
          >
            Demander un certificat
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
