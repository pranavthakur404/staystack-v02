import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import GradientText from "@/components/ui/GradientText";
import SectionHeader from "@/components/sections/SectionHeader";
import ComparisonTable from "@/components/sections/ComparisonTable";
import FAQAccordion from "@/components/sections/FAQAccordion";
import FeatureCheck from "@/components/ui/FeatureCheck";
import { FadeUp, HeroReveal } from "@/components/ui/Animate";
import { faqItems } from "@/data/pricing";
import { comparisonRows } from "@/data/features";
import { Check, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Pricing",
  description:
    "Transparent, growth-friendly pricing for StayStack. One flat subscription — no per-property fees, no per-room charges, no per-user limits. Unlimited scale.",
  keywords: [
    "hotel software pricing",
    "StayStack pricing",
    "PMS pricing India",
    "hotel management software cost",
    "hospitality platform subscription",
    "all-inclusive hotel software",
    "hotel software no per-property fee",
  ],
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing | StayStack",
    description:
      "One flat subscription — no per-property fees, no per-room charges, no per-user limits. Unlimited properties, rooms, and staff at no extra cost.",
    url: "https://staystack.in/pricing",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing | StayStack",
    description:
      "One flat subscription — no per-property fees, no per-room charges, no per-user limits. Unlimited properties, rooms, and staff at no extra cost.",
  },
};

const inclusions = [
  "Unlimited properties, rooms & users",
  "All platform modules included",
  "100+ OTA connections",
  "White-label everything",
  "No setup fees",
  "Free onboarding & data migration",
  "GST-compliant invoicing",
  "99.9% uptime SLA",
];

const CORE_FEATURES = [
  "PMS & Front Office",
  "Booking Engine & Booking Portal",
  "Channel Manager (100+ OTAs)",
  "CMS Website Builder",
  "Guest Experience Suite",
  "WhatsApp & Email Automation",
  "Revenue Management (RMS)",
  "F&B POS (multiple outlets)",
  "Sales CRM & Marketing Tools",
  "Loyalty & Upselling Engine",
  "Corporate & Travel Agent Portals",
  "Analytics & BI Dashboards",
];

const ENTERPRISE_FEATURES = [
  "Multi-Brand Strategy Engine",
  "Owner Portal (multi-property)",
  "Unlimited Properties & Brands",
  "Complete White-Labeling",
  "Custom Integrations & API Access",
  "Zero-Knowledge End-to-End Encryption",
  "Dedicated Account Manager",
  "SLA-Backed Enterprise Support",
  "Early Access to AI & Advanced Features",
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

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-linear-to-br from-bg via-bg to-bg-2 bg-section-pattern py-20 md:py-28">
        <div className="absolute inset-0 bg-glow-blue pointer-events-none" />
        <Container size="md">
          <div className="flex flex-col items-center text-center gap-6">
            <HeroReveal><Badge variant="blue" dot>Pricing</Badge></HeroReveal>
            <HeroReveal>
              <h1 className="font-display text-display-lg font-bold text-text leading-tight tracking-tight">
                Simple pricing.{" "}
                <GradientText variant="gold">No growth penalties.</GradientText>
              </h1>
            </HeroReveal>
            <HeroReveal>
              <p className="text-text-3 text-lg leading-relaxed max-w-xl">
                StayStack is priced per subscription — not per property, not per room, not per user.
                Add 50 properties or 200 staff members. The price stays the same.
              </p>
            </HeroReveal>
          </div>
        </Container>
      </section>

      {/* ── Always included strip ─────────────────────────────────── */}
      <section className="py-12 bg-linear-to-r from-blue-4/20 via-bg-2 to-blue-4/10 border-y border-border">
        <Container size="lg">
          <FadeUp>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue mb-6 text-center">
              Always included across all plans
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {inclusions.map((item) => (
                <div key={item} className="flex items-center gap-3 bg-white/70 border border-border rounded-xl px-4 py-3 shadow-sm">
                  <span className="w-5 h-5 rounded-full bg-mint-bg flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-mint-accent" strokeWidth={3} />
                  </span>
                  <span className="text-[13px] font-medium text-text-2 leading-tight">{item}</span>
                </div>
              ))}
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* ── Main platform card ────────────────────────────────────── */}
      <section className="py-16 md:py-20">
        <Container size="lg">
          <FadeUp>
            <div className="rounded-3xl border border-border bg-card shadow-2xl shadow-navy/10 overflow-hidden">

              {/* Navy header */}
              <div className="relative bg-navy px-8 py-12 md:px-12 overflow-hidden">
                <div className="absolute inset-0 bg-section-pattern opacity-10 pointer-events-none" />
                <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 80% at 15% 50%, rgba(0,123,255,0.28) 0%, transparent 70%)" }} />

                <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  {/* Left: heading */}
                  <div className="max-w-xl">
                    <Badge variant="blue" className="mb-5">One Plan · Everything Included</Badge>
                    <h2 className="font-display font-bold text-display-md text-white tracking-tight leading-[1.05]">
                      Everything you need
                      <br />
                      to run hospitality.
                    </h2>
                    <p className="text-white/60 text-[16px] mt-4 leading-relaxed max-w-sm">
                      One subscription covers every module — PMS, channels, revenue, marketing, loyalty, and more. Unlimited scale, zero hidden costs.
                    </p>
                  </div>

                  {/* Right: CTA */}
                  <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
                    <Button
                      href="/contact"
                      size="lg"
                      className="bg-white text-navy hover:bg-white/90 shadow-xl font-bold text-[15px] px-8"
                    >
                      Contact Us <ArrowRight className="w-4 h-4" />
                    </Button>
                    <p className="text-white/40 text-[12px] leading-snug lg:text-right max-w-[170px]">
                      Custom pricing based on your portfolio size
                    </p>
                  </div>
                </div>
              </div>

              {/* Features grid */}
              <div className="px-8 py-10 md:px-12 grid md:grid-cols-2 gap-x-12">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-text-4 mb-5">
                    Core platform modules
                  </p>
                  <ul className="flex flex-col gap-3.5">
                    {CORE_FEATURES.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-[14px] text-text-2">
                        <span className="w-5 h-5 rounded-full bg-mint-bg flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-mint-accent" strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 md:mt-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue mb-5">
                    Exclusive enterprise capabilities
                  </p>
                  <ul className="flex flex-col gap-3.5">
                    {ENTERPRISE_FEATURES.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-[14px] text-text-2">
                        <span className="w-5 h-5 rounded-full bg-blue-4/60 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-blue" strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <p className="text-center text-xs text-text-4 mt-5">
              All plans include onboarding, data migration, training, and ongoing support.
              Pricing is custom based on your portfolio size and requirements.
            </p>
          </FadeUp>
        </Container>
      </section>

      {/* ── StayStack vs Traditional PMS ─────────────────────────── */}
      <section className="py-12 md:py-16 bg-bg-2 border-y border-border">
        <Container size="lg">
          <FadeUp className="mb-10 text-center flex flex-col items-center gap-4">
            <Badge variant="blue">Why StayStack</Badge>
            <h2 className="font-display text-display-md font-bold text-text leading-tight tracking-tight max-w-2xl">
              One platform.{" "}
              <GradientText variant="blue">Not seven tools.</GradientText>
            </h2>
            <p className="text-text-3 text-base md:text-[17px] leading-relaxed max-w-2xl">
              See what traditional hotel software can&apos;t do — and StayStack does out of the box.
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <ComparisonTable rows={comparisonRows} />
          </FadeUp>
        </Container>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section className="py-16 md:py-20">
        <Container size="md">
          <FadeUp className="mb-10 text-center flex flex-col items-center gap-4">
            <Badge variant="blue">FAQ</Badge>
            <h2 className="font-display text-display-md font-bold text-text leading-tight tracking-tight max-w-2xl">
              Common questions{" "}
              <GradientText variant="gold">about pricing.</GradientText>
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <FAQAccordion items={faqItems} />
          </FadeUp>
        </Container>
      </section>

      {/* ── CTA — navy with concave wave, matching landing page ──── */}
      <section className="relative overflow-hidden bg-navy pt-20 pb-14 md:pt-24 md:pb-16">
        {/* Concave wave top */}
        <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ height: 72 }}>
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="w-full h-full" style={{ fill: "var(--color-bg)" }}>
            <path d="M0,72 Q720,0 1440,72 L1440,0 L0,0 Z" />
          </svg>
        </div>
        <div className="absolute inset-0 bg-section-pattern opacity-10 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 80% at 50% 50%, rgba(0,123,255,0.18) 0%, transparent 70%)" }} />

        <Container size="sm">
          <FadeUp className="relative text-center flex flex-col items-center gap-7">
            <Badge variant="blue" dot>Ready to make the switch?</Badge>
            <h2 className="font-display font-bold text-display-md text-white leading-tight tracking-tight max-w-2xl">
              Ready for <GradientText variant="gold">a custom quote?</GradientText>
            </h2>
            <p className="text-white/55 text-[15px] leading-relaxed max-w-lg">
              Every StayStack deployment is tailored to your portfolio. Book a demo and we&apos;ll build a proposal that fits your operation exactly.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/contact" size="lg" className="bg-white text-navy hover:bg-white/90 shadow-lg font-bold">
                Book a Demo <ArrowRight className="w-4 h-4" />
              </Button>
              <a href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold text-white/80 hover:text-white border border-white/20 hover:border-white/40 rounded-xl transition-all">
                Contact Sales
              </a>
            </div>
          </FadeUp>
        </Container>
      </section>
    </>
  );
}
