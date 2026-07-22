export const NAV_LINKS = [
  { label: "Fleet", href: "/fleet" },
  { label: "Business", href: "/business-solutions" },
  { label: "Partner With Us", href: "/partner-with-us" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
] as const;

export const FOOTER_LINKS = {
  Company: [
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  Product: [
    { label: "Fleet", href: "/fleet" },
    { label: "Business Solutions", href: "/business-solutions" },
    { label: "Partner With Us", href: "/partner-with-us" },
    { label: "FAQ", href: "/faq" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
} as const;

export const TRUSTED_BY = [
  "IIT Delhi",
  "Manipal University",
  "Swiggy Instamart",
  "Zomato",
  "Ather Energy",
  "NASSCOM",
  "Startup India",
  "IIM Bangalore",
] as const;

export const WHY_FIEV = [
  {
    title: "Engineered fleets, not rented scooters",
    body: "Every vehicle in our network runs on telemetry we built in-house — battery health, motor diagnostics, and ride safety scored in real time, not after something breaks.",
    stat: "99.2%",
    statLabel: "fleet uptime",
  },
  {
    title: "Swap, don't wait",
    body: "Our battery-swap network means a depleted ride is back on the road in under ninety seconds, at any of our city hubs — no charging queues, no downtime.",
    stat: "<90s",
    statLabel: "average swap time",
  },
  {
    title: "Priced like infrastructure",
    body: "We built our own procurement and servicing pipeline instead of leasing someone else's fleet, which is why our per-kilometre cost beats fuel by design, not by discount.",
    stat: "62%",
    statLabel: "cheaper than petrol",
  },
  {
    title: "Built for India's roads first",
    body: "Suspension tuning, water-resistance ratings, and routing logic are calibrated for Indian streets and monsoons — this wasn't adapted from a European product line.",
    stat: "11",
    statLabel: "cities live",
  },
] as const;

export const HOW_IT_WORKS = [
  {
    title: "Verify once",
    body: "Scan your license and ID inside the app. Verification clears in under two minutes and unlocks every vehicle in the network.",
  },
  {
    title: "Unlock a ride",
    body: "Find the nearest available vehicle on the live map, reserve it for five minutes, and unlock it with a tap — no key, no counter.",
  },
  {
    title: "Ride on live telemetry",
    body: "Battery range, geofencing, and speed data run in the background so you always know what the vehicle knows.",
  },
  {
    title: "End the ride anywhere in-zone",
    body: "Park within any marked hub or free-float zone, end the ride in the app, and your receipt itemises time, distance, and charge used.",
  },
] as const;

export const FLEET = [
  {
    name: "FiEV Dash",
    category: "City Scooter",
    range: "90 km",
    topSpeed: "60 km/h",
    chargeTime: "40 min (fast)",
    idealFor: "Daily commute, campus rides",
  },
  {
    name: "FiEV Glide",
    category: "Premium Scooter",
    range: "120 km",
    topSpeed: "75 km/h",
    chargeTime: "50 min (fast)",
    idealFor: "Professionals, longer commutes",
  },
  {
    name: "FiEV Haul",
    category: "Delivery Rider",
    range: "100 km",
    topSpeed: "65 km/h",
    chargeTime: "45 min (fast)",
    idealFor: "Delivery partners, cargo box included",
  },
  {
    name: "FiEV Tour",
    category: "Tourist E-Bike",
    range: "70 km",
    topSpeed: "45 km/h",
    chargeTime: "35 min (fast)",
    idealFor: "Tourists, short-hop city exploring",
  },
] as const;

export const SAFETY_FEATURES = [
  {
    title: "Live ride telemetry",
    body: "Every ride is tracked for speed, geofence compliance, and sudden-impact detection, with an SOS trigger routed to our 24/7 control room.",
  },
  {
    title: "Certified helmets, every ride",
    body: "IS-4151 certified helmets are mandatory and dispensed from a sanitised, lock-and-release box on the vehicle itself.",
  },
  {
    title: "Independently audited batteries",
    body: "Our battery packs pass third-party thermal and impact certification before they ever enter the fleet, and are re-tested on a fixed cycle.",
  },
  {
    title: "In-app emergency response",
    body: "A single SOS tap shares live location with our response team and your emergency contact simultaneously.",
  },
] as const;

export const SUSTAINABILITY_STATS = [
  { value: "18,400", unit: "t", label: "CO₂ emissions avoided" },
  { value: "2.1M+", unit: "", label: "petrol litres displaced" },
  { value: "100", unit: "%", label: "renewable-sourced charging hubs" },
  { value: "0", unit: "", label: "tailpipe emissions, fleet-wide" },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "We replaced our entire last-mile delivery fleet with FiEV Haul units. Fuel cost dropped, and the battery-swap network means our riders never sit idle waiting to charge.",
    name: "Rohan Mehta",
    role: "Operations Lead, Swiggy Instamart (Bengaluru cluster)",
  },
  {
    quote:
      "As a university, uptime and safety data mattered more than price. FiEV gave us both — plus a dashboard our transport office actually uses every week.",
    name: "Dr. Anjali Nair",
    role: "Director of Campus Operations, Manipal University",
  },
  {
    quote:
      "I ride a FiEV Glide to the office five days a week. It's the first EV rental that's felt like a product, not a stopgap.",
    name: "Kabir Sethi",
    role: "Product Manager, daily commuter",
  },
] as const;

export const STATISTICS = [
  { value: "11", label: "Cities live across India" },
  { value: "48,000+", label: "Registered riders" },
  { value: "3,200+", label: "Vehicles in active fleet" },
  { value: "6.4M", label: "Kilometres ridden" },
] as const;

export const FAQS = [
  {
    q: "What documents do I need to ride?",
    a: "A valid government ID and a driving licence for two-wheelers. Verification happens in-app and typically clears in under two minutes.",
  },
  {
    q: "How does battery swapping work?",
    a: "When your vehicle's charge drops below a set threshold, the app routes you to the nearest swap hub. A staffed or automated kiosk exchanges your depleted pack for a charged one in under 90 seconds — no separate charging wait.",
  },
  {
    q: "Is FiEV available for corporate or university accounts?",
    a: "Yes. Our Business Solutions plan covers fleet leasing, corporate commute programs, and campus mobility, with a dedicated account manager and consolidated billing. Visit the Business Solutions page to request a proposal.",
  },
  {
    q: "What happens if a vehicle breaks down mid-ride?",
    a: "Tap the in-app support button for an immediate swap-vehicle dispatch. Ride charges pause automatically the moment a fault is reported.",
  },
  {
    q: "Which cities is FiEV currently live in?",
    a: "We currently operate in 11 cities across India, with new city launches announced first to app users and newsletter subscribers.",
  },
  {
    q: "How is pricing calculated?",
    a: "Rides are priced on a base unlock fee plus a per-minute rate, shown upfront before you confirm. Subscription plans are available for daily commuters at a flat monthly rate.",
  },
] as const;

export const CAREERS_VALUES = [
  {
    title: "Build the infrastructure, not just the app",
    body: "Our engineers work across firmware, IoT telemetry, and fleet logistics — not just a consumer-facing screen.",
  },
  {
    title: "Ship to real streets, fast",
    body: "Every release goes live on vehicles carrying real riders within weeks, not quarters.",
  },
  {
    title: "Ownership over hierarchy",
    body: "Small pods own a problem end-to-end, from hardware constraints to the customer-facing outcome.",
  },
] as const;

export const OPEN_ROLES = [
  { title: "Senior Embedded Systems Engineer", team: "Hardware", location: "Bengaluru" },
  { title: "Fleet Operations Manager", team: "Operations", location: "Delhi NCR" },
  { title: "Product Designer, Mobile", team: "Design", location: "Bengaluru / Remote" },
  { title: "Backend Engineer, Telemetry", team: "Engineering", location: "Bengaluru" },
  { title: "Business Development Lead, Corporate Accounts", team: "Sales", location: "Mumbai" },
] as const;

export const MISSION_VALUES = [
  {
    title: "Own the infrastructure",
    body: "We build our own vehicles, battery-swap hubs, and telemetry stack rather than leasing someone else's hardware — it's the only way to control quality end to end.",
  },
  {
    title: "Design for India's roads first",
    body: "Suspension, water-resistance, and routing logic are engineered for Indian streets and monsoons from day one, not adapted from a foreign product line.",
  },
  {
    title: "Publish the data, not just the promise",
    body: "Uptime, emissions avoided, and safety incidents are metrics we track and report — internally and to partners — instead of marketing claims we can't back up.",
  },
] as const;

export const COMPANY_TIMELINE = [
  {
    year: "2022",
    title: "Founded in Bengaluru",
    body: "FiEV started with a fleet of 40 scooters and a single battery-swap hub, testing telemetry hardware on campus routes.",
  },
  {
    year: "2023",
    title: "Battery-swap network goes live",
    body: "Our first city-wide swap network launched in Bengaluru, cutting average downtime per vehicle from 3 hours to under 90 seconds.",
  },
  {
    year: "2024",
    title: "Expansion to 6 cities",
    body: "Delhi NCR, Mumbai, Pune, Hyderabad, and Chennai joined the network, alongside our first corporate and university fleet contracts.",
  },
  {
    year: "2025",
    title: "11 cities, 3,000+ vehicles",
    body: "FiEV crossed 3,000 active vehicles and 40,000 registered riders, with delivery-partner fleets becoming our fastest-growing segment.",
  },
  {
    year: "2026",
    title: "Building toward international launch",
    body: "With the domestic network stable, our engineering team is now adapting the platform for its first market outside India.",
  },
] as const;

export const LEADERSHIP = [
  { name: "Arjun Kapoor", role: "Co-Founder & CEO", focus: "Strategy, fleet operations, and business development" },
  { name: "Meera Iyer", role: "Co-Founder & CTO", focus: "Telemetry platform, firmware, and battery systems" },
  { name: "Vikram Rao", role: "VP of Operations", focus: "City launches, swap-hub logistics, and fleet servicing" },
  { name: "Sana Fernandes", role: "VP of Business Solutions", focus: "Corporate, university, and delivery-partner accounts" },
] as const;

export const FLEET_FEATURES = [
  {
    title: "IoT controller on every vehicle",
    body: "Battery health, motor load, and GPS location stream to our control room on a 40ms cycle, enabling predictive maintenance before a fault reaches the rider.",
  },
  {
    title: "Standardised, swappable battery packs",
    body: "Every FiEV vehicle class shares a common battery-pack standard, which is what makes a sub-90-second swap possible at any hub in the network.",
  },
  {
    title: "IP-rated for monsoon conditions",
    body: "Sealed connectors and elevated control units are tested against sustained heavy rainfall, not just splash resistance.",
  },
  {
    title: "Tamper and theft detection",
    body: "Unexpected movement or panel access outside an active ride triggers an alert to both the rider's app and our control room.",
  },
] as const;

export const PARTNER_TYPES = [
  {
    title: "Hub & Real Estate Partners",
    body: "List your parking lot, retail frontage, or campus space as a FiEV charging and swap hub, and earn recurring revenue on hub utilisation.",
  },
  {
    title: "Hardware & Component Suppliers",
    body: "We work directly with battery-cell, motor, and sensor manufacturers to co-develop components tuned to our telemetry standard.",
  },
  {
    title: "Insurance & Financial Partners",
    body: "Partner with us on rider insurance products, EMI-based vehicle financing, or fleet-leasing instruments for our business clients.",
  },
  {
    title: "City & Government Partners",
    body: "We work with municipal bodies and transport authorities on EV-adoption pilots, dedicated parking policy, and public charging infrastructure.",
  },
] as const;

export const PARTNER_PROCESS = [
  { title: "Submit your interest", body: "Tell us which partnership category fits — hub, hardware, financial, or government — through the form below." },
  { title: "Discovery call", body: "Our partnerships team schedules a call within 3 business days to understand fit and scope." },
  { title: "Pilot agreement", body: "Most partnerships start with a scoped pilot — a single hub, a single component line, or a single city — before scaling." },
  { title: "Scale together", body: "Successful pilots convert into multi-year agreements with shared performance reporting." },
] as const;

export const CAREER_BENEFITS = [
  { title: "Health coverage", body: "Comprehensive health insurance for you and your immediate family from day one." },
  { title: "Equity for every employee", body: "Every full-time hire receives ESOPs — you're building equity in the company, not just drawing a salary." },
  { title: "Free FiEV rides", body: "Unlimited personal rides on the FiEV network, city-wide." },
  { title: "Learning budget", body: "An annual budget for courses, conferences, and books — no approval chain required under a set limit." },
] as const;

export const CONTACT_REASONS = [
  { label: "General inquiry", email: "hello@fievmobility.com" },
  { label: "Business & fleet solutions", email: "business@fievmobility.com" },
  { label: "Partnerships", email: "partners@fievmobility.com" },
  { label: "Press & media", email: "press@fievmobility.com" },
  { label: "Careers", email: "careers@fievmobility.com" },
] as const;

export const OFFICE = {
  name: "FiEV Mobility HQ",
  address: "4th Floor, Prestige Tech Park, Kadubeesanahalli, Bengaluru, Karnataka 560103, India",
  phone: "+91 80 4567 1234",
};

export const PRIVACY_SECTIONS = [
  {
    heading: "1. Information We Collect",
    body: "We collect information you provide directly — such as your name, government ID for driving-licence verification, phone number, and payment details — as well as information generated by your use of the service, including ride location, distance, duration, and in-app device diagnostics from the vehicle you ride.",
  },
  {
    heading: "2. How We Use Your Information",
    body: "We use your information to verify eligibility to ride, process payments, provide customer support, improve fleet safety and routing, and comply with applicable transport and financial regulations. Ride and location data may also be aggregated and anonymised for fleet-planning and sustainability reporting.",
  },
  {
    heading: "3. Data Sharing",
    body: "We do not sell personal data. We share data with payment processors, licence-verification partners, and — where legally required — law enforcement or transport authorities. Corporate and university account administrators can access aggregated usage data for their organisation's riders, not individual ride content beyond what's needed for billing.",
  },
  {
    heading: "4. Data Retention",
    body: "Ride and account data is retained for as long as your account is active, and for a limited period afterward as required for tax, safety-incident, and regulatory record-keeping. You can request account deletion at any time via the app or by contacting privacy@fievmobility.com.",
  },
  {
    heading: "5. Your Rights",
    body: "You can access, correct, or request deletion of your personal data, and can withdraw consent for non-essential data uses such as marketing communications, at any time through your account settings or by contacting us directly.",
  },
  {
    heading: "6. Location Data",
    body: "Location tracking is active only during an active ride and for a short buffer before/after to support geofencing and vehicle recovery. Background location tracking outside of active rides is not enabled.",
  },
  {
    heading: "7. Security",
    body: "We use encryption in transit and at rest for sensitive data, and restrict internal access to personal data on a need-to-know basis, audited on a regular cycle.",
  },
  {
    heading: "8. Changes to This Policy",
    body: "We will notify registered users in-app and via email of material changes to this policy at least 14 days before they take effect.",
  },
] as const;

export const TERMS_SECTIONS = [
  {
    heading: "1. Eligibility",
    body: "You must be at least 18 years old and hold a valid driving licence for two-wheelers to register for and use FiEV Mobility services. Verification documents must be genuine and current.",
  },
  {
    heading: "2. Account Responsibility",
    body: "You are responsible for all activity under your account, including rides initiated with your credentials. Report a lost device or suspected unauthorised access immediately via the app or support line.",
  },
  {
    heading: "3. Vehicle Use",
    body: "Vehicles must be operated in compliance with applicable traffic laws, ridden only within designated service zones, and returned to a valid parking or hub location at the end of a ride. Helmets are mandatory for all rides.",
  },
  {
    heading: "4. Pricing & Payment",
    body: "Ride charges are calculated based on the unlock fee, per-minute rate, and any applicable surcharges shown in-app before ride confirmation. Subscription plans are billed in advance on a recurring basis and are non-transferable.",
  },
  {
    heading: "5. Liability",
    body: "FiEV Mobility carries insurance coverage for registered riders as described in your ride agreement. Riders are liable for damage resulting from violation of these Terms, including unauthorised repairs, off-zone riding, or reckless operation.",
  },
  {
    heading: "6. Suspension & Termination",
    body: "FiEV Mobility reserves the right to suspend or terminate accounts for fraudulent verification, repeated safety violations, non-payment, or abuse of the platform, with notice provided except in cases of safety risk.",
  },
  {
    heading: "7. Business & University Accounts",
    body: "Organisational accounts are governed by a separate master services agreement covering billing terms, usage caps, and administrator access, which takes precedence over these consumer Terms where the two conflict.",
  },
  {
    heading: "8. Governing Law",
    body: "These Terms are governed by the laws of India, and any disputes are subject to the exclusive jurisdiction of the courts of Bengaluru, Karnataka.",
  },
] as const;

export const BLOG_POSTS = [
  {
    slug: "battery-swap-network-explained",
    title: "How our battery-swap network cuts downtime to under 90 seconds",
    excerpt:
      "A look inside the hub design, pack-standardisation decisions, and routing logic behind FiEV's swap infrastructure.",
    category: "Engineering",
    date: "2026-06-12",
    readTime: "6 min read",
  },
  {
    slug: "last-mile-delivery-economics",
    title: "The real economics of switching a delivery fleet to electric",
    excerpt:
      "We broke down fuel, maintenance, and downtime costs across 40 delivery partners who moved to FiEV Haul.",
    category: "Business",
    date: "2026-05-28",
    readTime: "8 min read",
  },
  {
    slug: "monsoon-proofing-fleet",
    title: "Designing for the monsoon: what monsoon-proofing an EV fleet actually takes",
    excerpt:
      "IP ratings, sensor placement, and the field failures that shaped our water-resistance standard.",
    category: "Engineering",
    date: "2026-05-09",
    readTime: "5 min read",
  },
] as const;
