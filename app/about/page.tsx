import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import CTA from "@/components/sections/CTA";
import { MISSION_VALUES, COMPANY_TIMELINE, LEADERSHIP, STATISTICS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "FiEV Mobility is building India's electric mobility infrastructure from the ground up — our own fleet, battery-swap network, and telemetry platform. Learn our story.",
  alternates: { canonical: "https://www.fievmobility.com/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About FiEV"
        title="We're building the infrastructure layer for electric mobility in India."
        body="Not a scooter-rental app with a green logo — a technology company that owns its fleet, its swap network, and the data that keeps both running."
      />

      <section className="section-pad">
        <div className="container-content grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Our Mission"
              title="Make electric the obvious choice, not the idealistic one."
              body="Two-wheelers move more of India than any other vehicle class. We believe the fastest path to lower emissions isn't asking people to sacrifice convenience for sustainability — it's building electric infrastructure that's simply better on cost, uptime, and reliability."
            />
          </Reveal>
          <div className="space-y-5">
            {MISSION_VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="card-glass rounded-lg p-6">
                  <h3 className="font-display text-lg font-semibold text-text">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-line bg-panel/30">
        <div className="container-content">
          <Reveal>
            <SectionHeading eyebrow="Our Story" title="From 40 scooters to a national network." align="center" className="mx-auto" />
          </Reveal>
          <div className="mx-auto mt-16 max-w-3xl">
            {COMPANY_TIMELINE.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.06}>
                <div className="flex gap-6 border-l border-line pb-12 pl-8 last:pb-0">
                  <div className="relative -ml-[calc(2rem+5px)] mt-1 flex h-2.5 w-2.5 shrink-0 rounded-full bg-volt" />
                  <div className="-mt-1">
                    <span className="font-mono text-sm text-volt">{item.year}</span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-text">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-content">
          <Reveal>
            <SectionHeading eyebrow="Leadership" title="The team building the network." />
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP.map((person, i) => (
              <Reveal key={person.name} delay={i * 0.08}>
                <div className="card-glass rounded-lg p-6">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-br from-ion/30 to-volt/20" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-base font-semibold text-text">{person.name}</h3>
                  <p className="mt-0.5 text-xs text-volt">{person.role}</p>
                  <p className="mt-2 text-xs leading-relaxed text-text-faint">{person.focus}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-panel/40 py-16">
        <div className="container-content grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATISTICS.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <p className="font-display text-3xl font-semibold text-text md:text-4xl">{s.value}</p>
              <p className="mt-2 text-sm text-text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
