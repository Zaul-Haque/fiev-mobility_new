import { Battery, Gauge, Timer } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { FLEET } from "@/lib/data";

export default function FleetSection() {
  return (
    <section className="section-pad" id="fleet">
      <div className="container-content">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="The Fleet"
              title="Four vehicle classes, one telemetry standard."
              body="Every FiEV vehicle — regardless of class — reports the same real-time diagnostics to our control room."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/fleet" variant="secondary" showArrow className="shrink-0">
              View full fleet specs
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FLEET.map((v, i) => (
            <Reveal key={v.name} delay={i * 0.08}>
              <div className="card-glass flex h-full flex-col rounded-lg p-6">
                <span className="eyebrow">{v.category}</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-text">{v.name}</h3>
                <div className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
                  <div className="flex items-center justify-between text-text-muted">
                    <span className="inline-flex items-center gap-2">
                      <Battery className="h-4 w-4 text-volt" aria-hidden="true" /> Range
                    </span>
                    <span className="font-mono text-text">{v.range}</span>
                  </div>
                  <div className="flex items-center justify-between text-text-muted">
                    <span className="inline-flex items-center gap-2">
                      <Gauge className="h-4 w-4 text-ion" aria-hidden="true" /> Top speed
                    </span>
                    <span className="font-mono text-text">{v.topSpeed}</span>
                  </div>
                  <div className="flex items-center justify-between text-text-muted">
                    <span className="inline-flex items-center gap-2">
                      <Timer className="h-4 w-4 text-text-faint" aria-hidden="true" /> Charge
                    </span>
                    <span className="font-mono text-text">{v.chargeTime}</span>
                  </div>
                </div>
                <p className="mt-5 text-xs leading-relaxed text-text-faint">{v.idealFor}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
