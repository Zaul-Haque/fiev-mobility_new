import { MapPin, Zap, Battery } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export default function AppPreview() {
  return (
    <section className="section-pad border-t border-line bg-panel/30" id="app">
      <div className="container-content">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-10">
          <Reveal className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="The App"
              title="Everything the fleet knows, in your pocket."
              body="Live vehicle availability, battery range, swap-hub routing, and ride receipts — the app is the same interface our control room uses, just scoped to your ride."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#" variant="secondary">
                App Store
              </Button>
              <Button href="#" variant="secondary">
                Google Play
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="order-1 flex justify-center lg:order-2">
            {/* Device frame built natively — no image asset required */}
            <div className="relative w-[260px] rounded-[2.2rem] border border-line bg-panel p-3 shadow-[0_0_60px_rgba(77,124,255,0.12)] md:w-[300px]">
              <div className="rounded-[1.7rem] border border-line bg-ink p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-text-faint">FiEV</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-volt">
                    <Battery className="h-3 w-3" aria-hidden="true" /> 84%
                  </span>
                </div>

                <div className="mt-6 aspect-[4/3] rounded-xl border border-line bg-gradient-to-br from-panel2 to-ink" />

                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center gap-2 rounded-md border border-line bg-white/[0.02] p-3">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-ion" aria-hidden="true" />
                    <span className="font-mono text-[10px] text-text-muted">
                      FiEV Glide · 320m away
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-md border border-line bg-white/[0.02] p-3">
                    <Zap className="h-3.5 w-3.5 shrink-0 text-volt" aria-hidden="true" />
                    <span className="font-mono text-[10px] text-text-muted">Range: 96 km</span>
                  </div>
                </div>

                <div className="btn-primary mt-4 w-full !py-2.5 !text-xs">Unlock Ride</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
