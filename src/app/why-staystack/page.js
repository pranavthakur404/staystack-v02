import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/sections/SectionHeader";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";
import FeatureCheck from "@/components/ui/FeatureCheck";
import ComparisonTable from "@/components/sections/ComparisonTable";
import { FadeUp, SlideIn, StaggerContainer, StaggerItem, HeroReveal } from "@/components/ui/Animate";
import { comparisonRows, differentiators } from "@/data/features";
import { ArrowRight, Link2, Layers, Palette, Infinity, Smartphone, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Why StayStack",
  description:
    "Why forward-thinking hospitality operators choose StayStack — genuinely all-in-one, India-first, multi-brand capable, and built so growth is never penalized.",
  keywords: [
    "why StayStack",
    "best hotel management software India",
    "StayStack vs traditional PMS",
    "hotel software comparison India",
    "multi-brand hotel PMS",
    "all-in-one hospitality platform",
    "hotel software without per-property fees",
    "hotel software India 2025",
  ],
  alternates: { canonical: "/why-staystack" },
  openGraph: {
    title: "Why StayStack | Built Different. For a Reason.",
    description:
      "Why forward-thinking hospitality operators choose StayStack — genuinely all-in-one, India-first, multi-brand capable, and built so growth is never penalized.",
    url: "https://staystack.in/why-staystack",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Why StayStack | Built Different. For a Reason.",
    description:
      "Why forward-thinking hospitality operators choose StayStack — genuinely all-in-one, India-first, multi-brand capable, and built so growth is never penalized.",
  },
};

const pillars = [
  { icon: Link2, title: "It's genuinely all-in-one", body: "Not a PMS with bolt-on add-ons. StayStack was architected from the ground up as one unified platform — PMS, CRS, RMS, CMS, Channel Manager, CRM, Loyalty, Analytics, and more share one data layer. No APIs duct-taping separate systems together." },
  { icon: Layers, title: "Multi-Brand Strategy exists only here", body: "No other hospitality software in the world allows one property to operate as multiple brands simultaneously — each with its own pricing, booking portal, OTA listings, and visual identity — from one operational backend. This isn't a feature add-on. It required a new architecture." },
  { icon: Palette, title: "Your brand. Everywhere. Always.", body: "100% white-labeled means zero StayStack branding visible to your guests — booking engine, guest portal, corporate portal, check-in forms, invoices, emails. Everything is yours." },
  { icon: Infinity, title: "Growth is never penalized", body: "Traditional PMS vendors charge per property, per room, per user. Every growth milestone costs you more. StayStack's model means adding 10 more properties, 50 more staff, or 500 more room types — costs nothing extra." },
  { icon: Smartphone, title: "Built for India. Designed for the world.", body: "Native GST invoicing, Indian OTA integrations (MakeMyTrip, Goibibo, Yatra, EaseMyTrip, ixigo), UPI/NEFT payment workflows, INR-first pricing — alongside global OTAs, multi-currency, and multi-language support." },
  { icon: ShieldCheck, title: "Security that actually means something", body: "End-to-end encryption at rest and in transit — industry-first in hospitality software. RBAC, 2FA, SSO, audit trails, and PCI-compliant payment handling. Not an afterthought." },
];

export default function WhyStayStackPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-bg via-bg to-bg-2 bg-section-pattern py-20 md:py-28">
        <div className="absolute inset-0 bg-glow-blue pointer-events-none" />
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">
            {/* Left: copy */}
            <div className="flex flex-col gap-6 max-w-2xl">
              <HeroReveal><Badge variant="blue" dot>Why StayStack</Badge></HeroReveal>
              <HeroReveal>
                <h1 className="font-display text-display-lg font-bold text-text leading-tight tracking-tight">
                  Built different. <GradientText variant="blue">For a reason.</GradientText>
                </h1>
              </HeroReveal>
              <HeroReveal>
                <p className="text-text-3 text-[1.05rem] leading-relaxed">
                  Traditional PMS platforms were built for a different era of hospitality.
                  StayStack was built for where hospitality is going — multi-brand, direct-first,
                  data-driven, and growth-focused.
                </p>
              </HeroReveal>
              <HeroReveal>
                <Button variant="primary" href="/contact" size="lg">
                  Book a Demo <ArrowRight className="w-4 h-4" />
                </Button>
              </HeroReveal>
            </div>

            {/* Right: stat badges */}
            <HeroReveal>
              <div className="hidden lg:grid grid-cols-2 gap-3 shrink-0 w-[300px]">
                {[
                  { label: "Go-live time", value: "Day 1" },
                  { label: "OTA connections", value: "100+" },
                  { label: "Properties & brands", value: "Unlimited" },
                  { label: "Tools replaced", value: "5 – 7×" },
                  { label: "White-label", value: "100%" },
                  { label: "Hidden costs", value: "Zero" },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-border bg-card p-4 flex flex-col gap-1 shadow-sm">
                    <p className="font-display font-bold text-[1.4rem] text-text leading-none">{s.value}</p>
                    <p className="text-[11px] text-text-4 uppercase tracking-wide font-medium">{s.label}</p>
                  </div>
                ))}
              </div>
            </HeroReveal>
          </div>
        </Container>
      </section>

      {/* 6 Pillars */}
      <section className="py-16 md:py-24">
        <Container size="xl">
          <FadeUp>
            <SectionHeader label="The Difference" title={<>Why operators <GradientText variant="blue">choose StayStack.</GradientText></>} className="mb-12" />
          </FadeUp>
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((p) => (
              <StaggerItem key={p.title}>
                <Card className="p-6 flex flex-col gap-4 h-full">
                  <span className="w-10 h-10 rounded-xl bg-blue-4/40 flex items-center justify-center shrink-0">
                    <p.icon className="w-5 h-5 text-blue" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-semibold text-text text-[16px]">{p.title}</h3>
                  <p className="text-text-3 text-sm leading-relaxed">{p.body}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* 10 Differentiators */}
      <section className="py-16 md:py-24 bg-bg-2 border-y border-border">
        <Container size="xl">
          <FadeUp>
            <SectionHeader label="10 Differentiators" title={<>Built for growth, <GradientText variant="gold">not just operations.</GradientText></>} className="mb-12" />
          </FadeUp>
          <StaggerContainer className="grid sm:grid-cols-2 gap-4">
            {differentiators.map((d) => (
              <StaggerItem key={d.number}>
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border hover:border-border-2 transition-all h-full">
                  <span className="font-display text-3xl font-bold text-blue-4/70 shrink-0">{d.number}</span>
                  <div>
                    <p className="font-semibold text-text text-[15px]">{d.title}</p>
                    <p className="text-text-3 text-sm mt-1 leading-relaxed">{d.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* Comparison */}
      <section className="py-16 md:py-24">
        <Container size="lg">
          <FadeUp>
            <SectionHeader label="Comparison" title={<>Where PMS ends, <GradientText variant="blue">StayStack begins.</GradientText></>} className="mb-10" />
          </FadeUp>
          <FadeUp delay={0.1}>
            <ComparisonTable rows={comparisonRows} />
          </FadeUp>
        </Container>
      </section>

      {/* CTA — navy with concave wave */}
      <section className="relative overflow-hidden bg-navy pt-20 pb-14 md:pt-24 md:pb-16">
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
              See the difference for yourself.
            </h2>
            <p className="text-white/55 text-[15px] leading-relaxed max-w-lg">
              Book a live demo and we&apos;ll walk you through every capability that sets StayStack apart — including Multi-Brand Strategy.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/contact" size="lg" className="bg-white text-navy hover:bg-white/90 shadow-lg font-bold">
                Book a Demo <ArrowRight className="w-4 h-4" />
              </Button>
              <a href="/pricing" className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold text-white/80 hover:text-white border border-white/20 hover:border-white/40 rounded-xl transition-all">
                View Pricing
              </a>
            </div>
          </FadeUp>
        </Container>
      </section>
    </>
  );
}
