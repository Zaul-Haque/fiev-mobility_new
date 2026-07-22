import type { Metadata } from "next";
import { Battery, Gauge, Timer, Weight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import CTA from "@/components/sections/CTA";
import { FLEET, FLEET_FEATURES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Fleet",
  description:
    "Explore the FiEV fleet — FiEV Dash, Glide, Haul, and Tour. Real-time telemetry, IP-rated builds, and standardised swappable batteries across every vehicle class.",
  alternates: { canonical: "https://www.fievmobility.com/fleet" },
};

export default function FleetPage() {
  return (
    <>
      <PageHero
        eyebrow="The Fleet"
        title="Four vehicle classes. One telemetry standard."
        body="Every FiEV vehicle — whichever class you ride — reports the same real-time diagnostics to our control room and shares the same swappable battery standard."
      />

      <section className="section-pad">
        <div className="container-content space-y-6">
          {FLEET.map((v, i) => (
            <Reveal key={v.name} delay={i * 0.06}>
              <div className="card-glass grid grid-cols-1 gap-8 rounded-lg p-7 md:grid-cols-[1fr_1.4fr] md:p-9">
                <div>
                  <span className="eyebrow">{v.category}</span>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-text">{v.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">{v.idealFor}</p>
                  <div className="mt-6">
                    <Button href="/contact" variant="secondary" showArrow className="!px-5 !py-2.5 text-sm">
                      Check availability
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 border-t border-line pt-6 md:border-l md:border-t-0 md:pl-9 md:pt-0">
                  <Spec icon={Battery} label="Range" value={v.range} accent="text-volt" />
                  <Spec icon={Gauge} label="Top speed" value={v.topSpeed} accent="text-ion" />
                  <Spec icon={Timer} label="Fast charge" value={v.chargeTime} accent="text-text" />
                  <Spec icon={Weight} label="Battery swap" value="< 90 seconds" accent="text-text" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad border-t border-line bg-panel/30">
        <div className="container-content">
          <Reveal>
            <SectionHeading
              eyebrow="Under the Hood"
              title="Every vehicle runs the same telemetry backbone."
              align="center"
              className="mx-auto"
            />
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {FLEET_FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <div className="rounded-lg border border-line p-6">
                  <h3 className="font-display text-base font-semibold text-text">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

function Spec({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: typeof Battery;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div>
      <span className="inline-flex items-center gap-1.5 text-xs text-text-faint">
        <Icon className="h-3.5 w-3.5" aria-hidden="true" /> {label}
      </span>
      <p className={`mt-1.5 font-mono text-lg font-medium ${accent}`}>{value}</p>
    </div>
  );
}
