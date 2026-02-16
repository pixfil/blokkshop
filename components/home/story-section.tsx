import Link from "next/link";

export function StorySection() {
  return (
    <section className="bg-yellow-electric">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        {/* Text side */}
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-dark-600">
            Équipement professionnel pour le spectacle
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-dark-900 md:text-4xl lg:text-5xl">
            Toujours innover,
            <br />
            ne jamais compromettre
            <br />
            la sécurité.
          </h2>
          <p className="mt-6 max-w-md text-dark-700">
            Nous fournissons du matériel de rigging certifié pour les
            professionnels du spectacle et de l&apos;événementiel. Qualité,
            conformité et expertise technique sont au c&#339;ur de notre
            engagement.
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
              src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80"
              alt="Matériel de rigging"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-0 h-[55%] w-[55%] overflow-hidden border-4 border-yellow-electric">
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80"
              alt="Espace de travail"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
