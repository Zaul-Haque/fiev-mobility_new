"use client";

import { motion } from "framer-motion";
import { Zap, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import CurrentLine from "@/components/ui/CurrentLine";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 md:pt-24">
      {/* Ambient background: soft radial glow + circuit grid, purely decorative */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-ion/[0.10] blur-[140px]" />
        <div className="absolute left-1/2 top-40 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-volt/[0.06] blur-[120px]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container-content flex flex-col items-center pb-20 pt-14 text-center md:pb-28 md:pt-20"
      >
        <motion.div
          variants={item}
          className="mb-6 inline-flex items-center gap-2 rounded-pill border border-line bg-white/[0.03] px-4 py-1.5 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-volt" />
          </span>
          <span className="font-mono text-xs text-text-muted">Live in 11 cities across India</span>
        </motion.div>

        <motion.h1
          variants={item}
          className="max-w-4xl text-balance font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-text sm:text-6xl lg:text-7xl"
        >
          Electric mobility,
          <br />
          <span className="bg-gradient-to-r from-volt to-ion bg-clip-text text-transparent">
            engineered from the ground up.
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-text-muted md:text-xl"
        >
          FiEV builds and operates its own EV fleet, battery-swap network, and ride telemetry —
          so every trip runs on infrastructure we control, not hardware we lease.
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href="/fleet" variant="primary" showArrow>
            Download the App
          </Button>
          <Button href="/business-solutions" variant="secondary">
            Explore Business Solutions
          </Button>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 font-mono text-xs text-text-faint"
        >
          <span className="inline-flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-volt" aria-hidden="true" /> &lt;90s battery swap
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-ion" aria-hidden="true" /> 48,000+ riders onboard
          </span>
          <span>99.2% fleet uptime</span>
        </motion.div>
      </motion.div>

      <CurrentLine className="opacity-60" />
    </section>
  );
}
