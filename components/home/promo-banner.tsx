import Link from "next/link";

export function PromoBanner() {
  return (
    <section className="bg-dark-900">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="relative overflow-hidden bg-yellow-electric p-10 md:p-16">
          {/* Decorative elements */}
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-dark-900/5" />
          <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-dark-900/5" />

          <div className="relative z-10 flex flex-col items-center gap-8 md:flex-row md:justify-between">
            <div className="text-center md:text-left">
              <p className="font-mono text-xs uppercase tracking-widest text-dark-600">
                Professionnels du spectacle
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-dark-900 md:text-4xl">
                Besoin d&apos;un devis sur mesure ?
              </h2>
              <p className="mt-3 max-w-lg text-dark-700">
                Notre équipe vous accompagne dans le choix de votre matériel et
                vous propose des tarifs adaptés à vos projets.
              </p>
            </div>
            <Link
              href="/contact"
              className="flex-none bg-dark-900 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-dark-800"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
