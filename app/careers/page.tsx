import type { Metadata } from "next";
import { MapPin, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { CAREERS_VALUES, CAREER_BENEFITS, OPEN_ROLES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join FiEV Mobility. We're hiring across hardware, engineering, design, operations, and sales to build India's electric mobility infrastructure.",
  alternates: { canonical: "https://www.fievmobility.com/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build infrastructure that carries real people to real places."
        body="We're a small team shipping to real streets, fast. If you want ownership over a problem instead of a slice of one, this is that kind of company."
      />

      <section className="section-pad">
        <div className="container-content">
          <Reveal>
            <SectionHeading eyebrow="How We Work" title="Three things that shape how we build." />
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CAREERS_VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="card-glass h-full rounded-lg p-7">
                  <h3 className="font-display text-lg font-semibold text-text">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-line bg-panel/30">
        <div className="container-content">
          <Reveal>
            <SectionHeading eyebrow="Benefits" title="What you get, beyond the work itself." align="center" className="mx-auto" />
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER_BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="rounded-lg border border-line p-6 text-center">
                  <h3 className="font-display text-base font-semibold text-text">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-content">
          <Reveal>
            <SectionHeading eyebrow="Open Roles" title="Where we're hiring right now." />
          </Reveal>
          <div className="mt-12 divide-y divide-line border-y border-line">
            {OPEN_ROLES.map((role, i) => (
              <Reveal key={role.title} delay={i * 0.05}>
                <a
                  href={`mailto:careers@fievmobility.com?subject=Application: ${encodeURIComponent(role.title)}`}
                  className="group flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-display text-lg font-medium text-text">{role.title}</h3>
                    <p className="mt-1 flex items-center gap-3 text-xs text-text-faint">
                      <span>{role.team}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" aria-hidden="true" /> {role.location}
                      </span>
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-volt opacity-0 transition-opacity group-hover:opacity-100">
                    Apply <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-text-faint">
            Don&apos;t see a fit?{" "}
            <a href="mailto:careers@fievmobility.com" className="text-volt underline underline-offset-4">
              Write to us anyway
            </a>{" "}
            — tell us what you&apos;d want to build.
          </p>
        </div>
      </section>
    </>
  );
}
