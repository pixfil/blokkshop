import { ArrowPathIcon, ShieldCheckIcon, TruckIcon } from "@heroicons/react/24/outline";

const items = [
  { icon: TruckIcon, text: "Livraison offerte dès 500\u202F\u20AC HT" },
  { icon: ArrowPathIcon, text: "Retours sous 14 jours" },
  { icon: ShieldCheckIcon, text: "Matériel certifié CE" },
];

export function ReassuranceBand() {
  return (
    <div className="bg-neutral-100 py-3">
      <div className="mx-auto flex max-w-(--breakpoint-2xl) flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 text-sm text-neutral-700">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-1.5">
            <item.icon className="h-4 w-4" />
            {item.text}
          </span>
        ))}
      </div>
    </div>
  );
}
