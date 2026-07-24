import { SolutionsHero, Challenges, SolutionFeatures, DayInLife, RelevantFeatureCards, RelatedSegments, SolutionsCTA } from "@/components/sections/SolutionsPageLayout";
import FAQAccordion from "@/components/sections/FAQAccordion";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";

export const metadata = {
  title: "Solutions for Franchise Chains",
  description:
    "Hotel software for franchise chains — enforce brand standards, centralize rate management, monitor rate parity violations, and scale to new locations without new subscriptions.",
  keywords: [
    "franchise hotel management software",
    "hotel franchise software India",
    "hotel brand standards software",
    "hotel rate parity management",
    "multi-location hotel software",
    "franchise hotel PMS India",
    "hotel chain centralized software",
  ],
  alternates: { canonical: "/solutions/franchise" },
  openGraph: {
    title: "Hotel Software for Franchise Chains | StayStack",
    description:
      "Enforce brand standards, centralize rate management, monitor rate parity violations, and scale franchise locations without new subscriptions.",
    url: "https://staystack.in/solutions/franchise",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Software for Franchise Chains | StayStack",
    description:
      "Brand standards enforcement, centralized rate management, and rate parity monitoring for franchise hotel chains.",
  },
};

const faqItems = [
  {
    question: "How does rate parity monitoring work across franchise locations?",
    answer:
      "StayStack tracks OTA rates published by each franchise location and compares them against the brand's approved rate bands. When a location's rate falls outside the approved range, an alert is triggered immediately. Franchise directors can view parity status across all locations in real-time and take corrective action directly from the central dashboard.",
  },
  {
    question: "Can franchisees customize anything, or is everything centrally controlled?",
    answer:
      "You define what's centrally controlled and what franchisees can modify. Typically: brand-wide rate floors and ceilings are set centrally while franchisees can adjust within that range. Website templates are brand-standard but local content (photos, local offers) can be managed by the franchisee. Role-based access enforces these boundaries automatically.",
  },
  {
    question: "How does onboarding a new franchise location work?",
    answer:
      "New franchise locations are added as a property in the group account. The brand template — website theme, booking engine design, email templates — applies automatically. OTA connections are configured per location. Most new franchise locations go live within 3–5 business days without requiring a separate implementation project.",
  },
  {
    question: "Can different franchise locations have different pricing?",
    answer:
      "Yes, with guardrails. Each franchise location sets its own rates based on local demand — a property in Bangalore may price very differently from one in Jaipur. The central system allows location-level flexibility while monitoring for brand compliance and rate parity violations.",
  },
  {
    question: "Is there a cross-franchise performance dashboard?",
    answer:
      "Yes. The group-level analytics dashboard shows RevPAR, ADR, occupancy, and booking source breakdown for each franchise location. You can benchmark locations against each other, against the group average, and against historical performance — all in one screen. Monthly performance reports can be automated for franchisee distribution.",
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

export default function FranchisePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SolutionsHero segment="Franchise Chains" title={<>One brand. <GradientText variant="blue">Consistent everywhere.</GradientText></>} subtitle="StayStack gives franchise chains the tools to enforce brand standards, centralize distribution, and scale to new locations — without losing control of quality or identity." pills={["Brand consistency", "Central control", "Scalable licensing"]} />
      <Challenges items={["Each franchise location operates on different software — no consolidated view, no standard process", "Rate parity violations across franchise locations are impossible to monitor without a central system", "Brand standards for booking portals, emails, and guest experience vary by location", "Adding new franchise locations means new software contracts, new training, new integrations"]} />
      <SolutionFeatures features={["Multi-brand + multi-property architecture — franchise brand applied consistently across all locations", "Central rate management — set brand-wide rates, push to all franchise locations at once", "Rate parity monitoring across all locations — violations flagged instantly", "White-labeled booking engine with brand template enforced across all locations", "Central analytics — compare RevPAR, ADR, occupancy, and compliance across all franchisees", "Role-based access — franchisees manage their location, franchisor sees everything"]} />
      <DayInLife role="Franchise Operations Director" steps={[
        { time: "8am", action: "Cross-franchise dashboard shows RevPAR variance across 23 locations — 3 flagged for underperformance." },
        { time: "9am", action: "Seasonal campaign rates pushed to all 23 franchise locations simultaneously — 2 minutes of work." },
        { time: "11am", action: "Rate parity alert received — one franchisee's OTA rate is below brand standard. Auto-corrected." },
        { time: "2pm", action: "New franchise location onboarded — website, booking engine, and OTA connections live by end of day." },
        { time: "5pm", action: "Monthly franchise performance report auto-generated — revenue, compliance, guest scores by location." },
      ]} />
      <RelevantFeatureCards features={[
        { icon: "📡", name: "Channel Manager", desc: "Brand-wide rate distribution and parity monitoring.", href: "/platform/channel-manager" },
        { icon: "📊", name: "Analytics & BI", desc: "Cross-franchise performance benchmarking.", href: "/platform/analytics" },
        { icon: "🌐", name: "CMS & Digital Presence", desc: "Brand-consistent websites across all locations.", href: "/platform/cms" },
        { icon: "🔒", name: "Security & Compliance", desc: "Role-based access: franchisee vs. franchisor views.", href: "/platform/security" },
        { icon: "💡", name: "Revenue Management", desc: "Central rate strategy with location-level override.", href: "/platform/revenue-management" },
        { icon: "🔗", name: "Multi-Brand Strategy", desc: "Sub-brands within the franchise portfolio.", href: "/platform/multi-brand" },
      ]} />
      <section className="py-16 md:py-24 border-t border-white/6">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col gap-3 mb-10">
              <SectionLabel>Frequently Asked Questions</SectionLabel>
              <h2 className="font-display font-bold text-display-md text-text tracking-tight">
                Questions about StayStack for franchise chains
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <RelatedSegments segments={[
        { icon: "🏨", name: "Hotel Groups", href: "/solutions/hotel-groups" },
        { icon: "🤝", name: "HMC", href: "/solutions/hmc" },
      ]} />

      <SolutionsCTA title="Scale your franchise. Maintain your brand." subtitle="Book a demo to see how StayStack enforces brand standards while giving each franchisee the tools to run their location." />
    </>
  );
}
