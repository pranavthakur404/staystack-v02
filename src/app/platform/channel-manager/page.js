import {
  FeatureHero, ProblemSolution, FeatureGroups, FullChecklist,
  RelatedFeatures, FeatureCTA,
  OutcomeMetrics, FeatureTestimonial,
} from "@/components/sections/FeaturePageLayout";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";
import FAQAccordion from "@/components/sections/FAQAccordion";

export const metadata = {
  title: "Channel Manager",
  description:
    "Real-time sync with 100+ OTAs including MakeMyTrip, Goibibo, Booking.com, and Expedia. No overbooking. No manual rate updates. Rate parity enforced automatically.",
  keywords: [
    "hotel channel manager India",
    "OTA channel manager",
    "hotel channel manager 100 OTAs",
    "MakeMyTrip hotel channel manager",
    "Booking.com hotel channel manager",
    "hotel rate parity software",
    "hotel inventory sync OTA",
    "channel manager hotel software India",
  ],
  alternates: { canonical: "/platform/channel-manager" },
  openGraph: {
    title: "Channel Manager | StayStack",
    description:
      "Real-time sync with 100+ OTAs including MakeMyTrip, Goibibo, Booking.com, and Expedia. No overbooking. No manual rate updates.",
    url: "https://staystack.in/platform/channel-manager",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Channel Manager | StayStack",
    description:
      "Real-time sync with 100+ OTAs. No overbooking. No manual rate updates. Rate parity enforced automatically.",
  },
};

const featureGroups = [
  {
    icon: "RefreshCw",
    visual: "ota-sync",
    title: "Real-Time RAI Sync",
    desc: "Rates, availability, and inventory synced instantly across every channel.",
    features: [
      "Real-time RAI sync (rates, availability, inventory)",
      "100+ OTA connections",
      "Overbooking prevention via single pooled inventory",
      "Stop-sell & open-sell per channel",
      "Bulk rate & inventory updates",
    ],
  },
  {
    icon: "DollarSign",
    visual: "rate-plans",
    title: "Rate Management",
    desc: "Control pricing across all channels from one place.",
    features: [
      "Rate parity monitoring & alerts",
      "Rate plan mapping (BAR, derived, corporate, package)",
      "CTA/CTD, min/max stay restrictions",
      "Multi-brand channel distribution",
      "Multi-property central distribution management",
    ],
  },
  {
    icon: "BarChart3",
    visual: "channel-bars",
    title: "Channel Analytics",
    desc: "Know exactly which channels drive the most revenue.",
    features: [
      "ADR, RevPAR, commission & net realization per channel",
      "OTA booking auto-import with guest profile merge",
      "Commission reconciliation reports",
      "Seasonal and weekday trend analysis",
    ],
  },
  {
    icon: "Layers",
    visual: "multi-brand-dist",
    title: "Multi-Brand Distribution",
    desc: "Industry-first: distribute one property as multiple brands across OTAs.",
    features: [
      "Same property → different pricing per brand per OTA",
      "Independent OTA listings per brand",
      "Brand-specific rate plans and restrictions",
      "Unified backend — zero duplication",
    ],
  },
];

const checklist = [
  "100+ OTA connections",
  "Booking.com, Expedia, Airbnb, Agoda",
  "MakeMyTrip, Goibibo, Yatra, EaseMyTrip, ixigo",
  "Hotels.com, Vrbo, and more",
  "Real-time RAI sync",
  "Single pooled inventory (no overbooking)",
  "Rate parity monitoring & alerts",
  "Stop-sell & open-sell per channel",
  "Bulk rate updates (multiple dates/room types)",
  "Min/max stay & CTA/CTD restrictions",
  "Rate plan mapping (BAR, derived, corporate)",
  "Multi-brand channel distribution",
  "Multi-property central distribution",
  "OTA booking auto-import",
  "Guest profile merge on import",
  "Commission reconciliation reports",
  "Channel performance analytics",
  "GDS Connect (roadmap: Sabre, Amadeus, Galileo)",
  "Meta-search (roadmap: Google Hotel Ads, Trivago)",
];

const related = [
  { icon: "TrendingUp", name: "Revenue Management", desc: "AI pricing synced to your channel rates.", href: "/platform/revenue-management" },
  { icon: "Globe", name: "Booking Engine", desc: "Direct bookings at 0% commission.", href: "/platform/booking-engine" },
  { icon: "Layers", name: "Multi-Brand Strategy", desc: "One property, multiple OTA identities.", href: "/platform/multi-brand" },
];

const outcomes = [
  { metric: "Zero",  label: "Overbookings in 4 months",       attribution: "OTA-heavy hotel, 80 rooms" },
  { metric: "2 hrs", label: "Daily rate update time saved",    attribution: "Independent hotel, Goa" },
  { metric: "38%",   label: "Increase in direct bookings",     attribution: "Beach resort, 55 rooms" },
  { metric: "100+",  label: "OTAs synced with one click",      attribution: "All StayStack properties" },
];

const testimonial = {
  quote: "Zero overbookings in 4 months. I used to spend 2 hours every morning updating rates across extranets. Now it's one click and done.",
  name: "Priya Sharma",
  role: "Revenue Manager",
  company: "Starview Suites, Bangalore",
};

const faqItems = [
  {
    question: "How fast does availability update across OTAs after a booking?",
    answer:
      "Availability updates across all connected OTAs within seconds of a booking, regardless of which channel the booking came through. If a guest books on MakeMyTrip, availability on Booking.com, Expedia, and all other connected channels drops simultaneously.",
  },
  {
    question: "Will setting up the channel manager disrupt my live OTA listings?",
    answer:
      "No. The setup process connects your existing OTA listings to StayStack without disrupting live bookings. During setup, you configure room type mapping and rate plan mapping; your OTA listings remain live and bookable throughout the process.",
  },
  {
    question: "Can I set different rates for the same room on different OTAs?",
    answer:
      "Yes. You can create rate plans per OTA or per channel, allowing you to price differently for Booking.com versus MakeMyTrip versus your direct booking engine. Rate parity monitoring alerts you if any channel falls outside your defined rate bands.",
  },
  {
    question: "What happens during OTA connectivity outages?",
    answer:
      "StayStack maintains a local inventory buffer. If an OTA connection experiences a temporary issue, the last-synced availability is held and the system retries the sync automatically. You receive a connectivity alert in the dashboard if any channel goes out of sync.",
  },
  {
    question: "Does it connect to GDS systems like Sabre and Amadeus?",
    answer:
      "GDS Connect is on the StayStack roadmap. Currently supported channels include 100+ OTAs including all major Indian and international platforms. GDS connectivity (Sabre, Amadeus, Galileo) and meta-search (Google Hotel Ads, Trivago) are in active development.",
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

export default function ChannelManagerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FeatureHero
        label="Distribution"
        breadcrumb="Channel Manager"
        title="Every channel. One source of truth."
        subtitle="Real-time rate, availability, and inventory sync across 100+ OTAs and distribution channels — no overbooking, no manual updates."
        screenshotType="revenue"
      />
      <ProblemSolution
        sectionLabel="The Distribution Shift"
        heading={<>Why revenue managers <GradientText variant="gold">stop logging into extranets.</GradientText></>}
        oldHeading="10 extranets"
        oldSub="manual, error-prone"
        newHeading="1 dashboard"
        newSub="real-time, synced"
        oldWay={[
          "Updating rates on 10 OTAs manually takes hours every day. One missed update means overbooking.",
          "Each channel has its own login, its own extranet. Rate parity violations go unnoticed for days.",
          "No visibility into which channels actually drive profitable bookings after commissions.",
        ]}
        newWay={[
          "Change a rate once — it pushes to every connected OTA in real-time. No extranets, no manual work.",
          "Rate parity monitoring alerts you the moment a violation is detected, before it costs you direct bookings.",
          "Channel performance analytics show net realization per channel after commission — know where profit comes from.",
        ]}
      />
      <FeatureGroups groups={featureGroups} />

      {/* Multi-Brand Highlight */}
      <section className="py-12 bg-bg-2 border-y border-border">
        <Container size="md">
          <Card className="p-6 border-gold/30 bg-gold-3/20">
            <Badge variant="gold" size="sm" className="mb-3">Industry-First</Badge>
            <h3 className="font-semibold text-text text-lg mb-2">Multi-Brand Channel Distribution</h3>
            <p className="text-text-3 text-sm leading-relaxed">
              The only channel manager that distributes the same property under multiple brands with
              independent pricing across all OTAs — no duplication, no confusion. One property can appear
              as premium full-service residence on one OTA and a budget serviced apartment on another.
            </p>
          </Card>
        </Container>
      </section>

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
                Common questions about the Channel Manager
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA
        title="Distribute smarter. Earn more."
        subtitle="See how StayStack connects to 100+ OTAs, prevents overbooking, and maximizes your net revenue per channel."
      />
    </>
  );
}
