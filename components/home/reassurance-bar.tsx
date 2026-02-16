import {
  TruckIcon,
  ShieldCheckIcon,
  CreditCardIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

const items = [
  {
    icon: TruckIcon,
    title: "Livraison rapide",
    description: "Expédition sous 24-48h",
  },
  {
    icon: CreditCardIcon,
    title: "Paiement sécurisé",
    description: "CB, virement, bon de commande",
  },
  {
    icon: ShieldCheckIcon,
    title: "Matériel certifié",
    description: "Normes CE et conformité",
  },
  {
    icon: PhoneIcon,
    title: "Support expert",
    description: "Conseils techniques dédiés",
  },
];

export function ReassuranceBar() {
  return (
    <section className="bg-dark-900 py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
        {items.map((item) => (
          <div key={item.title} className="flex flex-col items-center text-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border-2 border-yellow-electric/30">
              <item.icon className="h-7 w-7 text-yellow-electric" />
            </div>
            <p className="text-sm font-bold uppercase tracking-wide text-white">
              {item.title}
            </p>
            <p className="mt-1 text-xs text-dark-400">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
