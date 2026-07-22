import { Building2, GraduationCap, Truck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

const SEGMENTS = [
  {
    icon: Building2,
    title: "Corporate Commute",
    body: "Give employees zero-cost-to-them EV access with consolidated monthly billing and a usage dashboard for your admin team.",
  },
  {
    icon: GraduationCap,
    title: "Campus Mobility",
    body: "Deploy a managed fleet across your campus with geofenced zones, student-ID verification, and dedicated support.",
  },
  {
    icon: Truck,
    title: "Delivery Fleets",
    body: "Cut per-delivery cost with FiEV Haul units and priority battery-swap access at your operating hubs.",
  },
];

export default function BusinessSolutionsSection() {
  return (
    <section className="section-pad border-t border-line bg-panel/30" id="business">
      <div className="container-content">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <Reveal>
            <SectionHeading
              eyebrow="Business Solutions"
              title="Fleet infrastructure for organizations, not just individual riders."
              body="From a 40-rider campus pilot to a citywide delivery fleet, our business team designs the deployment around your operations."
            />
            <div className="mt-8">
              <Button href="/business-solutions" variant="primary" showArrow>
                Talk to our Business Team
              </Button>
            </div>
          </Reveal>

          <div className="space-y-4">
            {SEGMENTS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="card-glass flex items-start gap-5 rounded-lg p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white/[0.04]">
                    <s.icon className="h-5 w-5 text-volt" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-text">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
