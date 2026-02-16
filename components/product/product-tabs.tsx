"use client";

import { Tab } from "@headlessui/react";
import clsx from "clsx";
import Prose from "components/prose";
import { ProductSpecsTable } from "./product-specs-table";
import type { Metafield } from "lib/shopify/types";

export function ProductTabs({
  descriptionHtml,
  metafields,
}: {
  descriptionHtml: string;
  metafields: Metafield[];
}) {
  const tabs = [
    { name: "Description", id: "description" },
    { name: "Spécifications", id: "specifications" },
    { name: "Livraison", id: "livraison" },
  ];

  return (
    <Tab.Group>
      <Tab.List className="flex border-b border-neutral-200">
        {tabs.map((tab) => (
          <Tab
            key={tab.id}
            className={({ selected }) =>
              clsx(
                "px-4 py-3 text-sm font-medium transition-colors focus:outline-none",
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
        <Tab.Panel>
          {descriptionHtml ? (
            <Prose className="text-sm leading-tight" html={descriptionHtml} />
          ) : (
            <p className="text-sm text-dark-400">Aucune description disponible.</p>
          )}
        </Tab.Panel>
        <Tab.Panel>
          {metafields.length > 0 ? (
            <ProductSpecsTable metafields={metafields} />
          ) : (
            <p className="text-sm text-dark-400">
              Aucune spécification technique disponible.
            </p>
          )}
        </Tab.Panel>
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
          </div>
        </Tab.Panel>
      </Tab.Panels>
    </Tab.Group>
  );
}
