import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { TERMS_SECTIONS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms governing use of FiEV Mobility's vehicles, app, and services.",
  alternates: { canonical: "https://www.fievmobility.com/terms-and-conditions" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        body="Last updated: July 1, 2026. These terms govern your use of FiEV Mobility's vehicles, app, and related services."
      />
      <section className="section-pad">
        <div className="container-content max-w-3xl space-y-10">
          {TERMS_SECTIONS.map((s) => (
            <div key={s.heading}>
              <h2 className="font-display text-xl font-semibold text-text">{s.heading}</h2>
              <p className="mt-3 text-sm leading-relaxed text-text-muted md:text-base">{s.body}</p>
            </div>
          ))}
          <div className="border-t border-line pt-8 text-sm text-text-faint">
            Questions about these terms? Contact{" "}
            <a href="mailto:legal@fievmobility.com" className="text-volt underline underline-offset-4">
              legal@fievmobility.com
            </a>
            .
          </div>
        </div>
      </section>
    </>
  );
}
