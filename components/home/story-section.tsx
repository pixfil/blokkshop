import Link from "next/link";

export function StorySection() {
  return (
    <section className="bg-accent">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        {/* Text side */}
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-dark-600">
            Équipement d&apos;escalade et travail en hauteur
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-dark-900 md:text-4xl lg:text-5xl">
            Toujours innover,
            <br />
            ne jamais compromettre
            <br />
            la sécurité.
          </h2>
          <p className="mt-6 max-w-md text-dark-700">
            Nous fournissons de l&apos;équipement d&apos;escalade et EPI
            certifié pour les grimpeurs, cordistes et professionnels du
            travail en hauteur. Qualité, conformité et passion de la
            verticalité sont au c&#339;ur de notre engagement.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-block bg-dark-900 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-dark-800"
          >
            Notre histoire
          </Link>
        </div>

        {/* Image collage side */}
        <div className="relative h-[400px] md:h-[500px]">
          <div className="absolute right-0 top-0 h-[70%] w-[60%] overflow-hidden">
            <img
              src="/images/hero/fond-escalade-02.jpg"
              alt="Équipement d'escalade"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-0 h-[55%] w-[55%] overflow-hidden border-4 border-accent">
            <img
              src="/images/hero/fond-escalade-01.jpg"
              alt="Matériel de travail en hauteur"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
