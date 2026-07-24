"use client";

import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SectionLabel from "@/components/ui/SectionLabel";
import FeatureCheck from "@/components/ui/FeatureCheck";
import SectionHeader from "@/components/sections/SectionHeader";
import GradientText from "@/components/ui/GradientText";
import { FadeUp, SlideIn, StaggerContainer, StaggerItem, HeroReveal } from "@/components/ui/Animate";
import {
  ArrowRight, X,
  Building2, Building, Globe, Signal, TrendingUp, Bell, Monitor,
  UtensilsCrossed, Users, Gift, BarChart3, Layers, Briefcase, Zap,
  Wrench, Shield, Network, Home,
} from "lucide-react";

const PLATFORM_ICONS = {
  "/platform/pms": Building2,
  "/platform/booking-engine": Globe,
  "/platform/channel-manager": Signal,
  "/platform/revenue-management": TrendingUp,
  "/platform/guest-experience": Bell,
  "/platform/cms": Monitor,
  "/platform/pos": UtensilsCrossed,
  "/platform/crm": Users,
  "/platform/loyalty": Gift,
  "/platform/analytics": BarChart3,
  "/platform/multi-brand": Layers,
  "/platform/corporate-portals": Briefcase,
  "/platform/automation": Zap,
  "/platform/operations": Wrench,
  "/platform/security": Shield,
};

const SEGMENT_ICONS = {
  "/solutions/independent-hotels": Building2,
  "/solutions/hotel-groups": Building,
  "/solutions/resorts": Network,
  "/solutions/franchise": Layers,
  "/solutions/hmc": Briefcase,
  "/solutions/serviced-apartments": Home,
};

export function SolutionsHero({ segment, title, subtitle, pills = [] }) {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-bg via-bg to-bg-2 bg-section-pattern py-20 md:py-28">
      <div className="absolute inset-0 bg-glow-blue pointer-events-none" />
      <Container size="lg">
        <div className="flex flex-col gap-6 max-w-3xl">
          <HeroReveal><SectionLabel>Solutions for {segment}</SectionLabel></HeroReveal>
          <HeroReveal>
            <h1 className="font-display text-display-lg font-bold text-text leading-tight tracking-tight">{title}</h1>
          </HeroReveal>
          <HeroReveal>
            <p className="text-text-3 text-[1.05rem] leading-relaxed">{subtitle}</p>
          </HeroReveal>
          {pills.length > 0 && (
            <HeroReveal>
              <div className="flex flex-wrap gap-2">
                {pills.map((p) => (
                  <Badge key={p} variant="blue" size="sm">{p}</Badge>
                ))}
              </div>
            </HeroReveal>
          )}
          <HeroReveal>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" href="/contact">Book a Demo</Button>
              <Button variant="ghost" href="/platform">See the Platform</Button>
            </div>
          </HeroReveal>
        </div>
      </Container>
    </section>
  );
}

export function Challenges({ title = "Your Specific Challenges", items }) {
  return (
    <section className="py-16 md:py-20 border-b border-border">
      <Container size="lg">
        <FadeUp>
          <SectionLabel className="mb-6">{title}</SectionLabel>
        </FadeUp>
        <StaggerContainer className="grid md:grid-cols-2 gap-4">
          {items.map((item, i) => (
            <StaggerItem key={i}>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-bg-2 border border-border h-full">
                <div className="w-7 h-7 rounded-full bg-pink-3 border border-pink-2/40 flex items-center justify-center shrink-0">
                  <X className="w-3.5 h-3.5 text-pink" strokeWidth={2.5} />
                </div>
                <p className="text-text-2 text-sm leading-relaxed">&ldquo;{item}&rdquo;</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}

export function SolutionFeatures({ title = "How StayStack Solves It", features }) {
  return (
    <section className="py-16 md:py-20 bg-bg-2">
      <Container size="lg">
        <FadeUp>
          <SectionLabel className="mb-6">{title}</SectionLabel>
        </FadeUp>
        <StaggerContainer className="grid md:grid-cols-2 gap-2.5">
          {features.map((f) => (
            <StaggerItem key={f}>
              <FeatureCheck size="md">{f}</FeatureCheck>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}

const DAY_IN_LIFE_COLORS = [
  "bg-blue-4/40 text-blue",
  "bg-mint-bg text-mint-accent",
  "bg-gold-3/60 text-gold",
  "bg-pink-3/60 text-pink",
  "bg-bg-3 border border-border text-navy",
];

export function DayInLife({ role, steps }) {
  const cols = steps.length === 4 ? "md:grid-cols-4" : "md:grid-cols-5";
  return (
    <section className="py-16 md:py-20">
      <Container size="lg">
        <FadeUp className="mb-10">
          <SectionHeader label="In Practice" title={<>How {role}s use <GradientText variant="blue">StayStack.</GradientText></>} align="left" />
        </FadeUp>
        <div className="relative">
          <StaggerContainer className={`grid grid-cols-1 ${cols} gap-px bg-border rounded-2xl overflow-hidden`}>
            {steps.map((s, i) => (
              <StaggerItem key={i} className="bg-card p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${DAY_IN_LIFE_COLORS[i % DAY_IN_LIFE_COLORS.length]}`}>
                    {i + 1}
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-text-4 tabular-nums">{s.time}</span>
                </div>
                <p className="text-text-2 text-sm leading-relaxed">{s.action}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Arrow badges between cards (desktop) */}
          {Array.from({ length: steps.length - 1 }, (_, i) => i + 1).map((col) => (
            <div
              key={col}
              className="hidden md:flex absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 w-8 h-8 rounded-full bg-white border-2 border-blue/20 shadow-md items-center justify-center"
              style={{ left: `${(col / steps.length) * 100}%` }}
            >
              <ArrowRight className="w-3.5 h-3.5 text-blue" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function RelevantFeatureCards({ features }) {
  return (
    <section className="py-16 md:py-20 bg-bg-2 border-y border-border">
      <Container size="lg">
        <FadeUp>
          <SectionHeader label="Relevant Features" title={<>Built exactly <GradientText variant="blue">for you.</GradientText></>} className="mb-8" />
        </FadeUp>
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => {
            const IconComp = PLATFORM_ICONS[f.href] ?? Building2;
            return (
              <StaggerItem key={f.href}>
                <Link href={f.href} className="group block h-full">
                  <Card hover className="p-5 h-full flex flex-col gap-3">
                    <span className="w-9 h-9 rounded-xl bg-blue-4/40 flex items-center justify-center shrink-0">
                      <IconComp className="w-4.5 h-4.5 text-blue" strokeWidth={1.75} />
                    </span>
                    <p className="font-semibold text-text text-sm group-hover:text-blue transition-colors">{f.name}</p>
                    <p className="text-text-3 text-xs leading-relaxed">{f.desc}</p>
                    <span className="text-xs font-semibold text-blue mt-auto">Explore →</span>
                  </Card>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}

export function RelatedSegments({ segments }) {
  return (
    <section className="py-12 md:py-16">
      <Container size="lg">
        <FadeUp>
          <SectionLabel className="mb-4">Also explore</SectionLabel>
          <div className="flex flex-wrap gap-3">
            {segments.map((s) => {
              const IconComp = SEGMENT_ICONS[s.href] ?? Building2;
              return (
                <Link
                  key={s.href}
                  href={s.href}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-bg-2 border border-border hover:border-border-2 text-sm font-medium text-text-2 hover:text-text transition-all"
                >
                  <IconComp className="w-4 h-4 text-text-3" strokeWidth={1.75} /> {s.name}
                </Link>
              );
            })}
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}

export function SolutionsCTA({ title, subtitle }) {
  return (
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
            {title}
          </h2>
          {subtitle && <p className="text-white/55 text-[15px] leading-relaxed max-w-lg">{subtitle}</p>}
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
  );
}
