import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import WhyFiev from "@/components/sections/WhyFiev";
import HowItWorks from "@/components/sections/HowItWorks";
import FleetSection from "@/components/sections/FleetSection";
import BusinessSolutionsSection from "@/components/sections/BusinessSolutionsSection";
import Technology from "@/components/sections/Technology";
import Safety from "@/components/sections/Safety";
import Sustainability from "@/components/sections/Sustainability";
import AppPreview from "@/components/sections/AppPreview";
import Testimonials from "@/components/sections/Testimonials";
import Statistics from "@/components/sections/Statistics";
import FAQSection from "@/components/sections/FAQSection";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "FiEV Mobility — India's Electric Mobility Platform",
  description:
    "FiEV Mobility is India's premium electric mobility platform, built on real-time fleet telemetry and a 90-second battery-swap network. Rent, commute, and deploy fleets across 11 cities.",
  alternates: { canonical: "https://www.fievmobility.com" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <WhyFiev />
      <HowItWorks />
      <FleetSection />
      <BusinessSolutionsSection />
      <Technology />
      <Safety />
      <Sustainability />
      <AppPreview />
      <Testimonials />
      <Statistics />
      <FAQSection />
      <CTA />
    </>
  );
}
