import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { HOW_IT_WORKS } from "@/lib/data";

export default function HowItWorks() {
  return (
    <section className="section-pad border-t border-line bg-panel/30" id="how-it-works">
      <div className="container-content">
        <Reveal>
          <SectionHeading
            eyebrow="How It Works"
            title="From download to ride, in under three minutes."
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="relative mt-16 grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
          <div
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent md:block"
            aria-hidden="true"
          />
          {HOW_IT_WORKS.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <div className="relative flex flex-col items-start md:items-center md:text-center">
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-ink font-mono text-sm font-semibold text-volt">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-text">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted md:max-w-[220px]">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
