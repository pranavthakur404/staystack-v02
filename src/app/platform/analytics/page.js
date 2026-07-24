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
  title: "Analytics & Business Intelligence",
  description:
    "Cross-property hotel dashboards for owners, GMs, and finance teams — RevPAR, ADR, occupancy, channel mix, and demand forecasting in real time.",
  keywords: [
    "hotel analytics software",
    "hotel business intelligence",
    "hotel RevPAR dashboard",
    "hotel occupancy analytics",
    "cross-property hotel reporting",
    "hotel GM dashboard",
    "hotel revenue analytics India",
    "hotel KPI software",
  ],
  alternates: { canonical: "/platform/analytics" },
  openGraph: {
    title: "Analytics & Business Intelligence | StayStack",
    description:
      "Cross-property hotel dashboards for owners, GMs, and finance teams — RevPAR, ADR, occupancy, channel mix, and demand forecasting in real time.",
    url: "https://staystack.in/platform/analytics",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Analytics & Business Intelligence | StayStack",
    description:
      "Cross-property hotel dashboards — RevPAR, ADR, occupancy, channel mix, and demand forecasting in real time.",
  },
};

const featureGroups = [
  { icon: "Building2", visual: "gm-dashboard", title: "GM Dashboard", desc: "Everything the GM needs to start the day.", features: ["Today's occupancy, check-ins, check-outs, revenue", "RevPAR, ADR, occupancy vs. yesterday and STLY", "Housekeeping status summary", "Outstanding maintenance tickets", "Channel contribution today"] },
  { icon: "DollarSign", visual: "revenue-dashboard", title: "Revenue Dashboard", desc: "Deep revenue analysis across channels and periods.", features: ["RevPAR/ADR/Occupancy — daily/MTD/YTD", "Pickup pace vs. same time last year", "Revenue by channel, room type, rate plan", "Forecast vs. actual", "Rate parity status"] },
  { icon: "ClipboardList", visual: "finance-dashboard", title: "Finance Dashboard", desc: "Full financial visibility for ownership and finance teams.", features: ["Daily revenue report", "Department-wise P&L", "Outstanding dues & city ledger", "GST liability report", "Cash flow summary"] },
  { icon: "Globe", visual: "owner-portal", title: "Owner Portal", desc: "Performance visibility for property owners, without operational detail.", features: ["Multi-property revenue summary", "Cross-property RevPAR benchmarking", "Cost breakdowns (rooms, F&B, maintenance)", "NOI (Net Operating Income) estimate", "Scheduled report delivery (weekly/monthly)"] },
];

const checklist = [
  "GM daily dashboard",
  "Revenue Manager dashboard",
  "Finance dashboard",
  "Operations dashboard",
  "Channel analytics dashboard",
  "Owner portal (multi-property)",
  "Cross-brand performance dashboards",
  "ADR / RevPAR / Occupancy KPIs",
  "Daily / MTD / YTD views",
  "Pickup pace vs. STLY",
  "Revenue by channel, room type, rate plan",
  "Forecast vs. actual comparison",
  "Rate parity status",
  "Department-wise P&L",
  "GST liability report",
  "City ledger & outstanding dues",
  "Cash flow summary",
  "Housekeeping productivity reports",
  "Maintenance SLA compliance",
  "F&B revenue by outlet",
  "Cross-property RevPAR benchmarking",
  "NOI estimate (per property)",
  "Excel / PDF / CSV exports",
  "Scheduled report auto-delivery",
  "Natural language queries (roadmap)",
];

const related = [
  { icon: "TrendingUp", name: "Revenue Management", desc: "Revenue intelligence feeding analytics.", href: "/platform/revenue-management" },
  { icon: "Sparkles", name: "Operations", desc: "Operational data in analytics dashboards.", href: "/platform/operations" },
  { icon: "Layers", name: "Multi-Brand Strategy", desc: "Cross-brand revenue comparison.", href: "/platform/multi-brand" },
];

const outcomes = [
  { metric: "10+",          label: "Dashboard types, live in real-time", attribution: "Multi-property group" },
  { metric: "Zero",         label: "Month-end Excel reports needed",     attribution: "Owner, 3 properties" },
  { metric: "Daily",        label: "GM digest delivered automatically",  attribution: "Full-service hotel, NCR" },
  { metric: "Multi-prop.",  label: "Owner portal — all in one view",     attribution: "Hotel group, 5 properties" },
];

const testimonial = {
  quote: "Our owner used to wait for month-end reports. Now he logs into the owner portal every morning. Decision-making has completely changed.",
  name: "Suresh Menon",
  role: "VP Revenue",
  company: "Horizon Resort & Spa, Kerala",
};

const faqItems = [
  {
    question: "Can property owners access performance data without seeing operational details?",
    answer:
      "Yes. StayStack supports role-based dashboard access. Property owners see revenue, occupancy, RevPAR, and NOI. GMs see operational metrics and department-level data. Revenue managers see channel mix and pricing performance. Each role sees exactly what's relevant to their decisions — nothing more.",
  },
  {
    question: "How far back does historical reporting go?",
    answer:
      "Historical reporting goes back to your first day on StayStack. For hotels migrating from another PMS, historical data from the previous system can be imported during onboarding for trend comparison and year-over-year analysis.",
  },
  {
    question: "Can I benchmark my property against competitors?",
    answer:
      "Competitor rate tracking gives you a real-time view of competitor pricing on OTAs. Combined with your own ADR and RevPAR data, you can see your pricing position relative to the competitive set and identify rate opportunities before they pass.",
  },
  {
    question: "Are reports automated and schedulable?",
    answer:
      "Yes. Reports can be configured to run on a schedule — daily, weekly, or monthly — and sent automatically by email to designated recipients. Owners, investors, and department heads receive their reports without anyone needing to manually compile or send them.",
  },
  {
    question: "Does the analytics module work across a hotel group managing multiple properties?",
    answer:
      "Yes. The group analytics dashboard shows all properties side by side — compare RevPAR, occupancy, ADR, and revenue mix across your portfolio. You can drill into any individual property for property-level detail, or view consolidated group performance in one screen.",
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

export default function AnalyticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FeatureHero
        label="Analytics"
        breadcrumb="Analytics & BI"
        title="See your entire portfolio. Instantly."
        subtitle="Cross-property, cross-brand dashboards that give owners, GMs, and finance teams the insights they need — without touching a spreadsheet."
        screenshotType="dashboard"
      />
      <ProblemSolution
        sectionLabel="The Reporting Shift"
        heading={<>Why GMs <GradientText variant="gold">ditch the spreadsheets.</GradientText></>}
        oldHeading="Manual reports"
        oldSub="siloed, delayed"
        newHeading="Live dashboards"
        newSub="real-time, unified"
        oldWay={["RevPAR and ADR data lives in separate PMS reports. No owner portal. Monthly reports are manual.", "No way to compare performance across properties without building Excel models.", "Finance data requires accounting software exports. P&L takes days to compile."]}
        newWay={["Every KPI — ADR, RevPAR, occupancy, P&L — is live in one dashboard. No exports needed.", "Cross-property benchmarking shows how each property is performing vs. the portfolio average.", "Owners log into their own portal to see revenue, costs, and NOI — without seeing operational detail."]}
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
                Common questions about Analytics & Business Intelligence
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA
        title="Stop managing with spreadsheets."
        subtitle="See how StayStack's dashboards give owners, GMs, and revenue managers the real-time data they need to make faster decisions."
      />
    </>
  );
}
