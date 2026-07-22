import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

const SITE_URL = "https://www.fievmobility.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FiEV Mobility — India's Electric Mobility Platform",
    template: "%s | FiEV Mobility",
  },
  description:
    "FiEV Mobility is India's premium electric mobility platform, built on real-time fleet telemetry and a 90-second battery-swap network. Rent, commute, and deploy fleets across 11 cities.",
  keywords: [
    "EV rental India",
    "electric scooter rental",
    "electric mobility platform",
    "battery swap network",
    "corporate EV fleet",
    "campus mobility",
    "delivery partner EV",
  ],
  authors: [{ name: "FiEV Mobility" }],
  creator: "FiEV Mobility",
  publisher: "FiEV Mobility",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "FiEV Mobility",
    title: "FiEV Mobility — India's Electric Mobility Platform",
    description:
      "Real-time fleet telemetry. A 90-second battery-swap network. Electric mobility built for India's roads, live in 11 cities.",
    images: [{ url: "/og/og-home.png", width: 1200, height: 630, alt: "FiEV Mobility" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FiEV Mobility — India's Electric Mobility Platform",
    description:
      "Real-time fleet telemetry. A 90-second battery-swap network. Electric mobility built for India's roads.",
    images: ["/og/og-home.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "FiEV Mobility",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "FiEV Mobility is India's premium electric mobility platform providing EV rentals, corporate fleet solutions, and campus mobility across 11 cities.",
  sameAs: [
    "https://www.linkedin.com/company/fievmobility",
    "https://twitter.com/fievmobility",
    "https://www.instagram.com/fievmobility",
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-volt focus:px-4 focus:py-2 focus:text-ink focus:font-semibold"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
