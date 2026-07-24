import {
  FeatureHero, ProblemSolution, FeatureGroups, HowItWorks,
  FullChecklist, RelatedFeatures, FeatureCTA,
  OutcomeMetrics, FeatureTestimonial,
} from "@/components/sections/FeaturePageLayout";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";
import FAQAccordion from "@/components/sections/FAQAccordion";

export const metadata = {
  title: "PMS & Front Office",
  description:
    "A cloud-native hotel PMS that centralises every reservation, folio, and check-in — with drag-and-drop calendar, group bookings, night audit, and GST-compliant billing.",
  keywords: [
    "hotel PMS India",
    "cloud hotel property management system",
    "hotel front office software",
    "hotel reservation management",
    "cloud PMS India",
    "hotel folio management",
    "hotel check-in software",
    "hotel night audit software",
  ],
  alternates: { canonical: "/platform/pms" },
  openGraph: {
    title: "PMS & Front Office | StayStack",
    description:
      "A cloud-native hotel PMS — reservations, folios, check-in/check-out, night audit, and GST billing in one unified front office module.",
    url: "https://staystack.in/platform/pms",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PMS & Front Office | StayStack",
    description:
      "A cloud-native hotel PMS — reservations, folios, check-in/check-out, night audit, and GST billing in one unified front office module.",
  },
};

const featureGroups = [
  {
    icon: "Calendar",
    visual: "booking-calendar",
    title: "Reservations",
    desc: "Complete reservation lifecycle management.",
    features: [
      "Full reservation lifecycle (create, modify, cancel)",
      "Drag-and-drop reservation calendar",
      "Dynamic room assignment & auto-assign",
      "Group & multi-room bookings",
      "Walk-in reservation with instant ID capture",
      "Waitlist management",
      "Guest stay extension & early check-in",
      "Override pricing with permission-based controls",
    ],
  },
  {
    icon: "Key",
    visual: "checkin-flow",
    title: "Check-In / Check-Out",
    desc: "Fast, digital, and fully automated.",
    features: [
      "Digital check-in with ID upload & eSignature",
      "Room readiness verification",
      "Auto-checkout with invoice generation",
      "Group check-in/checkout",
      "Self-service kiosk support (roadmap)",
    ],
  },
  {
    icon: "Receipt",
    visual: "folio",
    title: "Folio & Billing",
    desc: "Accurate billing, zero manual reconciliation.",
    features: [
      "Split folios (room + F&B + extras)",
      "Deposit & pre-authorisation management",
      "Refund processing",
      "Tax posting (GST-configurable)",
      "Corporate billing → city ledger",
      "Auto-invoice on checkout",
    ],
  },
  {
    icon: "LayoutDashboard",
    visual: "ops-dashboard",
    title: "Operations",
    desc: "Live hotel dashboard for front office teams.",
    features: [
      "In-house guest dashboard (live view)",
      "Shift handover notes",
      "Night audit automation",
      "Front office service request logging (SLA-tracked)",
      "Who's inside the hotel (live view)",
      "Reservation calendar with demand heatmap overlay",
    ],
  },
];

const checklist = [
  "Unlimited reservations & room types",
  "Drag-and-drop room calendar",
  "Multi-room & group booking",
  "Walk-in capture with ID scan",
  "Digital check-in & eSignature",
  "Auto room assignment engine",
  "Waitlist & standby management",
  "Split folio management",
  "GST-compliant invoicing",
  "City ledger & corporate billing",
  "Night audit (auto-scheduled)",
  "Shift handover notes",
  "In-house guest live dashboard",
  "SLA-tracked service requests",
  "Demand heatmap on calendar",
  "Reservation calendar filters",
  "Early check-in / late checkout",
  "Guest stay extension flow",
  "Permission-based rate overrides",
  "Full audit trail on all changes",
];

const related = [
  { icon: "Signal", name: "Channel Manager", desc: "Sync all OTAs in real-time.", href: "/platform/channel-manager" },
  { icon: "Globe", name: "Booking Engine", desc: "Commission-free direct bookings.", href: "/platform/booking-engine" },
  { icon: "Bell", name: "Guest Experience", desc: "Digital check-in, loyalty, upsell.", href: "/platform/guest-experience" },
];

const outcomes = [
  { metric: "40%",   label: "Faster check-ins",           attribution: "Boutique hotel, 45 rooms, NCR" },
  { metric: "Zero",  label: "Manual night audits",         attribution: "Full-service resort, 120 rooms, Goa" },
  { metric: "2 hrs", label: "Saved daily on folios",       attribution: "City hotel, 60 rooms" },
  { metric: "100%",  label: "Folio accuracy on checkout",  attribution: "Serviced apartments, Pune" },
];

const testimonial = {
  quote: "We cut check-in time from 12 minutes to under 3. The folio reconciliation alone saved our front office 2 hours every single night.",
  name: "Rahul Mehra",
  role: "General Manager",
  company: "The Riverside Suites, Rishikesh",
};

const faqItems = [
  {
    question: "Can I manage multiple properties from one PMS login?",
    answer:
      "Yes. StayStack supports multi-property management from a single account. You switch between properties from the navigation, with role-based access ensuring front desk staff see only their assigned property while GMs and group directors can see across all properties.",
  },
  {
    question: "Does the PMS work on mobile and tablet?",
    answer:
      "Yes. StayStack is fully browser-based and optimized for all screen sizes. Front desk operations, housekeeping status checks, and reservation management work on any device — phone, tablet, or desktop — with no app installation required.",
  },
  {
    question: "How does night audit work?",
    answer:
      "Night audit runs automatically on a configurable schedule. It closes the business day, rolls occupancy, posts room charges, and generates the daily reports — all without staff needing to manually trigger it. You review the audit summary the next morning.",
  },
  {
    question: "Can I handle group bookings and block reservations?",
    answer:
      "Yes. Group bookings are managed as a single block — one group reservation for multiple rooms with one contact, split billing options, and group check-in and check-out workflows. Allotment blocks for travel agents and corporate accounts are also supported.",
  },
  {
    question: "Is GST billing built in?",
    answer:
      "Yes. StayStack generates GST-compliant invoices automatically with configurable tax codes per room type and charge category, SAC codes, and GSTIN fields for B2B corporate billing. Invoices are generated on checkout and can be emailed directly to guests or corporate accounts.",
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

export default function PMSPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FeatureHero
        label="Operations"
        breadcrumb="PMS & Front Office"
        title="The front desk of the future, built for today."
        subtitle="A cloud-native PMS that centralises every reservation, folio, and check-in — accessible from any device, anywhere, in real-time."
        screenshotType="dashboard"
      />
      <ProblemSolution
        sectionLabel="The PMS Shift"
        heading={<>Why hotels <GradientText variant="gold">retire their old PMS.</GradientText></>}
        oldHeading="Legacy PMS"
        oldSub="manual, disconnected"
        newHeading="StayStack PMS"
        newSub="automated, connected"
        oldWay={[
          "Siloed reservation systems with manual updates, phone calls for availability, paper folios.",
          "Disconnected housekeeping — front desk doesn't know room status until someone calls.",
          "Night audit takes hours of manual work. Rate overrides require manager escalation every time.",
        ]}
        newWay={[
          "One unified dashboard. Every booking from every source. Every room status updated in real-time.",
          "Every folio reconciled automatically. Night audit runs on a schedule, no staff needed.",
          "Override pricing with permission-based controls. Housekeeping status syncs live with front desk.",
        ]}
      />
      <FeatureGroups groups={featureGroups} />
      <HowItWorks steps={[
        { title: "Guest books (any channel)", desc: "Reservation auto-appears in PMS from OTA, booking engine, or direct entry." },
        { title: "Room assigned & team notified", desc: "Auto-assignment engine picks the best room. Housekeeping is notified of arrival." },
        { title: "Digital check-in", desc: "Guest uploads ID, signs digitally. Room key or code issued. Folio opens automatically." },
        { title: "Auto-checkout & invoice", desc: "On checkout, folio is totaled, GST applied, invoice sent. Night audit runs overnight." },
      ]} />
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
                Common questions about the PMS & Front Office
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA
        title="See the PMS in action."
        subtitle="Book a live demo and we'll walk you through every module — reservations, folios, housekeeping sync, and more."
      />
    </>
  );
}
