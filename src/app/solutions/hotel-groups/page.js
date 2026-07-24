import { SolutionsHero, Challenges, SolutionFeatures, DayInLife, RelevantFeatureCards, RelatedSegments, SolutionsCTA } from "@/components/sections/SolutionsPageLayout";
import FAQAccordion from "@/components/sections/FAQAccordion";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";

export const metadata = {
  title: "Solutions for Hotel Groups",
  description:
    "Scale your hotel portfolio without multiplying complexity — unlimited properties, consolidated RevPAR analytics, multi-brand strategy, and centralized distribution in one platform.",
  keywords: [
    "hotel group management software India",
    "multi-property hotel software",
    "hotel portfolio management software",
    "hotel group PMS India",
    "hotel chain management software",
    "hotel group analytics software",
    "multi-property hotel platform India",
  ],
  alternates: { canonical: "/solutions/hotel-groups" },
  openGraph: {
    title: "Hotel Software for Hotel Groups | StayStack",
    description:
      "Scale your hotel portfolio without multiplying complexity — unlimited properties, consolidated analytics, multi-brand strategy, and centralized distribution.",
    url: "https://staystack.in/solutions/hotel-groups",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Software for Hotel Groups | StayStack",
    description:
      "Unlimited properties, consolidated RevPAR analytics, multi-brand strategy, and centralized distribution — scale without added complexity.",
  },
};

const faqItems = [
  {
    question: "Is there a limit on how many properties I can manage?",
    answer:
      "No. StayStack supports unlimited properties under one account. Whether you manage 5 or 50 properties, the pricing model doesn't penalize scale — adding a new property doesn't mean adding a new subscription or per-property fee.",
  },
  {
    question: "Can different properties have different rate strategies?",
    answer:
      "Yes. Each property has its own room types, rate plans, and pricing rules. You can push group-wide rate changes across all properties simultaneously when needed, or override at the property level for specific dates or segments.",
  },
  {
    question: "How does staff access work across a hotel group?",
    answer:
      "Role-based access control means front desk staff see only their own property's reservations and operations. Revenue managers and operations directors can access all properties. Owners or investors can be given read-only dashboard access without being able to modify operations at any property.",
  },
  {
    question: "Can we connect corporate accounts across multiple properties?",
    answer:
      "Yes. Corporate accounts in StayStack apply across the entire group — a company with a contracted rate at ₹4,200/night gets that rate automatically at any property in the portfolio when they book through the corporate portal, regardless of which city or property they're booking.",
  },
  {
    question: "Does each property need its own website and booking engine?",
    answer:
      "Each property can have its own website and booking engine managed from one central backend. If you use multi-brand strategy — different brand identities per property or per building — each brand gets its own website, booking presence, and OTA listings. You manage them all from a single login.",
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

export default function HotelGroupsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SolutionsHero segment="Hotel Groups" title={<>Scale your portfolio. <GradientText variant="blue">Not your complexity.</GradientText></>} subtitle="StayStack is the only platform built for hotel groups that grows with you — unlimited properties, consolidated analytics, and multi-brand strategy at no extra cost." pills={["Unlimited scale", "Consolidated BI", "Multi-brand strategy"]} />
      <Challenges items={["Managing 5+ properties across separate PMS accounts creates reporting chaos", "Every new property multiplies your software licensing cost", "Corporate accounts are managed manually across disconnected systems", "Comparing RevPAR across properties requires building Excel models"]} />
      <SolutionFeatures features={["Multi-property CRS (one dashboard for all properties)", "Unlimited pricing (add 50 more properties, cost stays the same)", "Corporate portal (one corporate contract visible across all properties)", "Cross-property analytics (compare RevPAR, ADR, occupancy side by side)", "Central rate management (push rates across all properties at once)", "Group-wide channel distribution", "Staff access by property (front desk staff see only their property)"]} />
      <DayInLife role="Group Operations Director" steps={[
        { time: "8am", action: "Check consolidated revenue dashboard — all 12 properties, one screen." },
        { time: "9am", action: "Push revised rates for peak weekend across 8 properties in one click." },
        { time: "10am", action: "Review housekeeping completion % across portfolio." },
        { time: "2pm", action: "Corporate account manager logs into portal — books 40 rooms across 3 properties." },
        { time: "5pm", action: "Receive automated weekly owner report showing RevPAR vs. last week." },
      ]} />
      <RelevantFeatureCards features={[
        { icon: "🏨", name: "PMS & Front Office", desc: "Multi-property reservation management from one login.", href: "/platform/pms" },
        { icon: "📡", name: "Channel Manager", desc: "Central rate distribution across all properties.", href: "/platform/channel-manager" },
        { icon: "📊", name: "Analytics & BI", desc: "Cross-property benchmarking and owner reports.", href: "/platform/analytics" },
        { icon: "🤝", name: "Corporate Portals", desc: "Group-wide corporate accounts, one contract.", href: "/platform/corporate-portals" },
        { icon: "🔗", name: "Multi-Brand Strategy", desc: "Run multiple brand concepts per property.", href: "/platform/multi-brand" },
        { icon: "💡", name: "Revenue Management", desc: "Group-level pricing and revenue intelligence.", href: "/platform/revenue-management" },
      ]} />
      <section className="py-16 md:py-24 border-t border-white/6">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col gap-3 mb-10">
              <SectionLabel>Frequently Asked Questions</SectionLabel>
              <h2 className="font-display font-bold text-display-md text-text tracking-tight">
                Questions about StayStack for hotel groups
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <RelatedSegments segments={[
        { icon: "🤝", name: "HMC", href: "/solutions/hmc" },
        { icon: "🔗", name: "Franchise Chains", href: "/solutions/franchise" },
        { icon: "🏢", name: "Serviced Apartments", href: "/solutions/serviced-apartments" },
      ]} />

      <SolutionsCTA title="Ready to run your portfolio from one screen?" subtitle="StayStack gives hotel groups unlimited scale, consolidated analytics, and zero per-property fees." />
    </>
  );
}
