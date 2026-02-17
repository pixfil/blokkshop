import Footer from 'components/layout/footer';
import { Breadcrumbs } from 'components/layout/breadcrumbs';
import { Accordion } from 'components/ui/accordion';
import { faqPageJsonLd } from 'lib/utils/seo';
import Link from 'next/link';

export const metadata = {
  title: 'FAQ - Rigging Shop',
  description:
    'Questions fréquentes sur les commandes, la livraison, les produits et les certifications chez Rigging Shop.',
};

const faqSections = [
  {
    title: 'Commandes',
    items: [
      {
        question: 'Comment passer une commande ?',
        answer:
          'Ajoutez les produits souhaités à votre panier, puis suivez les étapes de paiement. Vous pouvez payer par carte bancaire, virement ou PayPal. Une confirmation de commande vous sera envoyée par email.',
      },
      {
        question: 'Puis-je modifier ou annuler ma commande ?',
        answer:
          'Vous pouvez modifier ou annuler votre commande tant qu\'elle n\'a pas été expédiée. Contactez notre service client par email ou téléphone le plus rapidement possible.',
      },
      {
        question: 'Proposez-vous des devis personnalisés ?',
        answer:
          'Oui, nous établissons des devis gratuits pour les commandes professionnelles. Contactez-nous via la page contact avec vos besoins détaillés et nous vous répondrons sous 24h.',
      },
      {
        question: 'Quels moyens de paiement acceptez-vous ?',
        answer:
          'Nous acceptons les cartes bancaires (Visa, Mastercard), PayPal et le virement bancaire. Pour les professionnels, le paiement sur facture est possible après validation de votre compte.',
      },
    ],
  },
  {
    title: 'Livraison',
    items: [
      {
        question: 'Quels sont les délais de livraison ?',
        answer:
          'La livraison standard est de 3 à 5 jours ouvrables. La livraison express est disponible en 24 à 48h. Le Click & Collect est disponible sous 2h dans nos locaux.',
      },
      {
        question: 'Livrez-vous en dehors de la France métropolitaine ?',
        answer:
          'Oui, nous livrons en DOM-TOM et à l\'international. Les tarifs et délais sont calculés sur devis. Contactez-nous pour obtenir un chiffrage précis.',
      },
      {
        question: 'Comment suivre ma commande ?',
        answer:
          'Un email de suivi avec le numéro de tracking vous est envoyé dès l\'expédition de votre commande. Vous pouvez suivre votre colis en temps réel sur le site du transporteur.',
      },
    ],
  },
  {
    title: 'Produits',
    items: [
      {
        question: 'Vos produits sont-ils certifiés ?',
        answer:
          'Oui, tous nos produits sont conformes aux directives européennes et disposent du marquage CE. Les élingues, manilles et accessoires de levage respectent les normes EN 1492, EN 13414 et EN 818.',
      },
      {
        question: 'Proposez-vous des produits sur mesure ?',
        answer:
          'Oui, nous pouvons fournir des élingues et des accessoires sur mesure selon vos spécifications. Contactez notre équipe technique avec un cahier des charges pour un devis.',
      },
      {
        question: 'Comment choisir la bonne CMU pour mon matériel ?',
        answer:
          'La Charge Maximale d\'Utilisation (CMU) doit être supérieure au poids de la charge à lever, en tenant compte du coefficient de sécurité et de l\'angle d\'élingage. Notre équipe technique peut vous conseiller gratuitement.',
      },
    ],
  },
  {
    title: 'Certifications & Garanties',
    items: [
      {
        question: 'Quelle est la durée de garantie de vos produits ?',
        answer:
          'Nos produits bénéficient d\'une garantie constructeur de 12 à 24 mois selon les références. La garantie couvre les défauts de fabrication et de matériaux, hors usure normale.',
      },
      {
        question: 'Fournissez-vous les certificats de conformité ?',
        answer:
          'Oui, chaque produit de levage est livré avec son certificat de conformité et son procès-verbal d\'essai. Ces documents sont également téléchargeables depuis votre espace client.',
      },
      {
        question: 'À quelle fréquence faut-il contrôler le matériel de rigging ?',
        answer:
          'La réglementation impose un contrôle périodique tous les 12 mois pour les accessoires de levage. Nous recommandons une inspection visuelle avant chaque utilisation et un contrôle approfondi semestriel.',
      },
    ],
  },
];

export default function FaqPage() {
  const allFaqItems = faqSections.flatMap((s) => s.items);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(allFaqItems)) }}
      />
      {/* Hero compact */}
      <section className="relative flex min-h-[40vh] items-center overflow-hidden bg-dark-900">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:pb-28 md:pt-48">
          <Breadcrumbs
            items={[
              { label: 'Accueil', href: '/' },
              { label: 'FAQ' },
            ]}
          />
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-yellow-electric">
            Questions fréquentes
          </p>
          <h1 className="mt-4 font-heading text-5xl font-bold text-white md:text-7xl">
            FAQ
          </h1>
          <p className="mt-4 max-w-xl text-lg text-dark-300">
            Retrouvez les réponses aux questions les plus posées par nos clients.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-electric" />
      </section>

      {/* FAQ sections */}
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
          {faqSections.map((section) => (
            <div key={section.title} className="mb-12 last:mb-0">
              <div className="mb-6 flex items-center gap-3">
                <div className="h-1 w-8 bg-yellow-electric" />
                <h2 className="font-heading text-2xl font-bold text-dark-900">
                  {section.title}
                </h2>
              </div>
              <Accordion items={section.items} />
            </div>
          ))}
        </div>
      </section>

      {/* CTA contact */}
      <section className="bg-yellow-electric">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-16 text-center md:py-20">
          <h2 className="font-heading text-3xl font-bold text-dark-900 md:text-4xl">
            Vous n&apos;avez pas trouvé votre réponse ?
          </h2>
          <p className="max-w-md text-dark-700">
            Notre équipe est là pour vous aider. N&apos;hésitez pas à nous
            contacter, nous répondons sous 24h.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center bg-dark-900 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-dark-800"
          >
            Nous contacter
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
