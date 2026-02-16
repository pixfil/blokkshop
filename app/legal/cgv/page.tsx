import Footer from "components/layout/footer";
import { Breadcrumbs } from "components/layout/breadcrumbs";

export const metadata = {
  title: "Conditions générales de vente",
};

export default function CGVPage() {
  return (
    <>
      <div className="mx-auto max-w-4xl px-6 py-12">
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "CGV" },
          ]}
        />
        <h1 className="mb-8 font-heading text-4xl font-bold">
          Conditions générales de vente
        </h1>
        <div className="space-y-6 text-sm text-dark-500">
          <section>
            <h2 className="mb-2 font-heading text-lg font-bold text-dark-900">Article 1 - Objet</h2>
            <p>
              Les présentes conditions générales de vente régissent les relations
              contractuelles entre Rigging Shop et ses clients.
            </p>
          </section>
          <section>
            <h2 className="mb-2 font-heading text-lg font-bold text-dark-900">Article 2 - Prix</h2>
            <p>
              Les prix sont indiqués en euros hors taxes (HT). La TVA applicable
              sera ajoutée au moment de la commande.
            </p>
          </section>
          <section>
            <h2 className="mb-2 font-heading text-lg font-bold text-dark-900">Article 3 - Commande</h2>
            <p>
              Toute commande passée sur le site constitue un engagement ferme
              de la part de l&apos;acheteur.
            </p>
          </section>
          <section>
            <h2 className="mb-2 font-heading text-lg font-bold text-dark-900">Article 4 - Livraison</h2>
            <p>
              Les délais de livraison sont donnés à titre indicatif. Les frais
              de livraison sont calculés en fonction du poids et de la destination.
            </p>
          </section>
          <section>
            <h2 className="mb-2 font-heading text-lg font-bold text-dark-900">Article 5 - Retours</h2>
            <p>
              Conformément à la législation en vigueur, le client dispose d&apos;un
              délai de 14 jours pour exercer son droit de rétractation.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
