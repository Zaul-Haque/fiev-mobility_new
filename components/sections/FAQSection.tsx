import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import { FAQS } from "@/lib/data";

export default function FAQSection() {
  return (
    <section className="section-pad" id="faq">
      <div className="container-content">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow="FAQ" title="Common questions, answered directly." />
            <div className="mt-8">
              <Button href="/faq" variant="secondary" showArrow>
                View full FAQ
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion items={FAQS} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
