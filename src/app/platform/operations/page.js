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
  title: "Operations & Back Office",
  description:
    "Real-time hotel operations software — housekeeping management, maintenance ticketing, inventory control, and expense tracking in one connected back-office module.",
  keywords: [
    "hotel operations software",
    "hotel housekeeping management software",
    "hotel maintenance ticketing",
    "hotel back office software",
    "hotel inventory management",
    "hotel operations management India",
    "hotel housekeeping app",
  ],
  alternates: { canonical: "/platform/operations" },
  openGraph: {
    title: "Operations & Back Office | StayStack",
    description:
      "Real-time hotel operations — housekeeping management, maintenance ticketing, inventory control, and expense tracking in one back-office module.",
    url: "https://staystack.in/platform/operations",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Operations & Back Office | StayStack",
    description:
      "Real-time housekeeping, maintenance ticketing, inventory control, and expense tracking in one module.",
  },
};

const featureGroups = [
  { icon: "Sparkles", visual: "housekeeping-grid", title: "Housekeeping", desc: "Real-time room status and task management.", features: ["Real-time room status (Vacant/Occupied/Dirty/Clean/Inspected/OOO)", "Automatic task assignment (checkout-triggered)", "Housekeeping supervisor dashboard", "Mobile staff app (update room status from phone)", "DND and room block management", "Room inspection checklists with photo", "Productivity dashboards per staff member", "Lost & found log"] },
  { icon: "Wrench", visual: "maintenance", title: "Maintenance & Engineering", desc: "Track and resolve every issue with SLA accountability.", features: ["Maintenance ticket creation (text, photo, video)", "Department routing (AC, plumbing, electrical, IT)", "SLA timers & escalation workflows", "Supervisor assignment & monitoring", "Preventive maintenance scheduling (recurring tasks)", "Asset lifecycle tracking", "Maintenance history per room"] },
  { icon: "Package", visual: "inventory", title: "Inventory & Procurement", desc: "Full stock visibility across every department.", features: ["Stock ledger (in/out tracking)", "Minibar management (auto-post to guest folio)", "Vendor & supplier management", "Purchase order workflow (create, approve, track)", "Goods received notes (GRN)", "Automated reorder alerts", "Consumption analytics", "Inter-department stock transfers"] },
  { icon: "CreditCard", visual: "expense", title: "Expense Management", desc: "Complete cost visibility for owners and GMs.", features: ["Receipt upload & categorization", "Daily/monthly/yearly expense summaries", "Property & brand-level visibility", "Vendor bill tracking & approval workflow", "Budget vs. actual comparisons"] },
];

const checklist = [
  "Real-time room status dashboard",
  "Auto housekeeping task assignment",
  "Mobile staff app",
  "Room inspection checklists",
  "Photo-based inspection records",
  "DND & room block management",
  "Lost & found log",
  "Staff productivity tracking",
  "Maintenance ticket creation (photo/video)",
  "Department routing",
  "SLA timers & escalation",
  "Preventive maintenance scheduling",
  "Asset lifecycle tracking",
  "Maintenance history per room",
  "Full stock ledger",
  "Minibar auto-charge to folio",
  "Vendor management",
  "PO workflow (create, approve, track)",
  "GRN (goods received notes)",
  "Automated reorder alerts",
  "Consumption analytics",
  "Inter-department transfers",
  "Receipt upload & categorization",
  "Budget vs. actual tracking",
];

const related = [
  { icon: "Zap", name: "Automation Engine", desc: "Auto-trigger tasks from PMS events.", href: "/platform/automation" },
  { icon: "UtensilsCrossed", name: "F&B POS", desc: "Inventory tied to recipe-level costing.", href: "/platform/pos" },
  { icon: "BarChart3", name: "Analytics & BI", desc: "Operations dashboards for GMs.", href: "/platform/analytics" },
];

const outcomes = [
  { metric: "Real-time", label: "Room status for front desk",      attribution: "Full-service hotel, 80 rooms" },
  { metric: "Zero",      label: "Missed minibar charges",          attribution: "City hotel, 4 months running" },
  { metric: "Auto",      label: "Maintenance SLA escalation",      attribution: "Resort chain, 3 properties" },
  { metric: "0",         label: "WhatsApp groups for housekeeping", attribution: "After switching to StayStack" },
];

const testimonial = {
  quote: "Our housekeeping coordinator doesn't use WhatsApp groups anymore. Room status is live, tasks are auto-assigned, and we haven't missed a minibar charge in months.",
  name: "Deepika Nair",
  role: "Operations Manager",
  company: "BlueSky Hospitality, Mumbai",
};

const faqItems = [
  {
    question: "How does housekeeping status sync with the front desk?",
    answer:
      "Housekeeping staff update room status in real-time on their phone — Dirty, In Progress, Inspected, Clean. Front desk sees live room status on the reservation calendar and assigns rooms to arriving guests only when marked clean and inspected. No phone calls or walkie-talkie coordination needed.",
  },
  {
    question: "Can housekeeping tasks be assigned automatically?",
    answer:
      "Yes. Auto-assignment distributes housekeeping tasks by floor, staff availability, and priority — checkout rooms first, then stayover rooms. Staff receive their task list on their phone at the start of each shift, updated automatically as the day's occupancy changes.",
  },
  {
    question: "How does maintenance ticketing work?",
    answer:
      "Maintenance tickets are created by front desk, housekeeping, or guests (via in-stay WhatsApp). Each ticket has a priority level, assigned technician, and SLA timer. Managers see all open tickets and their resolution status in the operations dashboard. Tickets are closed with a resolution note for the audit trail.",
  },
  {
    question: "Does it track hotel inventory and housekeeping supplies?",
    answer:
      "Yes. The back office inventory module tracks housekeeping supplies, amenity stock, and F&B inventory. Low-stock alerts trigger automatically when items fall below configured thresholds. Usage tracking by room or outlet helps identify waste and prevent over-ordering.",
  },
  {
    question: "Can operations data appear in the analytics dashboard alongside revenue?",
    answer:
      "Yes. Operations metrics — housekeeping turnaround time, maintenance ticket volume, average resolution time — appear in the analytics dashboard alongside revenue metrics. GMs get a complete operational picture, not just financial performance, in one view.",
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

export default function OperationsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FeatureHero
        label="Operations"
        breadcrumb="Operations & Back Office"
        title="Lean operations. Zero chaos."
        subtitle="Housekeeping, maintenance, inventory, and expenses — all coordinated in real-time, all in one platform."
        screenshotType="dashboard"
      />
      <ProblemSolution
        sectionLabel="The Operations Shift"
        heading={<>Why ops teams <GradientText variant="gold">stop using WhatsApp groups.</GradientText></>}
        oldHeading="WhatsApp & sticky notes"
        oldSub="manual, untracked"
        newHeading="Real-time dashboard"
        newSub="synced, SLA-tracked"
        oldWay={["WhatsApp groups for housekeeping coordination. No real-time room status visibility.", "Maintenance requests via sticky notes or verbal handovers. No SLA tracking.", "Inventory managed in spreadsheets. Minibar charges missed. Reorder alerts non-existent."]}
        newWay={["Checkout triggers housekeeping task automatically. Room status syncs to front desk in real-time.", "Every maintenance ticket is tracked, routed, timed, and escalated if the SLA is breached.", "Full stock ledger, automated reorder alerts, and minibar charges posted directly to guest folios."]}
      />
      <FeatureGroups groups={featureGroups} />

      {/* Roadmap callout */}
      <section className="py-8 bg-bg-2">
        <Container size="md">
          <Card className="p-5 border-blue/20 bg-blue-4/10">
            <Badge variant="blue" size="sm" className="mb-2">Coming Soon</Badge>
            <p className="font-semibold text-text text-sm">Unified Staff App</p>
            <p className="text-text-3 text-xs mt-1">One mobile app for every department. Housekeeping, maintenance, F&B, front desk — one interface, zero confusion.</p>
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
                Common questions about Operations & Back Office
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA
        title="Run tighter operations."
        subtitle="See how StayStack connects every back-office function — from checkout to clean room — with zero manual triggers."
      />
    </>
  );
}
