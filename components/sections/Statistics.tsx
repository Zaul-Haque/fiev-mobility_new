import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";
import { STATISTICS } from "@/lib/data";

export default function Statistics() {
  return (
    <section className="section-pad border-y border-line bg-panel/40" id="statistics">
      <div className="container-content">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATISTICS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center md:text-left">
              <CountUp
                value={s.value}
                className="block font-display text-4xl font-semibold text-text md:text-5xl"
              />
              <p className="mt-2 text-sm text-text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
