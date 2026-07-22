import { TRUSTED_BY } from "@/lib/data";

export default function TrustedBy() {
  const items = [...TRUSTED_BY, ...TRUSTED_BY];

  return (
    <section className="border-y border-line bg-panel/40 py-10" aria-label="Organizations that trust FiEV Mobility">
      <div className="container-content">
        <p className="mb-6 text-center font-mono text-xs uppercase tracking-[0.14em] text-text-faint">
          Trusted by universities, delivery networks, and enterprise fleets
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
        <div className="flex w-max animate-marquee gap-16">
          {items.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap font-display text-xl font-medium text-text-faint"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
