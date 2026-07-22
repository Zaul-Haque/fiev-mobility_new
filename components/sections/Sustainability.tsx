import { Leaf } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { SUSTAINABILITY_STATS } from "@/lib/data";

export default function Sustainability() {
  return (
    <section className="section-pad" id="sustainability">
      <div className="container-content">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="eyebrow mb-4 inline-flex items-center gap-2">
              <Leaf className="h-3.5 w-3.5" aria-hidden="true" /> Sustainability
            </span>
            <h2 className="text-balance font-display text-3xl font-semibold leading-[1.1] text-text md:text-4xl lg:text-5xl">
              Every ride is a tailpipe emission that never happened.
            </h2>
            <p className="mt-5 text-balance text-base leading-relaxed text-text-muted md:text-lg">
              Our charging hubs run on renewable-sourced power, and our fleet-management system
              tracks displaced fuel and avoided emissions at the city level — figures we publish,
              not estimate.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {SUSTAINABILITY_STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="card-glass rounded-lg p-6">
                  <p className="font-display text-3xl font-semibold text-text md:text-4xl">
                    {s.value}
                    <span className="text-volt">{s.unit}</span>
                  </p>
                  <p className="mt-2 text-sm text-text-muted">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
