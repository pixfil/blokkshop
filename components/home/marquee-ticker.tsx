const items = [
  { text: "BLOKK SHOP", filled: true },
  { text: "BAUDRIERS", filled: false },
  { text: "CORDES", filled: true },
  { text: "CASQUES", filled: false },
  { text: "MOUSQUETONS", filled: true },
  { text: "HARNAIS", filled: false },
  { text: "CERTIFIÉ CE", filled: true },
  { text: "ESCALADE", filled: false },
];

export function MarqueeTicker() {
  const content = items.map((item, i) => (
    <span key={i} className="flex items-center gap-8">
      <span
        className={
          item.filled
            ? "font-heading text-5xl font-bold text-accent sm:text-6xl md:text-7xl lg:text-8xl"
            : "text-stroke font-heading text-5xl font-bold sm:text-6xl md:text-7xl lg:text-8xl"
        }
      >
        {item.text}
      </span>
      <span className="text-dark-300">&bull;</span>
    </span>
  ));

  return (
    <section className="overflow-hidden bg-white py-8 md:py-12">
      <div className="animate-marquee flex w-max items-center gap-8">
        {/* Duplicate for seamless loop */}
        {content}
        {content}
      </div>
    </section>
  );
}
