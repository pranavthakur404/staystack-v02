import {
  FeatureHero, ProblemSolution, FeatureGroups, FullChecklist,
  IntegrationContext, RelatedFeatures, FeatureCTA,
  OutcomeMetrics, FeatureTestimonial, MidPageCTA,
} from "@/components/sections/FeaturePageLayout";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import FAQAccordion from "@/components/sections/FAQAccordion";

export const metadata = {
  title: "Security & Compliance",
  description:
    "Enterprise-grade hotel software security — end-to-end encryption, role-based access control, two-factor authentication, SSO, audit trails, and PCI-compliant payments.",
  keywords: [
    "hotel software security",
    "hotel data encryption",
    "hotel PMS security",
    "hotel RBAC software",
    "hotel 2FA software",
    "hotel data compliance India",
    "PCI compliant hotel software",
    "hotel audit trail software",
  ],
  alternates: { canonical: "/platform/security" },
  openGraph: {
    title: "Security & Compliance | StayStack",
    description:
      "End-to-end encryption, RBAC, 2FA, SSO, audit trails, and PCI-compliant payments — enterprise-grade security built into every layer of StayStack.",
    url: "https://staystack.in/platform/security",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Security & Compliance | StayStack",
    description:
      "End-to-end encryption, RBAC, 2FA, audit trails, and PCI-compliant payments — enterprise-grade hotel software security.",
  },
};

const featureGroups = [
  { icon: "Shield", visual: "encryption", title: "Encryption", desc: "Zero plaintext. No exceptions.", features: ["End-to-end encrypted data at rest and in transit", "TLS 1.3 for all communications", "Zero plaintext storage of sensitive guest data", "PCI-compliant payment handling"] },
  { icon: "Users", visual: "rbac", title: "Access Control", desc: "The right people see only what they should.", features: ["Role-based access control (RBAC)", "Department-wise permission sets", "Property-wise access restrictions", "Custom role creation", "Multi-user access with individual credentials", "SSO (SAML 2.0 support for enterprise)", "2FA (Two-Factor Authentication)", "IP and device restrictions"] },
  { icon: "ClipboardList", visual: "audit-log", title: "Audit & Compliance", desc: "A complete record of every action, forever.", features: ["Complete audit trails for all user actions", "Booking change logs (who changed what, when)", "Pricing update history", "Financial transaction logs", "Access logs (login/logout, failed attempts)", "GST and e-invoicing compliance (India)", "GDPR-aware data handling"] },
  { icon: "Cloud", visual: "infra", title: "Infrastructure", desc: "Built to stay up, built to recover.", features: ["Automated daily backups", "Disaster recovery plan", "99.9% uptime SLA", "Scalable cloud infrastructure"] },
];

const checklist = [
  "End-to-end encryption (at rest + in transit)",
  "TLS 1.3 for all communications",
  "Zero plaintext storage of guest data",
  "PCI-compliant payment handling",
  "Role-based access control (RBAC)",
  "Department-wise permissions",
  "Property-wise access restrictions",
  "Custom role creation",
  "Two-Factor Authentication (2FA)",
  "SSO (SAML 2.0 for enterprise)",
  "IP and device restrictions",
  "Complete audit trail",
  "Booking change logs",
  "Pricing update history",
  "Financial transaction logs",
  "Login/logout access logs",
  "GST & e-invoicing compliance",
  "GDPR-aware data handling",
  "Guest right to deletion",
  "Secure ID storage (KYC encrypted)",
  "Automated daily backups",
  "Disaster recovery",
  "99.9% uptime SLA",
];

const integrations = [
  { icon: "Building2", name: "PMS", href: "/platform/pms" },
  { icon: "BarChart3", name: "Analytics & BI", href: "/platform/analytics" },
];

const related = [
  { icon: "BarChart3", name: "Analytics & BI", desc: "Dashboards with role-based data access.", href: "/platform/analytics" },
  { icon: "Building2", name: "PMS", href: "/platform/pms", desc: "Every PMS action logged in the audit trail." },
  { icon: "Briefcase", name: "Corporate Portals", desc: "Secure corporate account access controls.", href: "/platform/corporate-portals" },
];

const outcomes = [
  { metric: "E2E",   label: "Encryption for all guest data",  attribution: "Industry-first in hospitality" },
  { metric: "99.9%", label: "Uptime SLA",                    attribution: "Enterprise-grade infrastructure" },
  { metric: "Full",  label: "Audit trail for every action",   attribution: "All StayStack accounts" },
  { metric: "RBAC",  label: "Role-based access control",      attribution: "Every user, every property" },
];

const testimonial = {
  quote: "We passed our enterprise client's security audit on the first attempt. StayStack's RBAC and audit trails were exactly what they required.",
  name: "Rajiv Verma",
  role: "Head of IT & Compliance",
  company: "Cityview Hotels, Hyderabad",
};

const faqItems = [
  {
    question: "What guest data does StayStack store?",
    answer:
      "Guest data stored includes: name, mobile, email, ID document type and number (encrypted), nationality, stay history, and payment method (tokenized — not the card number). StayStack does not store CVV or full card numbers. All payment processing uses PCI-compliant gateways.",
  },
  {
    question: "How is role-based access configured?",
    answer:
      "Administrators define roles (front desk, revenue manager, F&B staff, owner, etc.) and assign specific permissions per role — which modules they can access, whether they can view rate information, modify reservations, or view financial reports. Users can only see and do what their role explicitly permits.",
  },
  {
    question: "What does two-factor authentication (2FA) cover?",
    answer:
      "2FA is available for all StayStack accounts and can be enforced for specific roles — for example, required for all admin and manager-level accounts. Supported authentication methods include OTP via SMS and authenticator apps (Google Authenticator, Authy).",
  },
  {
    question: "Where is data stored and how is it backed up?",
    answer:
      "StayStack operates on cloud infrastructure with data centres in India for data residency compliance. Data is encrypted at rest and in transit using AES-256 and TLS 1.2+. Automated backups run daily with a 30-day retention period.",
  },
  {
    question: "What audit logs are available?",
    answer:
      "Every action in StayStack generates an immutable audit log entry — reservation modifications, rate overrides, folio adjustments, user access, and login events. Logs cannot be deleted or modified, are searchable by user, date, or action type, and are retained for 12 months.",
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

export default function SecurityPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FeatureHero
        label="Security & Compliance"
        breadcrumb="Security & Compliance"
        title="Enterprise-grade security. Out of the box."
        subtitle="Industry-first end-to-end encryption, role-based access, and comprehensive audit trails — built for hospitality operators who take data seriously."
        screenshotType="content"
      />
      <ProblemSolution
        oldWay={["Guest data stored in plaintext. ID scans saved in email attachments. No encryption anywhere.", "Staff members have access to everything — no role-based restrictions, no audit trail.", "No 2FA, no SSO, no IP restrictions. A single compromised password exposes the entire system."]}
        newWay={["All guest data encrypted end-to-end — at rest and in transit. Zero plaintext storage, PCI-compliant.", "Every user has a role-specific access level. Audit trails log every action, every change, every login.", "2FA, SSO, IP restrictions, and device-level controls — enterprise-grade security for every property size."]}
      />
      <FeatureGroups groups={featureGroups} />
      <MidPageCTA heading="Want to see the security controls live?" sub="Book a 20-minute demo — we'll walk through RBAC, audit trails, and encryption in your account." />
      <FullChecklist items={checklist} />
      <OutcomeMetrics metrics={outcomes} />
      <FeatureTestimonial {...testimonial} />
      <IntegrationContext modules={integrations} />
      <RelatedFeatures features={related} />

      <section className="py-16 md:py-24 border-t border-white/6">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col gap-3 mb-10">
              <SectionLabel>Frequently Asked Questions</SectionLabel>
              <h2 className="font-display font-bold text-display-md text-text tracking-tight">
                Common questions about Security & Compliance
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA
        title="Your guest data deserves better."
        subtitle="See how StayStack's security architecture protects every piece of guest data — from ID upload to payment processing."
      />
    </>
  );
}
