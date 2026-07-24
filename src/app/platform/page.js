import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/sections/SectionHeader";
import GradientText from "@/components/ui/GradientText";
import { platformModules } from "@/data/features";
import {
  ArrowRight, Check, X,
  Layers, Briefcase, Award, Zap, Shield,
  Building2, Signal, TrendingUp, Globe, Users,
  Bell, Wrench, UtensilsCrossed, BarChart3,
} from "lucide-react";
import { FadeUp, SlideIn, StaggerContainer, StaggerItem, HeroReveal } from "@/components/ui/Animate";

export const metadata = {
  title: "Platform Overview",
  description:
    "14 deeply integrated modules — PMS, channel manager, booking engine, RMS, CMS, CRM, analytics, loyalty, POS, automation, and more — in one unified hospitality platform.",
  keywords: [
    "hotel platform modules",
    "all-in-one hotel software modules",
    "hotel PMS channel manager booking engine",
    "hospitality software platform India",
    "StayStack platform",
    "hotel management platform features",
    "hotel software all modules",
  ],
  alternates: { canonical: "/platform" },
  openGraph: {
    title: "Platform Overview | StayStack",
    description:
      "14 deeply integrated modules — PMS, channel manager, booking engine, RMS, CMS, CRM, analytics, loyalty, POS, and automation — in one unified hospitality platform.",
    url: "https://staystack.in/platform",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Platform Overview | StayStack",
    description:
      "14 deeply integrated modules replacing your current stack of 5–7 hotel software tools. One dashboard, one subscription.",
  },
};

const ICON_MAP = {
  Building2, Signal, TrendingUp, Globe, Users,
  Bell, Wrench, UtensilsCrossed, BarChart3,
  Layers, Briefcase, Award, Zap, Shield,
};

const allModules = [
  ...platformModules,
  { icon: "Layers",   name: "Multi-Brand Strategy",    desc: "One property, infinite brands — industry-first capability.",          href: "/platform/multi-brand" },
  { icon: "Briefcase",name: "Corporate & Agent Portals",desc: "Self-serve B2B booking for corporates and travel agents.",            href: "/platform/corporate-portals" },
  { icon: "Award",    name: "Loyalty & Upselling",     desc: "Points, tiers, upgrade offers, and coupon engine.",                   href: "/platform/loyalty" },
  { icon: "Zap",      name: "Automation Engine",       desc: "Zero-touch operational and revenue automation.",                      href: "/platform/automation" },
  { icon: "Shield",   name: "Security & Compliance",   desc: "E2E encryption, RBAC, 2FA, audit logs — enterprise-grade.",          href: "/platform/security" },
];

const layers = [
  { name: "GUEST LAYER",           icon: Users,     items: ["Guest Portal", "Digital Check-in", "WhatsApp Bot", "Loyalty"] },
  { name: "DISTRIBUTION",          icon: Globe,     items: ["Channel Manager", "Booking Engine", "OTA Sync", "GDS (roadmap)"] },
  { name: "OPERATIONS CORE (PMS)", icon: Building2, items: ["PMS / CRS", "Reservations", "Folios", "Night Audit"] },
  { name: "REVENUE & GROWTH",      icon: TrendingUp,items: ["RMS", "CMS", "CRM", "Analytics"] },
  { name: "BACK OFFICE",           icon: Briefcase, items: ["Finance", "Inventory", "Operations", "HR (roadmap)"] },
  { name: "PLATFORM-WIDE",         icon: Shield,    items: ["Enterprise Security", "Open REST API", "End-to-End Encryption"] },
];

const oldTools = [
  "PMS (standalone)",
  "Channel Manager",
  "Booking Engine",
  "Revenue Management (RMS)",
  "Hotel Website / CMS",
  "CRM & Email Tool",
  "Analytics Dashboard",
];

const stayStackModules = [
  "PMS & Front Office", "Channel Manager", "Revenue Management",
  "CMS & Booking Engine", "Guest Experience", "Analytics & BI",
  "CRM & Marketing", "F&B POS", "Operations & Back Office",
  "Multi-Brand Engine", "Loyalty & Upselling", "Automation Engine",
  "Corporate Portals", "Security & Compliance",
];

export default function PlatformPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-linear-to-br from-bg via-bg to-bg-2 py-20 md:py-28">
        <div className="absolute inset-0 bg-glow-blue pointer-events-none" />
        <div className="absolute inset-0 bg-section-pattern opacity-[0.03] pointer-events-none" />
        <Container size="lg">
          <div className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto">
            <HeroReveal><Badge variant="blue" dot>The Platform</Badge></HeroReveal>
            <HeroReveal>
              <h1 className="font-display text-display-lg font-bold text-text leading-tight tracking-tight">
                Every module you need. <GradientText variant="blue">One platform to run it.</GradientText>
              </h1>
            </HeroReveal>
            <HeroReveal>
              <p className="text-text-3 text-[1.05rem] leading-relaxed max-w-xl">
                14 deeply integrated modules that replace your current stack of 5–7 tools — all in one unified dashboard.
              </p>
            </HeroReveal>
            <HeroReveal>
              <div className="flex flex-wrap gap-3 justify-center">
                <Button variant="primary" href="/contact">Book a Demo</Button>
                <Button variant="ghost" href="#modules">See all modules <ArrowRight className="w-4 h-4" /></Button>
              </div>
            </HeroReveal>
          </div>
        </Container>
      </section>

      {/* ── Architecture Diagram ── */}
      <section className="py-16 md:py-20 bg-bg-2 border-b border-border">
        <Container size="lg">
          <FadeUp>
            <SectionHeader label="Architecture" title={<>One unified platform. <GradientText variant="blue">Every layer connected.</GradientText></>} bold className="mb-10" />
          </FadeUp>
          <div className="relative max-w-2xl mx-auto">
            {/* Connector line through layer icons */}
            <div className="absolute left-6.75 top-6.75 bottom-6.75 w-px bg-border" aria-hidden="true" />

            <StaggerContainer className="flex flex-col gap-3">
              {layers.map((l) => {
                const Icon = l.icon;
                return (
                  <StaggerItem key={l.name}>
                    <div className="group flex items-center gap-4 cursor-default">
                      <div className="relative z-10 w-13.5 h-13.5 rounded-2xl flex items-center justify-center shrink-0 bg-blue-4 text-blue transition-all duration-300 group-hover:bg-navy group-hover:text-white group-hover:ring-4 group-hover:ring-blue-4/40 group-hover:shadow-lg group-hover:shadow-navy/15">
                        <Icon className="w-5 h-5" strokeWidth={2} />
                      </div>
                      <div className="flex-1 rounded-xl border border-border bg-card px-5 py-4 transition-colors duration-300 group-hover:bg-navy group-hover:border-navy">
                        <p className="text-[10px] font-bold uppercase tracking-widest mb-2.5 text-text-4 transition-colors duration-300 group-hover:text-blue-3">
                          {l.name}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {l.items.map((item) => (
                            <span
                              key={item}
                              className="text-[12px] font-medium px-3 py-1 rounded-lg bg-blue-4/40 text-navy-2 transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </Container>
      </section>

      {/* ── All Modules ── */}
      <section id="modules" className="py-16 md:py-24">
        <Container size="xl">
          <FadeUp>
            <SectionHeader label="All Modules" title={<>14 modules. <GradientText variant="blue">One subscription.</GradientText></>} bold className="mb-12" />
          </FadeUp>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {allModules.map((mod) => {
              const Icon = ICON_MAP[mod.icon];
              return (
                <StaggerItem key={mod.href}>
                  <Link href={mod.href} className="group block h-full">
                    <Card hover glow className="p-6 h-full flex flex-col gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-4/40 flex items-center justify-center shrink-0 group-hover:bg-blue-4/70 transition-colors">
                        {Icon && <Icon className="w-5 h-5 text-blue" />}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-text text-[15px] group-hover:text-blue transition-colors leading-snug">
                          {mod.name}
                        </p>
                        <p className="text-text-3 text-sm mt-1.5 leading-relaxed">{mod.desc}</p>
                      </div>
                      <span className="flex items-center gap-1 text-xs font-semibold text-blue">
                        Explore <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </Card>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </Container>
      </section>

      {/* ── What StayStack Replaces ── */}
      <section className="py-16 md:py-24 bg-bg-2 border-y border-border">
        <Container size="lg">
          <FadeUp>
            <SectionHeader label="Consolidation" title={<>What <GradientText variant="blue">StayStack replaces.</GradientText></>} bold className="mb-12" />
          </FadeUp>
          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            {/* Before */}
            <SlideIn from="left">
              <Card className="p-6 h-full flex flex-col gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-text-4 mb-1">The old way</p>
                  <p className="text-sm font-semibold text-text">7 separate tools, 7 contracts, 7 logins</p>
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  {oldTools.map((t) => (
                    <div key={t} className="flex items-center gap-3 text-sm text-text-2 bg-bg-2 rounded-lg px-3 py-2.5">
                      <div className="w-5 h-5 rounded-full bg-pink-3/60 flex items-center justify-center shrink-0">
                        <X className="w-3 h-3 text-pink" />
                      </div>
                      {t}
                    </div>
                  ))}
                </div>
                <div className="border-t border-border pt-4 flex items-center justify-between text-sm">
                  <span className="text-text-3">Total cost</span>
                  <span className="font-bold text-pink">₹80,000–₹1,50,000 / mo</span>
                </div>
              </Card>
            </SlideIn>

            {/* After */}
            <SlideIn from="right" delay={0.1}>
              <Card className="p-6 h-full flex flex-col gap-4 bg-navy border-navy">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-blue-3 mb-1">With StayStack</p>
                  <p className="text-sm font-semibold text-white">One platform. One login. One subscription.</p>
                </div>
                <div className="grid grid-cols-2 gap-2 flex-1">
                  {stayStackModules.map((m) => (
                    <div key={m} className="flex items-center gap-2 text-[12px] text-white/80 bg-white/8 rounded-lg px-3 py-2">
                      <Check className="w-3.5 h-3.5 text-mint-accent shrink-0" />
                      <span className="leading-snug">{m}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/10 pt-4 flex items-center justify-between text-sm">
                  <span className="text-white/50">Total cost</span>
                  <span className="font-bold text-mint-accent">One flat subscription</span>
                </div>
              </Card>
            </SlideIn>
          </div>
        </Container>
      </section>

      {/* ── Integration & API ── */}
      <section className="py-16 md:py-24">
        <Container size="md">
          <FadeUp>
            <div className="text-center flex flex-col items-center gap-5">
              <SectionHeader
                label="Integration & API"
                title={<>Open by design. <GradientText variant="blue">Extensible by default.</GradientText></>}
                subtitle="StayStack's open REST API and webhook engine let you connect with payment gateways, door locks, accounting software, CRMs, and custom enterprise tools — without rebuilding your stack."
                bold
                className="mb-2"
              />
              <div className="flex flex-wrap justify-center gap-2 mt-2">
                {["REST API", "Webhooks", "Tally / QuickBooks / Xero", "Payment Gateways", "Door Locks", "ID Scanners"].map((i) => (
                  <span key={i} className="px-3 py-1.5 rounded-xl bg-bg-2 border border-border text-xs font-medium text-text-2">{i}</span>
                ))}
              </div>
              <div className="flex gap-3 mt-2">
                <Button variant="primary" href="/contact">Book a Demo</Button>
                <Button variant="ghost" href="/contact">Talk to Sales</Button>
              </div>
            </div>
          </FadeUp>
        </Container>
      </section>
    </>
  );
}
