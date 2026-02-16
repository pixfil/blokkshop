import Footer from "components/layout/footer";
import { Breadcrumbs } from "components/layout/breadcrumbs";

export const metadata = {
  title: "Contact",
  description: "Contactez Rigging Shop pour toute demande de renseignement ou devis.",
};

export default function ContactPage() {
  return (
    <>
      <div className="mx-auto max-w-4xl px-6 py-12">
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "Contact" },
          ]}
        />
        <h1 className="mb-8 font-heading text-4xl font-bold">Contactez-nous</h1>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-heading text-xl font-bold">Envoyez-nous un message</h2>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium">
                  Nom complet
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full rounded border border-neutral-200 px-4 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded border border-neutral-200 px-4 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="subject" className="mb-1 block text-sm font-medium">
                  Sujet
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="w-full rounded border border-neutral-200 px-4 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full rounded border border-neutral-200 px-4 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="rounded bg-yellow-electric px-6 py-3 text-sm font-semibold text-dark-900 transition-colors hover:bg-yellow-hover"
              >
                Envoyer
              </button>
            </form>
          </div>
          <div>
            <h2 className="mb-4 font-heading text-xl font-bold">Coordonnées</h2>
            <div className="space-y-4 text-sm text-dark-500">
              <div>
                <p className="font-semibold text-dark-900">Email</p>
                <p>contact@riggingshop.fr</p>
              </div>
              <div>
                <p className="font-semibold text-dark-900">Téléphone</p>
                <p>+33 1 23 45 67 89</p>
              </div>
              <div>
                <p className="font-semibold text-dark-900">Horaires</p>
                <p>Lundi - Vendredi : 9h - 18h</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
