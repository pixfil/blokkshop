import type { Metafield } from "lib/shopify/types";

const METAFIELD_LABELS: Record<string, string> = {
  poids: "Poids",
  materiau: "Matériau",
  certification: "Certification",
  longueur: "Longueur",
  diametre: "Diamètre",
  reference_fabricant: "Ref. fabricant",
  marque: "Marque",
  norme: "Norme",
};

export function ProductSpecsTable({
  metafields,
}: {
  metafields: Metafield[];
}) {
  if (!metafields.length) return null;

  return (
    <table className="w-full text-sm">
      <tbody>
        {metafields.map((mf) => (
          <tr key={mf.key} className="border-b border-neutral-100">
            <td className="py-3 pr-4 font-medium text-dark-500">
              {METAFIELD_LABELS[mf.key] || mf.key}
            </td>
            <td className="py-3 font-mono text-dark-900">{mf.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
