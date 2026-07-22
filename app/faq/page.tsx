import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Accordion from "@/components/ui/Accordion";
import Reveal from "@/components/ui/Reveal";
import { FAQS } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about riding with FiEV Mobility — verification, battery swapping, pricing, corporate accounts, and city availability.",
  alternates: { canonical: "https://www.fievmobility.com/faq" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <PageHero eyebrow="FAQ" title="Frequently asked questions." body="Everything riders and business accounts ask us most." />

      <section className="section-pad">
        <div className="container-content max-w-3xl">
          <Reveal>
            <Accordion items={FAQS} />
          </Reveal>
          <p className="mt-8 text-sm text-text-faint">
            Can&apos;t find what you&apos;re looking for?{" "}
            <a href="/contact" className="text-volt underline underline-offset-4">
              Contact our support team
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
