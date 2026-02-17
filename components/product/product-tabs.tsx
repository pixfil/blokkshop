"use client";

import { Tab } from "@headlessui/react";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import Prose from "components/prose";
import { Accordion } from "components/ui/accordion";
import { getChartForProduct } from "lib/constants/load-charts";
import type { Metafield } from "lib/shopify/types";
import { useState } from "react";
import { LoadChartModal } from "./load-chart-modal";
import { ProductSpecsTable } from "./product-specs-table";
import { SideDrawer } from "./side-drawer";

const PRODUCT_FAQ = [
  {
    question: "Vos produits sont-ils certifiés ?",
    answer:
      "Oui, tous nos produits sont conformes aux directives européennes et disposent du marquage CE. Les élingues, manilles et accessoires de levage respectent les normes EN 1492, EN 13414 et EN 818.",
  },
  {
    question: "Comment choisir la bonne CMU ?",
    answer:
      "La Charge Maximale d'Utilisation (CMU) doit être supérieure au poids de la charge à lever, en tenant compte du coefficient de sécurité et de l'angle d'élingage. Notre équipe technique peut vous conseiller gratuitement.",
  },
  {
    question: "Proposez-vous des produits sur mesure ?",
    answer:
      "Oui, nous pouvons fournir des élingues et des accessoires sur mesure selon vos spécifications. Contactez notre équipe technique avec un cahier des charges pour un devis.",
  },
];

const FULL_FAQ = [
  {
    title: "Commandes",
    items: [
      {
        question: "Comment passer une commande ?",
        answer:
          "Ajoutez les produits souhaités à votre panier, puis suivez les étapes de paiement. Vous pouvez payer par carte bancaire, virement ou PayPal.",
      },
      {
        question: "Puis-je modifier ou annuler ma commande ?",
        answer:
          "Vous pouvez modifier ou annuler votre commande tant qu'elle n'a pas été expédiée. Contactez notre service client le plus rapidement possible.",
      },
      {
        question: "Proposez-vous des devis personnalisés ?",
        answer:
          "Oui, nous établissons des devis gratuits pour les commandes professionnelles. Contactez-nous via la page contact.",
      },
    ],
  },
  {
    title: "Produits",
    items: PRODUCT_FAQ,
  },
  {
    title: "Livraison",
    items: [
      {
        question: "Quels sont les délais de livraison ?",
        answer:
          "Standard : 3 à 5 jours ouvrables. Express : 24 à 48h. Click & Collect : sous 2h.",
      },
      {
        question: "Livrez-vous hors France métropolitaine ?",
        answer:
          "Oui, nous livrons en DOM-TOM et à l'international. Tarifs et délais sur devis.",
      },
      {
        question: "Comment suivre ma commande ?",
        answer:
          "Un email de suivi avec le numéro de tracking vous est envoyé dès l'expédition.",
      },
    ],
  },
  {
    title: "Certifications & Garanties",
    items: [
      {
        question: "Quelle est la durée de garantie ?",
        answer:
          "12 à 24 mois selon les références. La garantie couvre les défauts de fabrication, hors usure normale.",
      },
      {
        question: "Fournissez-vous les certificats de conformité ?",
        answer:
          "Oui, chaque produit de levage est livré avec son certificat de conformité et son PV d'essai.",
      },
    ],
  },
];

export function ProductTabs({
  descriptionHtml,
  metafields,
}: {
  descriptionHtml: string;
  metafields: Metafield[];
}) {
  const [faqOpen, setFaqOpen] = useState(false);
  const [livraisonOpen, setLivraisonOpen] = useState(false);

  const hasCmu = metafields.some((m) => m.key === 'cmu');
  const loadChart = hasCmu ? getChartForProduct(metafields) : null;

  const tabs = [
    { name: "Description", id: "description" },
    { name: "Spécifications", id: "specifications" },
    { name: "FAQ", id: "faq" },
    { name: "Livraison", id: "livraison" },
  ];

  return (
    <>
      <Tab.Group>
        <Tab.List className="flex border-b border-neutral-200">
          {tabs.map((tab) => (
            <Tab
              key={tab.id}
              className={({ selected }) =>
                clsx(
                  "cursor-pointer border-0 bg-transparent px-4 py-3 text-sm font-medium outline-none ring-0 transition-colors",
                  selected
                    ? "border-b-2 border-yellow-electric text-dark-900"
                    : "text-dark-400 hover:text-dark-900",
                )
              }
            >
              {tab.name}
            </Tab>
          ))}
        </Tab.List>
        <Tab.Panels className="py-6">
          {/* Description */}
          <Tab.Panel>
            {descriptionHtml ? (
              <Prose className="text-sm leading-tight" html={descriptionHtml} />
            ) : (
              <p className="text-sm text-dark-400">Aucune description disponible.</p>
            )}
          </Tab.Panel>

          {/* Spécifications */}
          <Tab.Panel>
            {metafields.length > 0 ? (
              <>
                <ProductSpecsTable metafields={metafields} />
                {loadChart && (
                  <div className="mt-4">
                    <LoadChartModal chart={loadChart} />
                  </div>
                )}
              </>
            ) : (
              <p className="text-sm text-dark-400">
                Aucune spécification technique disponible.
              </p>
            )}
          </Tab.Panel>

          {/* FAQ */}
          <Tab.Panel>
            <div className="space-y-4 text-sm">
              <Accordion items={PRODUCT_FAQ} />
              <button
                onClick={() => setFaqOpen(true)}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-dark-900 underline underline-offset-4 transition-colors hover:text-yellow-electric"
              >
                Voir toutes les questions
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </Tab.Panel>

          {/* Livraison */}
          <Tab.Panel>
            <div className="space-y-4 text-sm">
              <p>
                <strong>Livraison standard :</strong> 3 à 5 jours ouvrables.
              </p>
              <p>
                <strong>Livraison express :</strong> 24 à 48h (sous réserve de
                disponibilité).
              </p>
              <p>
                Les frais de livraison sont calculés au moment du paiement en
                fonction du poids et de la destination.
              </p>
              <button
                onClick={() => setLivraisonOpen(true)}
                className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-dark-900 underline underline-offset-4 transition-colors hover:text-yellow-electric"
              >
                Tout voir sur la livraison
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>

      {/* Volet FAQ */}
      <SideDrawer isOpen={faqOpen} onClose={() => setFaqOpen(false)} title="FAQ">
        {FULL_FAQ.map((section) => (
          <div key={section.title} className="mb-8 last:mb-0">
            <div className="mb-4 flex items-center gap-2">
              <div className="h-1 w-6 bg-yellow-electric" />
              <h3 className="text-base font-bold text-dark-900">{section.title}</h3>
            </div>
            <Accordion items={section.items} />
          </div>
        ))}
      </SideDrawer>

      {/* Volet Livraison */}
      <SideDrawer
        isOpen={livraisonOpen}
        onClose={() => setLivraisonOpen(false)}
        title="Livraison & Retours"
      >
        <div className="space-y-8">
          {/* Modes de livraison */}
          <div>
            <h3 className="mb-4 text-base font-bold text-dark-900">
              Modes de livraison
            </h3>
            <div className="space-y-4">
              {[
                { title: "Standard", delay: "3 à 5 jours ouvrables", desc: "Livraison par transporteur professionnel. Suivi en temps réel inclus." },
                { title: "Express", delay: "24 à 48h", desc: "Pour vos urgences chantier. Disponible en France métropolitaine." },
                { title: "Click & Collect", delay: "Sous 2h", desc: "Retirez votre commande directement dans nos locaux." },
              ].map((mode) => (
                <div key={mode.title} className="rounded border border-neutral-200 p-4">
                  <div className="flex items-baseline justify-between">
                    <h4 className="font-bold text-dark-900">{mode.title}</h4>
                    <span className="text-xs font-medium text-yellow-electric">{mode.delay}</span>
                  </div>
                  <p className="mt-1 text-sm text-dark-500">{mode.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tarifs */}
          <div>
            <h3 className="mb-4 text-base font-bold text-dark-900">Tarifs</h3>
            <div className="overflow-hidden rounded border border-neutral-200">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-dark-900 text-white">
                    <th className="px-4 py-3 text-xs font-semibold">Commande</th>
                    <th className="px-4 py-3 text-xs font-semibold">Standard</th>
                    <th className="px-4 py-3 text-xs font-semibold">Express</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  <tr>
                    <td className="px-4 py-3 font-medium">&lt; 150&nbsp;&euro; HT</td>
                    <td className="px-4 py-3">9,90&nbsp;&euro;</td>
                    <td className="px-4 py-3">19,90&nbsp;&euro;</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">150 - 500&nbsp;&euro; HT</td>
                    <td className="px-4 py-3">5,90&nbsp;&euro;</td>
                    <td className="px-4 py-3">14,90&nbsp;&euro;</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">&gt; 500&nbsp;&euro; HT</td>
                    <td className="px-4 py-3 font-bold text-dark-900">Gratuit</td>
                    <td className="px-4 py-3">9,90&nbsp;&euro;</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Retours */}
          <div>
            <h3 className="mb-4 text-base font-bold text-dark-900">Politique de retours</h3>
            <div className="space-y-3 text-sm text-dark-500">
              <p>
                <strong className="text-dark-900">Délai :</strong> 14 jours à compter de la
                réception. Produit dans son emballage d&apos;origine, non utilisé.
              </p>
              <p>
                <strong className="text-dark-900">Conditions :</strong> Les produits sur mesure
                ou coupés ne sont pas repris.
              </p>
              <p>
                <strong className="text-dark-900">Procédure :</strong> Contactez notre service
                client. Étiquette de retour prépayée fournie. Remboursement sous 5 jours ouvrables.
              </p>
            </div>
          </div>
        </div>
      </SideDrawer>
    </>
  );
}
