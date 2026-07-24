import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/sections/SectionHeader";
import SectionLabel from "@/components/ui/SectionLabel";
import FeatureCheck from "@/components/ui/FeatureCheck";
import GradientText from "@/components/ui/GradientText";
import { FeatureCTA } from "@/components/sections/FeaturePageLayout";
import { ArrowRight, Building, Building2, Users, Link2 } from "lucide-react";
import FAQAccordion from "@/components/sections/FAQAccordion";
import Link from "next/link";

export const metadata = {
  title: "Multi-Brand Strategy",
  description:
    "Run one property as multiple hotel brands simultaneously — each with its own pricing, booking portal, OTA listings, and visual identity. The industry's only multi-brand PMS architecture.",
  keywords: [
    "hotel multi-brand strategy",
    "multi-brand hotel PMS",
    "one property multiple brands hotel",
    "hotel brand management software",
    "serviced apartment multi-brand",
    "hotel brand segmentation software",
    "multi-brand hospitality platform India",
  ],
  alternates: { canonical: "/platform/multi-brand" },
  openGraph: {
    title: "Multi-Brand Strategy | StayStack",
    description:
      "Run one property as multiple hotel brands simultaneously — each with its own pricing, booking portal, OTA listings, and visual identity. Industry-first architecture.",
    url: "https://staystack.in/platform/multi-brand",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Multi-Brand Strategy | StayStack",
    description:
      "One property. Multiple brands. No duplication. The industry's only multi-brand PMS architecture.",
  },
};

const ICONS = { Building, Building2, Users, Link2 };

const brandFeatures = [
  "Different pricing (formula-based or independent)",
  "Different room names and descriptions",
  "Different amenities display",
  "Unique imagery and visual identity",
  "Unique offers, coupons, promotions",
  "Unique cancellation policies",
  "Separate booking portal and website",
  "Brand-specific OTA channel mapping",
  "Independent SEO and meta-tags",
  "Separate direct booking engine URL",
];

const steps = [
  { num: "01", title: "Create the property", desc: "Set up rooms, inventory, amenities, and policies once." },
  { num: "02", title: "Create brands", desc: "Define brand name, logo, color scheme, domain, and OTA mapping." },
  { num: "03", title: "Set brand-specific rules", desc: "Pricing formulas, minimum stays, cancellation policies, offers — per brand." },
  { num: "04", title: "Go live", desc: "Each brand has its own portal, OTA listings, and booking experience." },
];

const useCases = [
  {
    icon: "Building",
    title: "Serviced Apartment Companies",
    desc: "Run your building as a budget STR brand AND a premium corporate brand simultaneously. Same rooms. Different rates. Different experiences.",
  },
  {
    icon: "Building2",
    title: "Hotel Groups with Multiple Concepts",
    desc: "Launch a business brand, a leisure brand, and a long-stay brand from the same property — without duplicating a single room or rate.",
  },
  {
    icon: "Users",
    title: "Hospitality Management Companies",
    desc: "Manage multiple owner properties under your management company brand, while each property maintains its own identity and booking presence.",
  },
  {
    icon: "Link2",
    title: "Franchise Expansion",
    desc: "Roll out a new brand concept without adding new properties — test a brand position in an existing building before committing to a new location.",
  },
];

const faqItems = [
  {
    question: "How many brands can one property run simultaneously?",
    answer:
      "There is no hard limit. In practice, most properties run 2–3 brands (e.g., premium full-service, value-focused, and a long-stay corporate brand). The practicality of managing distinct guest experiences across brands is the natural limit — StayStack doesn't impose one technically.",
  },
  {
    question: "Do multiple brands share the same physical rooms?",
    answer:
      "Yes, and that is the key to the model. All brands draw from the same shared inventory pool. When a room is booked under any brand, it is removed from availability across all brands simultaneously — preventing double-booking while maximizing overall occupancy.",
  },
  {
    question: "What happens if one brand is fully booked but another has availability?",
    answer:
      "Inventory is managed in a shared pool with optional allocation rules. You can set a minimum allocation per brand (e.g., always keep 10 rooms available for the premium brand) while allowing the rest to be sold by any brand based on demand. The system enforces these rules automatically.",
  },
  {
    question: "Can each brand have its own OTA listings and review history?",
    answer:
      "Yes. Each brand gets its own OTA listings — entirely separate from the property's other brands. OTA reviews, ratings, and pricing history build independently per brand, so the budget brand's price positioning and review volume don't affect the premium brand's OTA performance.",
  },
  {
    question: "How is the guest experience differentiated if the rooms are the same?",
    answer:
      "Brand differentiation is built through: pricing and inclusions (one brand includes breakfast, another doesn't), the booking experience (separate websites with distinct visual identities), pre-arrival and in-stay communications (different tone, offers), and any physical differentiators you create (amenity kit, check-in process). The Multi-Brand model is a commercial and distribution strategy — StayStack handles the technology layer.",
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

export default function MultiBrandPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-bg via-bg-2 to-bg-3 bg-section-pattern py-20 md:py-32">
        <div className="absolute inset-0 bg-glow-blue pointer-events-none" />
        <div className="absolute inset-0 bg-glow-pink pointer-events-none" />
        <Container size="md">
          <div className="flex flex-col items-center text-center gap-6">
            <Badge variant="gold" size="md">Industry-First Capability</Badge>
            <h1 className="font-display text-display-lg font-bold text-text leading-tight tracking-tight">
              One property.{" "}
              <GradientText variant="gold">
                <em>Infinite brands.</em>
              </GradientText>
            </h1>
            <p className="text-text-3 text-[1.05rem] leading-relaxed max-w-2xl">
              The Multi-Brand Strategy Model is a fundamental architectural innovation in hospitality software.
              No other platform in the world offers this. Built for modern operators who think beyond a single brand.
            </p>
            <Button variant="primary" size="lg" href="/contact">
              Book a Demo to see it live <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Container>
      </section>

      {/* Problem */}
      <section className="py-16 md:py-24 border-b border-border">
        <Container size="md">
          <SectionLabel className="mb-4">The Problem with Traditional PMS</SectionLabel>
          <blockquote className="text-text-2 text-[17px] leading-relaxed border-l-4 border-gold pl-6 italic">
            "Traditional systems tie one property to one brand. If you want to run your serviced apartment
            as both a premium full-service residence AND a budget daily rental, you need two separate PMS accounts,
            two booking engines, two sets of rates, two websites, and twice the management overhead."
          </blockquote>
        </Container>
      </section>

      {/* The StayStack Model */}
      <section className="py-16 md:py-24 bg-bg-2">
        <Container size="lg">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <SectionLabel className="mb-4">The StayStack Multi-Brand Model</SectionLabel>
              <p className="text-text-2 text-[15px] leading-relaxed mb-6">
                Create your property once. Configure your rooms once. Then map it to as many brands as you need —
                each with its own rates, visuals, cancellation policies, booking portal, and OTA listings.
                Internally, everything flows into one clean operational record.
              </p>
              <ul className="flex flex-col gap-2.5">
                {brandFeatures.map((f) => (
                  <FeatureCheck key={f}>{f}</FeatureCheck>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              {steps.map((s) => (
                <div key={s.num} className="flex gap-4 p-5 rounded-2xl bg-card border border-border">
                  <span className="font-display text-3xl font-bold text-blue-4/70 shrink-0">{s.num}</span>
                  <div>
                    <p className="font-semibold text-text">{s.title}</p>
                    <p className="text-text-3 text-sm mt-1">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Use Cases */}
      <section className="py-16 md:py-24">
        <Container size="lg">
          <SectionHeader label="Use Cases" title={<>Who benefits <GradientText variant="gold">most?</GradientText></>} className="mb-10" />
          <div className="grid md:grid-cols-2 gap-5">
            {useCases.map((u) => {
              const IconComp = ICONS[u.icon] ?? Building2;
              return (
                <Card key={u.title} className="p-6 flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-4/20 flex items-center justify-center shrink-0">
                    <IconComp className="w-5 h-5 text-blue" />
                  </div>
                  <p className="font-semibold text-text text-[16px]">{u.title}</p>
                  <p className="text-text-3 text-sm leading-relaxed">{u.desc}</p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Example Setup */}
      <section className="py-16 md:py-24 bg-bg-2 border-y border-border">
        <Container size="md">
          <SectionLabel className="mb-6 text-center">Example Setup</SectionLabel>
          <Card className="p-8">
            <div className="text-center mb-6">
              <p className="font-semibold text-text">A 120-unit residence running 3 brand concepts</p>
              <p className="text-text-3 text-sm">Gurgaon, India</p>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { name: "CONCEPT A", desc: "Full-service residence", rates: "₹6,500–9,000/night", portal: "premium.yourbrand.com", color: "bg-gold-3 border-gold-2/40" },
                { name: "CONCEPT B", desc: "Serviced apartments", rates: "₹3,200–4,800/night", portal: "stay.yourbrand.com", color: "bg-blue-4/60 border-blue-3/40" },
                { name: "CONCEPT C", desc: "Co-living community", rates: "₹1,800–2,400/night", portal: "co.yourbrand.com", color: "bg-mint-bg border-mint/40" },
              ].map((b) => (
                <div key={b.name} className={`rounded-xl p-4 border ${b.color} text-center`}>
                  <p className="font-bold text-text text-sm">{b.name}</p>
                  <p className="text-[11px] text-text-3 mt-0.5">{b.desc}</p>
                  <p className="text-[11px] font-semibold text-navy mt-2">{b.rates}</p>
                  <p className="text-[10px] text-text-4 mt-0.5">{b.portal}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-sm font-semibold text-text-3 border-t border-border pt-4">
              All managed in one StayStack account. One dashboard. Zero duplication.
            </p>
          </Card>
        </Container>
      </section>

      {/* Technical Callout */}
      <section className="py-16 md:py-24">
        <Container size="md">
          <Card className="p-8 border-blue/20 bg-blue-4/10">
            <SectionLabel className="mb-3">Why This Required a New Architecture</SectionLabel>
            <p className="text-text-2 text-[15px] leading-relaxed">
              This feature isn&apos;t a UI trick. StayStack&apos;s inventory layer is brand-agnostic — rooms exist
              at the property level, not the brand level. Pricing rules are applied as mapping formulas
              at the brand layer. This means true zero duplication: one update to room details propagates
              to all brands instantly.
            </p>
          </Card>
        </Container>
      </section>

      <section className="py-16 md:py-24 border-t border-border">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col gap-3 mb-10">
              <SectionLabel>Frequently Asked Questions</SectionLabel>
              <h2 className="font-display font-bold text-display-md text-text tracking-tight">
                Common questions about Multi-Brand Strategy
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA
        title="See Multi-Brand live."
        subtitle="Book a demo and we'll show you how one property becomes three revenue streams — from a single StayStack login."
      />
    </>
  );
}
