import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-dark-900">
      {/* Background image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-dark-900/80 to-dark-900/40" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:py-32">
        <div className="max-w-3xl">
          <p className="mb-4 font-mono text-sm uppercase tracking-widest text-yellow-electric">
            Équipement professionnel certifié
          </p>
          <h1 className="font-heading text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-7xl lg:text-8xl">
            Matériel de
            <br />
            <span className="text-yellow-electric">rigging</span>
            <br />
            professionnel
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-dark-300 md:text-xl">
            Élingues, manilles, moteurs de levage et accessoires certifiés pour
            le spectacle et l&apos;événementiel.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/catalogue"
              className="inline-flex items-center bg-yellow-electric px-8 py-4 text-sm font-bold uppercase tracking-wider text-dark-900 transition-all hover:bg-yellow-hover"
            >
              Découvrir le catalogue
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center border-2 border-white px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-white hover:text-dark-900"
            >
              Demander un devis
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-electric" />
    </section>
  );
}
