import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import CurrentLine from "@/components/ui/CurrentLine";

export default function CTA() {
  return (
    <section className="relative overflow-hidden border-t border-line py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/[0.06] blur-[140px]" />
      </div>

      <div className="container-content text-center">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-semibold leading-[1.1] text-text md:text-5xl">
            Ready to move on your own power?
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-balance text-base leading-relaxed text-text-muted md:text-lg">
            Download the app to start riding, or talk to our team about a fleet for your
            business, campus, or delivery network.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/fleet" variant="primary" showArrow>
              Download the App
            </Button>
            <Button href="/contact" variant="secondary">
              Talk to Sales
            </Button>
          </div>
        </Reveal>
      </div>

      <div className="mt-16">
        <CurrentLine className="opacity-40" />
      </div>
    </section>
  );
}
