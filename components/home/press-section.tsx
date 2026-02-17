import Image from 'next/image';

const PRESS_ITEMS = [
  {
    name: 'Sono Magazine',
    logo: '/images/press/sono-magazine.svg',
    quote: '"Blokk Shop s\'impose comme une référence pour l\'équipement d\'escalade et de travail en hauteur."',
    url: '#',
  },
  {
    name: 'SLU',
    logo: '/images/press/slu.svg',
    quote: '"Un catalogue complet de matériel certifié, avec un service technique irréprochable."',
    url: '#',
  },
  {
    name: 'Régie Technique',
    logo: '/images/press/regie-technique.svg',
    quote: '"La qualité du matériel et la réactivité du service client font la différence."',
    url: '#',
  },
  {
    name: 'Spectacle Vivant',
    logo: '/images/press/spectacle-vivant.svg',
    quote: '"Un partenaire de confiance pour les professionnels du spectacle."',
    url: '#',
  },
];

export function PressSection() {
  return (
    <section id="presse" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mb-10 text-center">
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-dark-400">
            Presse
          </p>
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            Ils parlent de nous
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRESS_ITEMS.map((item) => (
            <a
              key={item.name}
              href={item.url}
              className="group block border border-neutral-200 p-6 transition-all hover:border-accent hover:shadow-lg"
            >
              {/* Logo placeholder */}
              <div className="mb-4 flex h-12 items-center justify-center grayscale transition-all group-hover:grayscale-0">
                <span className="font-heading text-lg font-bold text-dark-400 transition-colors group-hover:text-dark-900">
                  {item.name}
                </span>
              </div>

              {/* Quote */}
              <blockquote className="text-sm italic leading-relaxed text-dark-500 group-hover:text-dark-700">
                {item.quote}
              </blockquote>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
