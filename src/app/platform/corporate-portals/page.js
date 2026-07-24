import {
  FeatureHero, ProblemSolution, FeatureGroups, FullChecklist,
  RelatedFeatures, FeatureCTA,
  OutcomeMetrics, FeatureTestimonial,
} from "@/components/sections/FeaturePageLayout";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";
import FAQAccordion from "@/components/sections/FAQAccordion";

export const metadata = {
  title: "Corporate & Agent Portals",
  description:
    "Self-serve hotel B2B booking portals for corporate clients and travel agents — contracted rates, credit billing, GST invoicing, and commission tracking without manual emails.",
  keywords: [
    "hotel corporate portal software",
    "hotel travel agent portal",
    "hotel B2B booking portal",
    "corporate hotel booking system India",
    "hotel contracted rate management",
    "hotel GST invoicing B2B",
    "hotel agent commission software",
  ],
  alternates: { canonical: "/platform/corporate-portals" },
  openGraph: {
    title: "Corporate & Agent Portals | StayStack",
    description:
      "Self-serve hotel B2B booking portals for corporate clients and travel agents — contracted rates, credit billing, and GST invoicing without manual emails.",
    url: "https://staystack.in/platform/corporate-portals",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Corporate & Agent Portals | StayStack",
    description:
      "Self-serve B2B booking portals for corporate clients and travel agents — contracted rates, credit billing, and GST invoicing.",
  },
};

const featureGroups = [
  { icon: "Building", visual: "corporate-portal", title: "Corporate Portal", desc: "Self-serve booking for your corporate accounts.", features: ["Company profile (GST details, authorized bookers)", "Contracted rate plans (auto-applied on login)", "Credit billing & outstanding balance tracking", "Allotment visibility & usage tracking", "Branded invoicing & GST billing cycles", "Direct booking without front desk involvement", "Corporate reporting for finance teams"] },
  { icon: "Plane", visual: "agent-portal", title: "Travel Agent Portal", desc: "Commission-ready access for your agent network.", features: ["Agent login with dedicated access", "Commission-based or net rates auto-applied", "Real-time room availability & inventory", "Booking history & commission statements", "Automated confirmation & voucher generation"] },
];

const checklist = [
  "Corporate company profile setup",
  "Authorized booker management",
  "Contracted rate auto-applied on login",
  "Credit billing & city ledger",
  "Outstanding balance tracking",
  "Allotment visibility & usage",
  "GST-compliant invoicing",
  "Corporate finance reporting",
  "Travel agent dedicated login",
  "Commission or net rate auto-applied",
  "Real-time availability for agents",
  "Booking history & statements",
  "Commission statement generation",
  "Automated confirmation & voucher",
  "Multi-property contract visibility",
];

const related = [
  { icon: "Target", name: "CRM & Marketing", desc: "Corporate rate agreements and B2B pipeline.", href: "/platform/crm" },
  { icon: "Layers", name: "Multi-Brand Strategy", desc: "Corporate portals per brand.", href: "/platform/multi-brand" },
  { icon: "BarChart3", name: "Analytics & BI", href: "/platform/analytics", desc: "Corporate account performance tracking." },
];

const outcomes = [
  { metric: "30",        label: "Fewer booking emails per day",       attribution: "Corporate sales team" },
  { metric: "Auto",      label: "Contracted rate applied on login",   attribution: "All corporate accounts" },
  { metric: "Zero",      label: "Manual invoicing for city ledger",   attribution: "All corporate billing" },
  { metric: "Self-serve",label: "Corporate booking, 24/7",            attribution: "All corporate clients" },
];

const testimonial = {
  quote: "Our corporate accounts stopped emailing for rates. They just log in and book. We eliminated about 30 booking-related emails per day.",
  name: "Neha Joshi",
  role: "Corporate Sales Head",
  company: "Metro Serviced Apartments, Delhi",
};

const faqItems = [
  {
    question: "How do corporate clients access the portal?",
    answer:
      "Corporate clients receive a dedicated login URL branded for your hotel. Once logged in, they see only their contracted rates, their booking history, and billing for their account — not other corporate clients' rates or general public rates.",
  },
  {
    question: "Can corporate clients book multiple rooms and properties in one transaction?",
    answer:
      "Yes. Corporate clients can book multiple rooms and, for hotel groups, across multiple properties in a single booking session. All bookings appear under one corporate account for consolidated monthly invoicing.",
  },
  {
    question: "How is corporate credit billing managed?",
    answer:
      "Corporate accounts can have a credit limit set by the hotel. Bookings are charged against the credit account rather than requiring immediate payment. At the end of each billing period, a consolidated GST-compliant invoice is generated automatically and sent to the company's billing contact.",
  },
  {
    question: "How does the travel agent portal work?",
    answer:
      "Travel agents receive their own portal login with access to negotiated rates and commission-eligible bookings. Commission is calculated automatically per booking based on the agent's configured rate. Agents view their commission pipeline in real-time and download commission reports independently.",
  },
  {
    question: "Can we restrict which room types and rate plans corporate clients can book?",
    answer:
      "Yes. Each corporate account is configured with access to specific room types and rate plans. If a company's contract covers only standard rooms at ₹3,500/night, their portal shows only those options — they cannot accidentally book at a higher category or an unauthorized rate.",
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

export default function CorporatePortalsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FeatureHero
        label="B2B Distribution"
        breadcrumb="Corporate & Agent Portals"
        title="B2B sales on autopilot."
        subtitle="Self-serve corporate and travel agent portals that eliminate manual booking emails, offline contract management, and spreadsheet commission tracking."
        screenshotType="content"
      />
      <ProblemSolution
        sectionLabel="The B2B Shift"
        heading={<>Why sales teams <GradientText variant="gold">stop chasing emails.</GradientText></>}
        oldHeading="Email & WhatsApp"
        oldSub="manual, error-prone"
        newHeading="Self-serve portals"
        newSub="automatic, real-time"
        oldWay={["Corporate bookings via email chains and WhatsApp groups. Contracted rates applied manually.", "Travel agents call or email for availability. Commission tracked in spreadsheets.", "City ledger reconciliation done monthly. Errors are common. Disputes take weeks."]}
        newWay={["Corporate accounts log in, see their contracted rates automatically, and book directly — no front desk needed.", "Travel agents have a dedicated portal with live inventory, commission rates, and instant vouchers.", "City ledger is real-time. Invoices generate automatically. Outstanding dues tracked by account."]}
      />
      <FeatureGroups groups={featureGroups} />

      {/* Quote */}
      <section className="py-12 bg-bg-2 border-y border-border">
        <Container size="md">
          <Card className="p-6">
            <p className="text-text-2 text-[15px] leading-relaxed italic">
              "Most hotels handle corporate bookings via email chains, WhatsApp groups, and Excel sheets.
              StayStack&apos;s corporate portal eliminates all of that — companies book directly, rates apply
              automatically, invoices generate instantly."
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
                Common questions about Corporate & Agent Portals
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA
        title="Automate your B2B business."
        subtitle="See how corporate and agent portals eliminate manual processes and grow your B2B revenue without adding overhead."
      />
    </>
  );
}
