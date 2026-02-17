import Footer from "components/layout/footer";
import { Breadcrumbs } from "components/layout/breadcrumbs";
import Link from "next/link";

export const metadata = {
  title: "Contact - Rigging Shop",
  description: "Contactez Rigging Shop pour toute demande de renseignement ou devis.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero compact */}
      <section className="relative flex min-h-[40vh] items-center overflow-hidden bg-dark-900">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:pb-28 md:pt-48">
          <Breadcrumbs
            items={[
              { label: "Accueil", href: "/" },
              { label: "Contact" },
            ]}
          />
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-yellow-electric">
            Parlons de votre projet
          </p>
          <h1 className="mt-4 font-heading text-5xl font-bold text-white md:text-7xl">
            CONTACTEZ<span className="text-yellow-electric">-</span>
            <br />
            NOUS
          </h1>
          <p className="mt-4 max-w-xl text-lg text-dark-300">
            Notre équipe vous répond sous 24h.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-electric" />
      </section>

      {/* Formulaire + coordonnées */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="grid gap-16 md:grid-cols-2">
            {/* Formulaire */}
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-dark-400">
                Formulaire
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold text-dark-900 md:text-4xl">
                Envoyez-nous un message
              </h2>
              <form className="mt-8 space-y-5">
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm font-medium text-dark-700">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-yellow-electric focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1 block text-sm font-medium text-dark-700">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-yellow-electric focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="mb-1 block text-sm font-medium text-dark-700">
                    Sujet
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-yellow-electric focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1 block text-sm font-medium text-dark-700">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-yellow-electric focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-dark-900 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-dark-800"
                >
                  Envoyer le message
                </button>
              </form>
            </div>

            {/* Coordonnées */}
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-dark-400">
                Coordonnées
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold text-dark-900 md:text-4xl">
                Nos informations
              </h2>
              <div className="mt-8 space-y-8">
                <div>
                  <div className="mb-3 h-1 w-12 bg-yellow-electric" />
                  <p className="font-heading text-lg font-bold text-dark-900">Email</p>
                  <p className="mt-1 text-dark-500">contact@riggingshop.fr</p>
                </div>
                <div>
                  <div className="mb-3 h-1 w-12 bg-yellow-electric" />
                  <p className="font-heading text-lg font-bold text-dark-900">Téléphone</p>
                  <p className="mt-1 text-dark-500">+33 1 23 45 67 89</p>
                </div>
                <div>
                  <div className="mb-3 h-1 w-12 bg-yellow-electric" />
                  <p className="font-heading text-lg font-bold text-dark-900">Horaires</p>
                  <p className="mt-1 text-dark-500">Lundi - Vendredi : 9h - 18h</p>
                </div>
                <div>
                  <div className="mb-3 h-1 w-12 bg-yellow-electric" />
                  <p className="font-heading text-lg font-bold text-dark-900">Adresse</p>
                  <p className="mt-1 text-dark-500">Paris, France</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-dark-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-16 text-center md:flex-row md:justify-between md:py-20 md:text-left">
          <div>
            <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
              Besoin d&apos;un devis ?
            </h2>
            <p className="mt-2 text-dark-300">
              Demandes spécifiques, commandes en volume, nous sommes là.
            </p>
          </div>
          <Link
            href="/catalogue"
            className="inline-flex items-center bg-yellow-electric px-8 py-4 text-sm font-bold uppercase tracking-wider text-dark-900 transition-all hover:bg-yellow-hover"
          >
            Voir le catalogue
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
