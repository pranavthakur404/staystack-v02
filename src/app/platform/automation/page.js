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
  title: "Automation Engine",
  description:
    "Zero-touch hotel operations — automate guest communications, housekeeping triggers, maintenance workflows, night audit, and revenue actions without manual intervention.",
  keywords: [
    "hotel automation software",
    "hotel workflow automation",
    "hotel guest communication automation",
    "WhatsApp hotel automation",
    "hotel housekeeping automation",
    "hotel operations automation India",
    "hotel night audit automation",
  ],
  alternates: { canonical: "/platform/automation" },
  openGraph: {
    title: "Automation Engine | StayStack",
    description:
      "Zero-touch hotel operations — automate guest communications, housekeeping, maintenance workflows, and revenue actions without manual intervention.",
    url: "https://staystack.in/platform/automation",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Automation Engine | StayStack",
    description:
      "Zero-touch hotel operations — automate guest communications, housekeeping, maintenance, and revenue actions.",
  },
};

const featureGroups = [
  { icon: "Bell", visual: "automation-flow", title: "Guest Journey Automation", desc: "Every guest communication, perfectly timed.", features: ["Booking confirmation → WhatsApp + Email auto-send", "Pre-arrival (3 days before): instructions, upsell, balance payment link", "Pre-arrival (1 day before): check-in reminder, room details", "Check-in → room assignment → housekeeping prep trigger", "In-stay: service request acknowledgement, status updates", "Pre-checkout (12 hours before): checkout reminder, invoice preview", "Post-checkout: thank you, loyalty points, review request"] },
  { icon: "Settings2", visual: "ops-triggers", title: "Operational Automation", desc: "Hotel operations that run themselves.", features: ["Checkout → housekeeping task auto-created", "Room inspection passed → front desk room availability update", "Maintenance ticket created → engineer assigned by department rules", "SLA breach → supervisor escalation notification", "Low inventory item → reorder alert + purchase request creation", "Night audit → scheduled, auto-run, report delivered to GM"] },
  { icon: "DollarSign", visual: "rate-alerts", title: "Revenue Automation", desc: "Pricing that responds to the market, automatically.", features: ["Occupancy threshold reached → rate increase trigger", "Lead time threshold → rate adjustment", "Event calendar → blackout or surge pricing trigger", "Rate parity violation → alert to revenue manager", "Competitor rate drop → notification to GM"] },
  { icon: "BellRing", visual: "report-digest", title: "Internal Communication Automation", desc: "Reports and digests delivered without anyone sending them.", features: ["Daily operations digest → GM inbox every morning", "Housekeeping completion % → supervisor 11am report", "Outstanding maintenance tickets → engineering daily report", "Revenue summary → owner portal weekly email"] },
];

const checklist = [
  "Booking confirmation auto-send (WhatsApp + Email)",
  "Pre-arrival sequence (3-day + 1-day)",
  "Pre-arrival upsell offer trigger",
  "Balance payment link automation",
  "Check-in triggered housekeeping prep",
  "Service request auto-acknowledgement",
  "Pre-checkout reminder + invoice preview",
  "Post-checkout thank you & loyalty update",
  "Review request auto-send",
  "Re-engagement offer trigger",
  "Birthday/anniversary automation",
  "Checkout → housekeeping task creation",
  "Room inspection → availability update",
  "Maintenance routing by department",
  "SLA breach escalation",
  "Low stock reorder alert",
  "Night audit auto-schedule",
  "Occupancy-triggered rate rules",
  "Lead time rate adjustment",
  "Rate parity violation alert",
  "Competitor rate drop notification",
  "Daily GM operations digest",
  "Weekly owner revenue summary",
];

const related = [
  { icon: "Bell", name: "Guest Experience", desc: "The guest-facing side of automation.", href: "/platform/guest-experience" },
  { icon: "Sparkles", name: "Operations", desc: "Operational automation for housekeeping and maintenance.", href: "/platform/operations" },
  { icon: "TrendingUp", name: "Revenue Management", desc: "Revenue automation and rate triggers.", href: "/platform/revenue-management" },
];

const outcomes = [
  { metric: "1 FTE",  label: "Reduction in front office staffing", attribution: "Boutique hotel, 45 rooms" },
  { metric: "Zero",   label: "Manual triggers for any workflow",   attribution: "All automated properties" },
  { metric: "Auto",   label: "Night audit runs without staff",     attribution: "Every StayStack property" },
  { metric: "All",    label: "Departments connected by automation",attribution: "Guest, ops, revenue, reporting" },
];

const testimonial = {
  quote: "We reduced our front office staffing by 1 FTE after automation took over routine communications. The team now focuses on actual guest service.",
  name: "Meera Bose",
  role: "General Manager",
  company: "Arjun Palace Hotels",
};

const faqItems = [
  {
    question: "Which guest communications can be automated?",
    answer:
      "The automation engine handles the full guest journey: booking confirmation, pre-arrival check-in link, arrival-day room-ready notification, in-stay service follow-ups, and post-checkout review requests. All messages can be sent via WhatsApp, email, or both — configurable per communication type.",
  },
  {
    question: "Can I customize the triggers and timing for each automation?",
    answer:
      "Yes. Every automation rule is configurable — you set the trigger (booking confirmed, X hours before arrival, checkout completed) and the timing. You can create different automation sequences for different guest segments, booking sources, or stay types.",
  },
  {
    question: "Does automation require staff to be present 24/7?",
    answer:
      "No. Automated workflows run without staff involvement. A booking confirmed at 2am triggers the confirmation message automatically. Pre-arrival WhatsApp messages go out at your configured time regardless of staffing. Staff receive escalation alerts only when manual intervention is actually needed.",
  },
  {
    question: "Can automation trigger revenue actions, not just communications?",
    answer:
      "Yes. Revenue automations can apply rate changes based on occupancy thresholds — for example, increasing rates automatically when occupancy for a future date exceeds 80%. Yield rules run without requiring a revenue manager to monitor demand daily.",
  },
  {
    question: "How does automation handle WhatsApp opt-outs?",
    answer:
      "WhatsApp communications comply with WhatsApp Business API policies. Guests who reply \"STOP\" are automatically opted out from marketing messages while still receiving transactional communications like booking confirmations and check-in instructions. Email automations include standard unsubscribe links.",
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

export default function AutomationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FeatureHero
        label="Automation"
        breadcrumb="Automation Engine"
        title="Your hotel, running itself."
        subtitle="A unified automation engine that connects every department — from guest communications to housekeeping to maintenance — without a single manual trigger."
        screenshotType="content"
      />
      <ProblemSolution
        sectionLabel="The Automation Shift"
        heading={<>Why hotels <GradientText variant="gold">stop doing it by hand.</GradientText></>}
        oldHeading="Manual triggers"
        oldSub="staff-dependent, inconsistent"
        newHeading="Zero-touch ops"
        newSub="event-driven, automatic"
        oldWay={["Every guest communication requires someone to remember to send it. Inconsistent, error-prone.", "Housekeeping coordination via WhatsApp. Maintenance escalations via phone calls. Night audit requires a dedicated staff member.", "Revenue decisions made reactively. Rate parity violations discovered days after they happen."]}
        newWay={["Every guest communication is automated — confirmation, pre-arrival, in-stay, checkout, post-stay — without any staff action.", "Checkout triggers housekeeping automatically. Maintenance SLAs escalate before they're breached. Night audit runs on a schedule.", "Rate triggers respond to occupancy and lead time automatically. Parity violations alert the revenue manager in real-time."]}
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
                Common questions about the Automation Engine
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA
        title="Automate your entire operation."
        subtitle="See how StayStack's automation engine connects every department — so your hotel runs on triggers, not manual effort."
      />
    </>
  );
}
