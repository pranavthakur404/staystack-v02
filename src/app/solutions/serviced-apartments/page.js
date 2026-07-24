import { SolutionsHero, Challenges, SolutionFeatures, DayInLife, RelevantFeatureCards, RelatedSegments, SolutionsCTA } from "@/components/sections/SolutionsPageLayout";
import FAQAccordion from "@/components/sections/FAQAccordion";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";

export const metadata = {
  title: "Solutions for Serviced Apartments",
  description:
    "Serviced apartment management software — run short-stay and long-stay corporate brands from one inventory, with monthly pricing, corporate portals, and GST invoicing.",
  keywords: [
    "serviced apartment software India",
    "serviced apartment PMS India",
    "short-stay long-stay apartment software",
    "apartment hotel software India",
    "corporate apartment booking software",
    "serviced apartment channel manager",
    "apartment hotel management India",
  ],
  alternates: { canonical: "/solutions/serviced-apartments" },
  openGraph: {
    title: "Serviced Apartment Software | StayStack",
    description:
      "Run short-stay and long-stay corporate brands from one inventory — monthly pricing, corporate portals, and GST invoicing built for serviced apartment operators.",
    url: "https://staystack.in/solutions/serviced-apartments",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Serviced Apartment Software | StayStack",
    description:
      "Short-stay and long-stay brands from one inventory — monthly pricing, corporate portals, and GST invoicing.",
  },
};

const faqItems = [
  {
    question: "How do I run a short-stay brand and a long-stay brand from the same building?",
    answer:
      "StayStack's Multi-Brand Strategy Model lets you create multiple brand identities on the same physical inventory. Each brand gets its own website, booking engine, OTA listings, and rate plans. The shared inventory pool ensures you can't double-book — if a unit is occupied under the short-stay brand, it's removed from the long-stay brand's availability automatically.",
  },
  {
    question: "Can I support monthly pricing for long-stay corporate clients?",
    answer:
      "Yes. Long-stay rate plans support minimum stay requirements, monthly and weekly pricing structures, and special contracted rates for specific corporate accounts. The corporate portal allows approved companies to book at their negotiated monthly rate directly, with monthly invoicing handled automatically.",
  },
  {
    question: "How does GST invoicing work for corporate clients?",
    answer:
      "The corporate portal automatically generates GST-compliant invoices for each booking or billing period. Corporate clients can receive consolidated monthly invoices covering multiple units or stays. Invoices include all required GST fields (GSTIN, SAC code, tax breakdowns) and can be exported or sent by email automatically.",
  },
  {
    question: "Can different apartment brands have separate OTA listings?",
    answer:
      "Yes. Each brand under the Multi-Brand Strategy Model gets its own OTA listings, entirely separate from other brands operating in the same building. This means each brand builds its own OTA review history, ratings, and positioning — preventing the budget brand from dragging down the premium brand's OTA performance.",
  },
  {
    question: "Is there a minimum property size to use StayStack for serviced apartments?",
    answer:
      "No minimum. StayStack works for operators with a single building of 15–20 units as well as portfolios of several hundred units across multiple cities. The pricing model is flat-rate regardless of unit count, so there's no per-unit fee that makes the economics worse for smaller operators.",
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

export default function ServicedApartmentsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SolutionsHero segment="Serviced Apartments" title={<>One building. <GradientText variant="gold">Multiple revenue streams.</GradientText></>} subtitle="StayStack's Multi-Brand Strategy Model was built for serviced apartment operators — run short-stay, long-stay, and corporate brands from a single inventory without duplication." pills={["Multi-brand model", "Long-stay pricing", "Corporate portals"]} />
      <Challenges items={["Running the same apartment as both a short-stay rental and a corporate long-stay requires two separate systems", "OTA pricing for nightly bookings and direct pricing for monthly corporate stays can't coexist in one system", "Corporate clients demand self-serve portals with monthly invoicing — impossible on most PMS platforms", "Scaling a portfolio of buildings while keeping brand identity consistent is extremely difficult"]} />
      <SolutionFeatures features={["Multi-Brand Strategy: Run your building as a premium brand AND a budget brand simultaneously", "Long-stay rate plans with configurable minimum stay, weekly/monthly pricing", "Corporate portal with contracted rates, credit billing, and GST invoicing", "CMS: Separate website and booking engine per brand, managed from one backend", "Channel Manager with brand-specific OTA listings per building"]} />
      <DayInLife role="Serviced Apartment Operator" steps={[
        { time: "8am", action: "Dashboard shows occupancy across 3 buildings — 45 premium units (Olive brand) and 62 budget STR units (Bluo brand)." },
        { time: "10am", action: "Revenue manager adjusts long-stay rates for Zen brand (co-living) — change applies to all relevant channels instantly." },
        { time: "12pm", action: "Corporate client Tata Consultancy books 10 units for 3 months via corporate portal — invoiced to company credit account." },
        { time: "3pm", action: "New corporate client onboarded — contracted rate of ₹3,800/night applied automatically when they log in." },
      ]} />
      <RelevantFeatureCards features={[
        { icon: "🔗", name: "Multi-Brand Strategy", desc: "One building, multiple brand identities and price points.", href: "/platform/multi-brand" },
        { icon: "🤝", name: "Corporate Portals", desc: "Monthly invoicing, contracted rates, and credit billing.", href: "/platform/corporate-portals" },
        { icon: "📡", name: "Channel Manager", desc: "Brand-specific OTA listings for each apartment brand.", href: "/platform/channel-manager" },
        { icon: "🌐", name: "CMS & Digital Presence", desc: "Separate website per brand, one backend.", href: "/platform/cms" },
        { icon: "🏆", name: "Loyalty & Upselling", desc: "Long-stay loyalty and return stay incentives.", href: "/platform/loyalty" },
        { icon: "💡", name: "Revenue Management", desc: "Nightly, weekly, and monthly pricing in one system.", href: "/platform/revenue-management" },
      ]} />
      <section className="py-16 md:py-24 border-t border-white/6">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col gap-3 mb-10">
              <SectionLabel>Frequently Asked Questions</SectionLabel>
              <h2 className="font-display font-bold text-display-md text-text tracking-tight">
                Questions about StayStack for serviced apartments
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <RelatedSegments segments={[
        { icon: "🏩", name: "Independent Hotels", href: "/solutions/independent-hotels" },
        { icon: "🏨", name: "Hotel Groups", href: "/solutions/hotel-groups" },
        { icon: "🤝", name: "HMC", href: "/solutions/hmc" },
      ]} />

      <SolutionsCTA title="Turn one building into multiple revenue streams." subtitle="Book a demo and see how the Multi-Brand Strategy Model works for serviced apartment operators." />
    </>
  );
}
