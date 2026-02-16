import Footer from "components/layout/footer";
import { Breadcrumbs } from "components/layout/breadcrumbs";

export const metadata = {
  title: "Mentions légales",
};

export default function MentionsLegalesPage() {
  return (
    <>
      <div className="mx-auto max-w-4xl px-6 py-12">
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "Mentions légales" },
          ]}
        />
        <h1 className="mb-8 font-heading text-4xl font-bold">Mentions légales</h1>
        <div className="space-y-6 text-sm text-dark-500">
          <section>
            <h2 className="mb-2 font-heading text-lg font-bold text-dark-900">Éditeur du site</h2>
            <p>Rigging Shop</p>
            <p>Adresse : [À compléter]</p>
            <p>Email : contact@riggingshop.fr</p>
            <p>Téléphone : +33 1 23 45 67 89</p>
          </section>
          <section>
            <h2 className="mb-2 font-heading text-lg font-bold text-dark-900">Hébergement</h2>
            <p>Vercel Inc.</p>
            <p>440 N Barranca Ave #4133, Covina, CA 91723, USA</p>
          </section>
          <section>
            <h2 className="mb-2 font-heading text-lg font-bold text-dark-900">Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble du contenu de ce site (textes, images, logos) est protégé
              par le droit d&apos;auteur. Toute reproduction est interdite sans
              autorisation préalable.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
