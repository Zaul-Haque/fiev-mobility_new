import { Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="section-pad" id="testimonials">
      <div className="container-content">
        <Reveal>
          <SectionHeading eyebrow="Testimonials" title="Riders and partners, in their own words." />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="card-glass flex h-full flex-col rounded-lg p-7">
                <Quote className="h-6 w-6 text-volt" aria-hidden="true" />
                <blockquote className="mt-5 flex-1 text-balance text-sm leading-relaxed text-text">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-5">
                  <p className="text-sm font-semibold text-text">{t.name}</p>
                  <p className="mt-0.5 text-xs text-text-faint">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
