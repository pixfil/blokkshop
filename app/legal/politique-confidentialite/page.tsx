import Footer from "components/layout/footer";
import { Breadcrumbs } from "components/layout/breadcrumbs";

export const metadata = {
  title: "Politique de confidentialité",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <>
      <div className="mx-auto max-w-4xl px-6 py-12">
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "Politique de confidentialité" },
          ]}
        />
        <h1 className="mb-8 font-heading text-4xl font-bold">
          Politique de confidentialité
        </h1>
        <div className="space-y-6 text-sm text-dark-500">
          <section>
            <h2 className="mb-2 font-heading text-lg font-bold text-dark-900">Collecte des données</h2>
            <p>
              Nous collectons les données personnelles nécessaires au traitement
              de vos commandes et à la gestion de votre compte client.
            </p>
          </section>
          <section>
            <h2 className="mb-2 font-heading text-lg font-bold text-dark-900">Utilisation des données</h2>
            <p>
              Vos données sont utilisées exclusivement pour le traitement de vos
              commandes, la livraison et le service après-vente.
            </p>
          </section>
          <section>
            <h2 className="mb-2 font-heading text-lg font-bold text-dark-900">Cookies</h2>
            <p>
              Ce site utilise des cookies nécessaires au bon fonctionnement
              du panier d&apos;achat et de la navigation.
            </p>
          </section>
          <section>
            <h2 className="mb-2 font-heading text-lg font-bold text-dark-900">Vos droits</h2>
            <p>
              Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de
              rectification et de suppression de vos données personnelles.
              Contactez-nous à contact@riggingshop.fr.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
