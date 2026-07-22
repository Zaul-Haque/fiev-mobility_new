import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { PRIVACY_SECTIONS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How FiEV Mobility collects, uses, and protects your personal data.",
  alternates: { canonical: "https://www.fievmobility.com/privacy-policy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        body="Last updated: July 1, 2026. This policy explains what data FiEV Mobility collects and how it's used."
      />
      <section className="section-pad">
        <div className="container-content max-w-3xl space-y-10">
          {PRIVACY_SECTIONS.map((s) => (
            <div key={s.heading}>
              <h2 className="font-display text-xl font-semibold text-text">{s.heading}</h2>
              <p className="mt-3 text-sm leading-relaxed text-text-muted md:text-base">{s.body}</p>
            </div>
          ))}
          <div className="border-t border-line pt-8 text-sm text-text-faint">
            Questions about this policy? Contact{" "}
            <a href="mailto:privacy@fievmobility.com" className="text-volt underline underline-offset-4">
              privacy@fievmobility.com
            </a>
            .
          </div>
        </div>
      </section>
    </>
  );
}
