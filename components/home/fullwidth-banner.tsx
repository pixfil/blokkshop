import Link from "next/link";

export function FullwidthBanner() {
  return (
    <section className="relative flex min-h-[50vh] items-end overflow-hidden bg-dark-900 md:min-h-[60vh]">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1920&q=80')",
          filter: "grayscale(100%)",
        }}
      />
      <div className="absolute inset-0 bg-dark-900/40" />

      {/* Content */}
      <div className="relative z-10 w-full px-6 pb-12 md:pb-16">
        <h2 className="font-heading text-5xl font-bold text-yellow-electric sm:text-7xl md:text-8xl lg:text-9xl">
          SÉCURITÉ
        </h2>
        <p className="mt-2 max-w-md text-sm italic text-dark-200 md:text-base">
          Matériel conforme aux normes européennes. Certifications CE et
          contrôles qualité rigoureux.
        </p>
        <Link
          href="/catalogue"
          className="mt-4 inline-block border-b border-white pb-0.5 text-sm font-medium text-white transition-colors hover:border-yellow-electric hover:text-yellow-electric"
        >
          Découvrir les produits
        </Link>
      </div>
    </section>
  );
}
