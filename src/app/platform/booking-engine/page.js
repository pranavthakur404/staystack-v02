import {
  FeatureHero, ProblemSolution, FeatureGroups, FullChecklist,
  RelatedFeatures, FeatureCTA,
  OutcomeMetrics, FeatureTestimonial,
} from "@/components/sections/FeaturePageLayout";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";
import FAQAccordion from "@/components/sections/FAQAccordion";

export const metadata = {
  title: "Booking Engine",
  description:
    "Commission-free hotel booking engine on your own domain — mobile-optimized, white-labeled, with loyalty integration and multi-brand support. Turn visitors into direct bookings.",
  keywords: [
    "hotel booking engine India",
    "commission-free hotel bookings",
    "direct hotel booking software",
    "hotel website booking engine",
    "white-label hotel booking engine",
    "hotel direct booking system",
    "hotel booking engine no commission",
  ],
  alternates: { canonical: "/platform/booking-engine" },
  openGraph: {
    title: "Booking Engine | StayStack",
    description:
      "Commission-free hotel booking engine on your own domain — mobile-optimized, white-labeled, with loyalty integration and multi-brand support.",
    url: "https://staystack.in/platform/booking-engine",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Booking Engine | StayStack",
    description:
      "Commission-free hotel booking engine on your own domain — mobile-optimized, white-labeled, turn visitors into direct bookings.",
  },
};

const featureGroups = [
  {
    icon: "Target",
    visual: "booking-widget",
    title: "Core Booking Engine",
    desc: "A high-conversion, mobile-first engine on your own domain.",
    features: [
      "Commission-free direct bookings",
      "Mobile-first, responsive design",
      "Real-time availability calendar",
      "Multi-room type support",
      "Promo codes, early-bird, last-minute rates",
      "Package builder (room + breakfast + services)",
      "Upsell at checkout (room upgrades, add-ons)",
      "Direct rate vs. OTA rate comparison callout",
      "Guest pre-registration at booking",
    ],
  },
  {
    icon: "TrendingUp",
    visual: "conversion",
    title: "Conversion Optimization",
    desc: "Built-in tools to convert more visitors into guests.",
    features: [
      "Abandoned booking recovery (automated email)",
      "Dynamic rate comparison widget",
      "Urgency indicators (\"2 rooms left at this rate\")",
      "Trust signals (reviews, secure payment badges)",
      "Member-only rates (for loyalty members)",
      "Social proof indicators (popularity, availability)",
    ],
  },
  {
    icon: "Globe",
    visual: "booking-widget",
    title: "Multi-Language & Multi-Currency",
    desc: "Serve guests from around the world, in their currency.",
    features: [
      "INR, USD, EUR, GBP, AED and more",
      "English, Hindi + additional languages (roadmap)",
      "Auto-detected currency and language based on guest location",
      "Localized date, tax, and price formatting per market",
    ],
  },
  {
    icon: "BarChart3",
    visual: "booking-funnel",
    title: "Booking Analytics",
    desc: "Know what converts and what doesn't.",
    features: [
      "Booking engine conversion funnel",
      "Revenue by booking source",
      "Device breakdown (mobile vs. desktop)",
      "Abandoned booking tracking",
    ],
  },
];

const checklist = [
  "White-labeled on your domain",
  "Commission-free direct bookings",
  "Mobile-first design",
  "Real-time availability calendar",
  "Multi-room type support",
  "Promo codes & discount engine",
  "Package builder (room + services)",
  "Upsell at checkout",
  "Abandoned booking recovery",
  "Direct vs. OTA rate comparison",
  "Urgency indicators",
  "Social proof elements",
  "Member-only rates",
  "Guest pre-registration",
  "Multi-currency support",
  "Multi-language support",
  "Conversion funnel analytics",
  "Device breakdown reporting",
];

const related = [
  { icon: "Globe", name: "CMS & Digital Presence", desc: "Build the website the booking engine lives on.", href: "/platform/cms" },
  { icon: "Award", name: "Loyalty & Upselling", desc: "Member rates and checkout upsells.", href: "/platform/loyalty" },
  { icon: "BarChart3", name: "Analytics & BI", desc: "Full revenue and conversion reporting.", href: "/platform/analytics" },
];

const outcomes = [
  { metric: "38%",   label: "Direct booking share in 6 months", attribution: "Boutique hotel, 30 rooms" },
  { metric: "Day 1", label: "Booking portal live",              attribution: "New property launch, Bangalore" },
  { metric: "₹4–6L", label: "Monthly OTA commission saved",     attribution: "Mid-size hotel, NCR" },
  { metric: "0%",    label: "Commission on direct bookings",    attribution: "All StayStack properties" },
];

const testimonial = {
  quote: "Direct bookings went from 12% to 38% of our mix within 6 months. We save ₹4–6 lakhs a month in OTA commissions.",
  name: "Aditya Kapoor",
  role: "Director of Sales",
  company: "Indus Boutique Hotels",
};

const faqItems = [
  {
    question: "Can I have the booking engine embedded on my existing website domain?",
    answer:
      "Yes. The booking engine is embedded on your domain — guests never leave your site to complete a booking. It can be added to any existing website as an embedded widget or a full-page booking experience, with your domain and branding throughout.",
  },
  {
    question: "Does it support packages (room + breakfast + activities)?",
    answer:
      "Yes. The booking engine supports package rate plans — bundle room, meals, spa credits, and activities into a single bookable offer. Packages can be restricted to direct booking only, giving guests a compelling reason to book on your website rather than through an OTA.",
  },
  {
    question: "How does payment processing work?",
    answer:
      "The booking engine integrates with major payment gateways including Razorpay, PayU, and CCAvenue. Guests can pay the full amount, a deposit, or hold a card without charging — based on the cancellation policy configured per rate plan. All transactions are PCI-compliant.",
  },
  {
    question: "Is it mobile-optimized?",
    answer:
      "Yes. The booking engine is mobile-first by design with a streamlined single-page checkout flow. On mobile, the booking completion rate is significantly higher than multi-step booking flows, which is critical since most direct booking attempts in India happen on mobile.",
  },
  {
    question: "Can different brands of the same property have separate booking engines?",
    answer:
      "Yes. Multi-brand properties get one booking engine per brand — each with its own URL, design theme, and rate plans. A hotel running a premium brand and a budget brand presents completely different booking experiences to different guest segments, all managed from one backend.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function BookingEnginePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FeatureHero
        label="Direct Sales"
        breadcrumb="Booking Engine"
        title="Turn website visitors into direct bookings."
        subtitle="A high-conversion, commission-free booking engine that lives on your own domain — not a third-party link."
        screenshotType="content"
        variant="pink"
      />
      <ProblemSolution
        sectionLabel="The Booking Shift"
        heading={<>Why hotels <GradientText variant="gold">bring booking back in-house.</GradientText></>}
        oldHeading="OTA redirects"
        oldSub="15–25% commission"
        newHeading="Direct booking"
        newSub="0% commission, your domain"
        oldWay={[
          "Most hotel websites link out to a third-party booking engine. Guests pay 15–25% commission to OTAs.",
          "No ability to offer promo codes, member-only rates, or upsell add-ons in the booking flow.",
          "Abandoned bookings are lost forever — no recovery mechanism, no conversion analytics.",
        ]}
        newWay={[
          "StayStack's booking engine lives on your domain. Zero commissions, zero redirects, full brand control.",
          "Offer promo codes, member rates, and checkout upsells (breakfast, parking, upgrades) natively.",
          "Abandoned booking recovery emails re-engage guests automatically. Conversion funnels show exactly where guests drop off.",
        ]}
      />
      <FeatureGroups groups={featureGroups} />
      <FullChecklist items={checklist} />
      <OutcomeMetrics metrics={outcomes} />
      <FeatureTestimonial {...testimonial} />
      <RelatedFeatures features={related} />

      <section className="py-16 md:py-24 border-t border-border">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col gap-3 mb-10">
              <SectionLabel>Frequently Asked Questions</SectionLabel>
              <h2 className="font-display font-bold text-display-md text-text tracking-tight">
                Common questions about the Booking Engine
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA
        title="Stop paying OTA commissions."
        subtitle="Launch a branded, commission-free booking engine on Day 1. No agency. No developer. Just StayStack."
      />
    </>
  );
}
