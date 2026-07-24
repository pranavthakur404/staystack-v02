import {
  FeatureHero, ProblemSolution, FeatureGroups, FullChecklist,
  IntegrationContext, RelatedFeatures, FeatureCTA,
  OutcomeMetrics, FeatureTestimonial, MidPageCTA, ROICallout,
} from "@/components/sections/FeaturePageLayout";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import FAQAccordion from "@/components/sections/FAQAccordion";

export const metadata = {
  title: "Revenue Management",
  description:
    "AI-powered hotel revenue management — dynamic pricing, competitor rate intelligence, demand forecasting, and yield optimization built into your PMS. No separate RMS needed.",
  keywords: [
    "hotel revenue management software India",
    "hotel dynamic pricing software",
    "hotel RMS",
    "hotel yield management",
    "hotel demand forecasting software",
    "hotel competitor rate intelligence",
    "hotel AI pricing",
    "revenue management system hotel India",
  ],
  alternates: { canonical: "/platform/revenue-management" },
  openGraph: {
    title: "Revenue Management | StayStack",
    description:
      "AI-powered hotel revenue management — dynamic pricing, competitor rate intelligence, demand forecasting, and yield optimization. No separate RMS needed.",
    url: "https://staystack.in/platform/revenue-management",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Revenue Management | StayStack",
    description:
      "AI-powered dynamic pricing, competitor rate intelligence, and demand forecasting — built into your hotel PMS.",
  },
};

const featureGroups = [
  {
    icon: "TrendingUp",
    visual: "dynamic-pricing",
    title: "Dynamic Pricing",
    desc: "Rule-based and formula-driven pricing that adjusts automatically.",
    features: [
      "Rules-based dynamic pricing (occupancy, lead time, seasonality, events)",
      "Formula-based derived pricing",
      "Multiple rate plans (BAR, NR, corporate, long-stay, package)",
      "Extra adult/child/infant dynamic pricing",
      "Open Pricing architecture (each room type × rate plan × channel)",
      "Blackout controls & restriction management",
    ],
  },
  {
    icon: "Search",
    visual: "competitor-rates",
    title: "Market Intelligence",
    desc: "Know what your competitors are charging — every day.",
    features: [
      "Competitor rate scraping (daily)",
      "Rate parity monitoring & violation alerts",
      "Demand forecasting (14/30/60/90-day)",
      "Pickup pace reports (vs. same time last year)",
      "LOS optimisation & minimum stay controls",
      "Occupancy heatmaps & demand calendar",
    ],
  },
  {
    icon: "Users",
    visual: "group-quote",
    title: "Group & Corporate Pricing",
    desc: "Optimise group business without displacing higher-value bookings.",
    features: [
      "Group pricing engine",
      "Displacement cost analysis",
      "Quotation builder with auto-calculation",
      "Contracted corporate rates with negotiated minimums",
    ],
  },
  {
    icon: "BarChart3",
    visual: "revenue-dashboard",
    title: "Revenue Dashboard",
    desc: "Every KPI you need, updated in real-time.",
    features: [
      "ADR, RevPAR, occupancy — daily/MTD/YTD",
      "Revenue by channel, room type, rate plan",
      "Forecast vs. actual comparison",
      "Pickup pace reports",
    ],
  },
];

const checklist = [
  "Rules-based dynamic pricing engine",
  "Formula-based derived pricing",
  "Open Pricing architecture",
  "Multiple rate plans (BAR, NR, corporate, long-stay)",
  "Package rate builder",
  "Extra occupant pricing",
  "Blackout & restriction management",
  "Competitor rate scraping (daily)",
  "Rate parity monitoring & alerts",
  "14/30/60/90-day demand forecasting",
  "Pickup pace vs. STLY",
  "LOS optimisation",
  "Minimum stay controls",
  "Occupancy heatmaps",
  "Demand calendar overlay",
  "Group pricing engine",
  "Displacement cost analysis",
  "Quotation builder",
  "ADR / RevPAR / Occupancy dashboards",
  "Forecast vs. actual tracking",
  "Revenue Autopilot (roadmap)",
  "Surge pricing automation (roadmap)",
];

const integrations = [
  { icon: "Building2", name: "PMS", href: "/platform/pms" },
  { icon: "Signal", name: "Channel Manager", href: "/platform/channel-manager" },
  { icon: "Globe", name: "Booking Engine", href: "/platform/booking-engine" },
  { icon: "BarChart3", name: "Analytics & BI", href: "/platform/analytics" },
];

const related = [
  { icon: "Signal", name: "Channel Manager", desc: "Push optimized rates to 100+ OTAs instantly.", href: "/platform/channel-manager" },
  { icon: "BarChart3", name: "Analytics & BI", desc: "Full revenue dashboards and P&L tracking.", href: "/platform/analytics" },
  { icon: "Award", name: "Loyalty & Upselling", desc: "Revenue from every booking, not just rates.", href: "/platform/loyalty" },
];

const outcomes = [
  { metric: "31%",   label: "RevPAR improvement",          attribution: "Mid-scale hotel, first quarter" },
  { metric: "Daily", label: "Competitor rate intelligence", attribution: "City hotel, 60 rooms" },
  { metric: "₹0",    label: "Extra cost — RMS is built in", attribution: "Every StayStack customer" },
  { metric: "90-day",label: "Demand forecast horizon",      attribution: "Resort, 80 rooms, Kerala" },
];

const testimonial = {
  quote: "Our RevPAR grew 31% in the first quarter after switching. The competitor rate scraping alone changed how we price weekends.",
  name: "Vikram Anand",
  role: "Owner",
  company: "The Grand Meridian, Jaipur",
};

const faqItems = [
  {
    question: "Does the RMS update rates automatically, or does it just recommend?",
    answer:
      "Both modes are available. In recommendation mode, the system shows suggested rate adjustments and you approve them before they apply. In autopilot mode, rates update automatically based on your configured yield rules. Most hotels start in recommendation mode and switch to autopilot after a few weeks of validating the suggestions.",
  },
  {
    question: "Does it track competitor rates in real-time?",
    answer:
      "Yes. Competitor rate intelligence shows real-time and historical rates from your competitive set across all major OTAs. You can set rate parity alerts and competitive positioning targets — for example, maintaining your rates within 5% of the median competitor for a given date.",
  },
  {
    question: "Can different room types follow different pricing rules?",
    answer:
      "Yes. Each room type can have independent pricing rules, base rates, and yield thresholds. A superior ocean view suite and a standard garden room can follow completely different yield curves based on their individual demand patterns and price sensitivity.",
  },
  {
    question: "How does revenue management work for multi-property hotel groups?",
    answer:
      "Group revenue managers see all properties in one dashboard. Rate decisions can be made at the portfolio level — adjusting rates across multiple properties simultaneously — or at the individual property level. Cross-property demand correlation is surfaced in the analytics to support portfolio-level pricing decisions.",
  },
  {
    question: "Is revenue management included in the StayStack subscription or an add-on?",
    answer:
      "Revenue management is included in all StayStack subscriptions — it is not a separate add-on or separately priced module. Dynamic pricing, competitor intelligence, demand forecasting, and yield automation are available without additional cost at any subscription tier.",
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

export default function RevenueManagementPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FeatureHero
        label="Revenue"
        breadcrumb="Revenue Management"
        title="Maximize revenue. Automatically."
        subtitle="A built-in Revenue Management System with AI-powered pricing, competitor rate intelligence, and demand forecasting — no separate RMS needed."
        glow="pink"
        screenshotType="revenue"
        variant="gold"
      />
      <ProblemSolution
        oldWay={[
          "Spreadsheets with manual rate updates. Revenue decisions based on gut feel, not data.",
          "No visibility into competitor pricing until it's too late. OTA dependency grows every year.",
          "Separate RMS software costs $500–$2,000/month and still requires a dedicated revenue manager.",
        ]}
        newWay={[
          "Rules-based and AI-assisted pricing adjusts rates automatically based on demand, lead time, and comp set.",
          "Daily competitor rate scraping gives you market context before making pricing decisions.",
          "Revenue Management is built into StayStack — same subscription, zero extra cost.",
        ]}
      />
      <FeatureGroups groups={featureGroups} />
      <MidPageCTA heading="Want to see dynamic pricing in action?" sub="Book a 20-minute demo — we'll walk through rate rules, competitor intel, and demand forecasting." />
      <FullChecklist items={checklist} />
      <OutcomeMetrics metrics={outcomes} />
      <FeatureTestimonial {...testimonial} />
      <ROICallout
        title="See your potential RevPAR lift"
        desc="Tell us your current ADR, occupancy, and room count — we'll show you what optimized pricing could look like."
        metrics={[
          { label: "RevPAR lift",      value: "Up to 31%",  note: "first quarter after switching" },
          { label: "Competitor intel", value: "Daily",      note: "rate scraping every 24 hours"  },
          { label: "Extra RMS cost",   value: "₹0",         note: "built into every StayStack plan"},
        ]}
      />
      <IntegrationContext modules={integrations} />
      <RelatedFeatures features={related} />

      <section className="py-16 md:py-24 border-t border-white/6">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col gap-3 mb-10">
              <SectionLabel>Frequently Asked Questions</SectionLabel>
              <h2 className="font-display font-bold text-display-md text-text tracking-tight">
                Common questions about Revenue Management
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA
        title="Stop leaving revenue on the table."
        subtitle="See how StayStack's built-in RMS uses demand data, competitor rates, and your own history to maximize RevPAR automatically."
      />
    </>
  );
}
