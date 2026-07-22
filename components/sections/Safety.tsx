import { ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { SAFETY_FEATURES } from "@/lib/data";

export default function Safety() {
  return (
    <section className="section-pad border-t border-line bg-panel/30" id="safety">
      <div className="container-content">
        <Reveal>
          <SectionHeading
            eyebrow="Safety"
            title="Safety measured in data, not marketing copy."
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SAFETY_FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="flex items-start gap-4 rounded-lg border border-line p-6">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-volt" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-semibold text-text">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{f.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
