import type { Metadata } from "next";
import { Handshake } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { PARTNER_TYPES, PARTNER_PROCESS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Partner with FiEV Mobility as a hub or real estate partner, hardware supplier, financial partner, or city/government body. Explore partnership categories and how to apply.",
  alternates: { canonical: "https://www.fievmobility.com/partner-with-us" },
};

export default function PartnerWithUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner With Us"
        title="Build India's EV infrastructure with us."
        body="FiEV grows through partnerships — with property owners who host our hubs, suppliers who build our hardware, and institutions who share our goal of electrifying urban mobility."
      />

      <section className="section-pad">
        <div className="container-content grid grid-cols-1 gap-5 sm:grid-cols-2">
          {PARTNER_TYPES.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="card-glass flex items-start gap-5 rounded-lg p-7">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white/[0.04]">
                  <Handshake className="h-5 w-5 text-ion" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-text">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{p.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad border-t border-line bg-panel/30">
        <div className="container-content">
          <Reveal>
            <SectionHeading eyebrow="How It Works" title="From first contact to a live partnership." align="center" className="mx-auto" />
          </Reveal>
          <div className="relative mt-16 grid grid-cols-1 gap-10 md:grid-cols-4">
            <div className="absolute left-0 right-0 top-6 hidden h-px bg-line md:block" aria-hidden="true" />
            {PARTNER_PROCESS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="relative flex flex-col items-start md:items-center md:text-center">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-ink font-mono text-sm font-semibold text-volt">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-text">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted md:max-w-[220px]">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad text-center">
        <div className="container-content">
          <Reveal>
            <h2 className="mx-auto max-w-lg text-balance font-display text-3xl font-semibold text-text md:text-4xl">
              Ready to explore a partnership?
            </h2>
            <div className="mt-8">
              <Button href="/contact" variant="primary" showArrow>
                Start the Conversation
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
