import { Cpu, Radio, Database } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import CurrentLine from "@/components/ui/CurrentLine";

const LAYERS = [
  { icon: Cpu, label: "Onboard controller", metric: "40ms telemetry cycle" },
  { icon: Radio, label: "Fleet network", metric: "11-city mesh coverage" },
  { icon: Database, label: "Control room", metric: "Real-time fault detection" },
];

export default function Technology() {
  return (
    <section className="section-pad" id="technology">
      <div className="container-content">
        <Reveal>
          <SectionHeading
            eyebrow="Technology"
            title="A telemetry stack we built, not licensed."
            body="Every vehicle streams battery health, motor load, and location data back to our control room. It's the same system that triggers a swap dispatch before a rider even notices low charge."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card-glass mt-14 rounded-lg p-8 md:p-12">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              {LAYERS.map((layer, i) => (
                <div key={layer.label} className="relative">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-white/[0.04]">
                    <layer.icon className="h-5 w-5 text-ion" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-text">
                    {layer.label}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-volt">{layer.metric}</p>
                  {i < LAYERS.length - 1 && (
                    <div className="mt-6 hidden md:block">
                      <CurrentLine />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
