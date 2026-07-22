import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { WHY_FIEV } from "@/lib/data";

export default function WhyFiev() {
  return (
    <section className="section-pad" id="why-fiev">
      <div className="container-content">
        <Reveal>
          <SectionHeading
            eyebrow="Why FiEV"
            title="We didn't rent a fleet. We built the infrastructure around it."
            body="Most EV rental apps sit on top of someone else's hardware. FiEV owns the telemetry, the swap network, and the servicing pipeline — which is the only way the numbers below are possible."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {WHY_FIEV.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="card-glass h-full rounded-lg p-7 md:p-8">
                <div className="mb-5 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-semibold text-volt">{item.stat}</span>
                  <span className="font-mono text-xs text-text-faint">{item.statLabel}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-text">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
