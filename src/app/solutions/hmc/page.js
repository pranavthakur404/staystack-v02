import { SolutionsHero, Challenges, SolutionFeatures, DayInLife, RelevantFeatureCards, RelatedSegments, SolutionsCTA } from "@/components/sections/SolutionsPageLayout";
import FAQAccordion from "@/components/sections/FAQAccordion";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";

export const metadata = {
  title: "Solutions for Hospitality Management Companies",
  description:
    "Hotel management company software — 100% white-labeled, owner portal with P&L visibility, unlimited managed properties, and consolidated HMC dashboard in one subscription.",
  keywords: [
    "hospitality management company software India",
    "HMC hotel software",
    "hotel management company PMS",
    "white-label hotel software India",
    "hotel owner portal software",
    "hotel management company platform",
    "managed hotel software India",
  ],
  alternates: { canonical: "/solutions/hmc" },
  openGraph: {
    title: "Software for Hospitality Management Companies | StayStack",
    description:
      "100% white-labeled, owner portal with P&L visibility, unlimited managed properties, and consolidated HMC dashboard — scale your managed portfolio without adding overhead.",
    url: "https://staystack.in/solutions/hmc",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Software for Hospitality Management Companies | StayStack",
    description:
      "100% white-labeled, owner portal, unlimited managed properties, and consolidated HMC dashboard.",
  },
};

const faqItems = [
  {
    question: "What does white-labeling include?",
    answer:
      "Every guest-facing element can carry the HMC's brand or the managed property's brand. This includes: the booking engine, guest-facing emails and WhatsApp communications, check-in confirmation documents, folios, and the website. The PMS backend carries the HMC brand. You control the branding assignment per property.",
  },
  {
    question: "What can property owners see in the owner portal?",
    answer:
      "Property owners access a read-only dashboard showing: revenue by period, occupancy rate, ADR, RevPAR, F&B revenue, cost summaries, and NOI. The portal gives owners performance transparency without exposing operational details like staff management, rate strategy, or booking source breakdown.",
  },
  {
    question: "Do managed properties each need their own StayStack subscription?",
    answer:
      "No. Managed properties are added as properties under the HMC's single subscription. There is no per-property subscription fee — whether you manage 5 or 50 properties, you pay one subscription. Adding new managed properties to the platform is a configuration task, not a new purchase.",
  },
  {
    question: "How does StayStack handle situations where a property owner wants specific third-party tools?",
    answer:
      "StayStack supports API-based integrations with most major PMS and accounting tools. If an owner requires specific third-party software, the HMC account can connect those tools while still pulling data into the consolidated HMC dashboard. Integration feasibility is assessed during onboarding.",
  },
  {
    question: "Can HMC staff manage multiple properties without switching accounts?",
    answer:
      "Yes. HMC operations staff log in once and switch between any managed property from central navigation. Role-based access controls what each staff member can see — a property-level front desk agent sees only their property; an HMC operations head can access all managed properties and the consolidated dashboard.",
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

export default function HMCPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SolutionsHero segment="Hospitality Management Companies" title={<>Manage more properties. <GradientText variant="blue">Under your brand.</GradientText></>} subtitle="StayStack is purpose-built for hospitality management companies — white-labeled, owner-ready, and designed to scale your managed portfolio without adding overhead." pills={["100% white-labeled", "Owner portal", "Unlimited properties"]} />
      <Challenges items={["I manage 20 properties for different owners — each one needs its own branded presence", "Property owners demand performance visibility without getting into operational details", "My management brand must be consistent across every property I manage", "Scaling to 30 more managed properties would mean 30 more PMS subscriptions"]} />
      <SolutionFeatures features={["Complete white-labeling: Every portal, booking engine, document, and communication carries the HMC's brand", "Owner portal: Owners log in to see revenue, occupancy, costs, and NOI — without seeing operational details", "Unlimited properties: No per-property fees — 5 or 500 managed properties, one subscription", "Multi-brand hosting: Each managed property has its own website and booking presence", "Consolidated HMC dashboard: See all managed properties' performance in one screen"]} />
      <DayInLife role="HMC Operations Head" steps={[
        { time: "8am", action: "Check consolidated dashboard across all 28 managed properties — revenue, occupancy, maintenance alerts." },
        { time: "9am", action: "Property owner of Vertex Residences logs into owner portal — sees their RevPAR, costs, NOI for the month." },
        { time: "11am", action: "New managed property onboarded — website and booking portal live under HMC brand within hours." },
        { time: "2pm", action: "Push a promotional rate across 12 properties in one action via central distribution." },
        { time: "5pm", action: "Automated monthly performance report delivered to all property owners." },
      ]} />
      <RelevantFeatureCards features={[
        { icon: "🌐", name: "CMS & Digital Presence", desc: "White-labeled website and booking portal per property.", href: "/platform/cms" },
        { icon: "📊", name: "Analytics & BI", desc: "Owner portal and cross-property BI dashboards.", href: "/platform/analytics" },
        { icon: "🔗", name: "Multi-Brand Strategy", desc: "Each managed property as its own brand.", href: "/platform/multi-brand" },
        { icon: "📡", name: "Channel Manager", desc: "Central OTA distribution across all managed properties.", href: "/platform/channel-manager" },
        { icon: "🏆", name: "Loyalty & Upselling", desc: "Loyalty program under the HMC brand.", href: "/platform/loyalty" },
        { icon: "🔒", name: "Security & Compliance", desc: "Role-based access — staff see only their property.", href: "/platform/security" },
      ]} />
      <section className="py-16 md:py-24 border-t border-white/6">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col gap-3 mb-10">
              <SectionLabel>Frequently Asked Questions</SectionLabel>
              <h2 className="font-display font-bold text-display-md text-text tracking-tight">
                Questions about StayStack for HMCs
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <RelatedSegments segments={[
        { icon: "🏨", name: "Hotel Groups", href: "/solutions/hotel-groups" },
        { icon: "🔗", name: "Franchise Chains", href: "/solutions/franchise" },
      ]} />

      <SolutionsCTA title="Built for the way HMCs actually operate." subtitle="One platform. Your brand everywhere. Unlimited managed properties. Talk to us about how StayStack fits your HMC." />
    </>
  );
}
