import CurrentLine from "@/components/ui/CurrentLine";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  body?: string;
}

export default function PageHero({ eyebrow, title, body }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-16 pt-16 md:pb-20 md:pt-24">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-ion/[0.08] blur-[130px]" />
      </div>
      <div className="container-content">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1 className="max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight text-text sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {body && (
          <p className="mt-5 max-w-xl text-balance text-base leading-relaxed text-text-muted md:text-lg">
            {body}
          </p>
        )}
      </div>
      <div className="mt-14">
        <CurrentLine className="opacity-40" />
      </div>
    </section>
  );
}
