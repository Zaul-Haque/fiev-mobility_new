import type { Metadata } from "next";
import { Building2, GraduationCap, Truck, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Business Solutions",
  description:
    "FiEV Business Solutions provides managed EV fleets for corporate commute programs, university campuses, and delivery partner networks — with dashboards, dedicated support, and consolidated billing.",
  alternates: { canonical: "https://www.fievmobility.com/business-solutions" },
};

const PLANS = [
  {
    icon: Building2,
    title: "Corporate Commute",
    body: "Give your employees subsidised or free EV access for daily commuting.",
    features: [
      "Consolidated monthly billing",
      "Usage dashboard for HR/admin teams",
      "Priority vehicle availability near office hubs",
      "Custom subsidy tiers per employee level",
    ],
  },
  {
    icon: GraduationCap,
    title: "Campus Mobility",
    body: "A managed fleet deployed across your campus with student-ID verification.",
    features: [
      "Geofenced campus-only ride zones",
      "Student-ID linked verification",
      "Semester or annual billing cycles",
      "Dedicated on-campus swap hub",
    ],
  },
  {
    icon: Truck,
    title: "Delivery Fleets",
    body: "Cut per-delivery cost with FiEV Haul units built for cargo runs.",
    features: [
      "Priority battery-swap access at operating hubs",
      "Cargo-box equipped FiEV Haul units",
      "Per-rider and per-route cost reporting",
      "Volume-based pricing for 20+ vehicle deployments",
    ],
  },
] as const;

const PROCESS = [
  { step: "01", title: "Share your requirements", body: "Tell us your rider count, city, and use case through the form below or a scheduled call." },
  { step: "02", title: "Custom proposal", body: "Our business team returns a proposal with pricing, deployment timeline, and SLA terms within 5 business days." },
  { step: "03", title: "Pilot deployment", body: "Most accounts start with a scoped pilot fleet before scaling to full deployment." },
  { step: "04", title: "Go live with reporting", body: "Your admin dashboard goes live alongside the fleet, with usage and cost reporting from day one." },
] as const;

export default function BusinessSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Solutions"
        title="Fleet infrastructure for organizations, not just individual riders."
        body="From a 40-rider campus pilot to a citywide delivery fleet, our business team designs the deployment around how your organization actually operates."
      />

      <section className="section-pad">
        <div className="container-content grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.title} delay={i * 0.08}>
              <div className="card-glass flex h-full flex-col rounded-lg p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-white/[0.04]">
                  <plan.icon className="h-5 w-5 text-volt" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-text">{plan.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{plan.body}</p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-text-muted">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-volt" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad border-t border-line bg-panel/30">
        <div className="container-content">
          <Reveal>
            <SectionHeading eyebrow="Process" title="How a business deployment gets built." align="center" className="mx-auto" />
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.08}>
                <span className="font-mono text-sm text-volt">{p.step}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-text">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-content text-center">
          <Reveal>
            <h2 className="mx-auto max-w-xl text-balance font-display text-3xl font-semibold text-text md:text-4xl">
              Ready to talk fleet requirements?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-text-muted">
              Our business team responds within one business day.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="primary" showArrow>
                Request a Proposal
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
