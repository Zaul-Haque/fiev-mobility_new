import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/sections/ContactForm";
import { CONTACT_REASONS, OFFICE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with FiEV Mobility for general inquiries, business and fleet solutions, partnerships, press, or careers.",
  alternates: { canonical: "https://www.fievmobility.com/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk."
        body="Whether you're a rider, a business, a partner, or press — here's how to reach the right team."
      />

      <section className="section-pad">
        <div className="container-content grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <Reveal className="space-y-10">
            <div>
              <h2 className="font-display text-lg font-semibold text-text">Reach us directly</h2>
              <ul className="mt-5 space-y-4">
                {CONTACT_REASONS.map((r) => (
                  <li key={r.email} className="flex items-start justify-between gap-4 border-b border-line pb-4">
                    <span className="text-sm text-text-muted">{r.label}</span>
                    <a href={`mailto:${r.email}`} className="inline-flex items-center gap-1.5 text-sm text-volt underline underline-offset-4">
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      {r.email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-lg font-semibold text-text">Head Office</h2>
              <div className="mt-4 space-y-3 text-sm text-text-muted">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-text-faint" aria-hidden="true" />
                  {OFFICE.address}
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-text-faint" aria-hidden="true" />
                  <a href={`tel:${OFFICE.phone.replace(/\s/g, "")}`} className="hover:text-text">
                    {OFFICE.phone}
                  </a>
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
