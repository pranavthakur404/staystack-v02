import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import GradientText from "@/components/ui/GradientText";
import SectionLabel from "@/components/ui/SectionLabel";
import SmoothAnchor from "@/components/ui/SmoothAnchor";
import { FadeUp, SlideIn, StaggerContainer, StaggerItem, HeroReveal } from "@/components/ui/Animate";
import { X, Check, ArrowRight, Building2, TreePine, LayoutGrid, Link2, Building, Network } from "lucide-react";

export const metadata = {
  title: "Solutions",
  description:
    "StayStack is purpose-built for every hospitality segment — independent hotels, resorts, hotel groups, franchise chains, serviced apartments, and management companies.",
  keywords: [
    "hotel software for all property types",
    "hotel management software independent hotels India",
    "hotel group software India",
    "resort management software India",
    "serviced apartment software India",
    "franchise hotel software",
    "hospitality management company software",
    "hotel software solutions India",
  ],
  alternates: { canonical: "/solutions" },
  openGraph: {
    title: "Solutions | StayStack",
    description:
      "StayStack is purpose-built for every hospitality segment — independent hotels, resorts, hotel groups, franchise chains, serviced apartments, and management companies.",
    url: "https://staystack.in/solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solutions | StayStack",
    description:
      "Purpose-built for every hospitality segment — independent hotels, resorts, hotel groups, franchise chains, serviced apartments, and management companies.",
  },
};

const segments = [
  {
    Icon: Building2,
    name: "Independent Hotels",
    slug: "independent-hotels",
    tagline: <>One subscription. <GradientText variant="blue">Every tool a standalone hotel needs.</GradientText></>,
    pills: ["All-in-one", "Day 1 live", "No growth penalties"],
    description: "A complete hospitality platform for standalone hotels — without enterprise complexity or per-module pricing.",
    challenges: [
      "Separate PMS, channel manager, booking engine, and revenue tools with individual subscriptions",
      "OTA dependency is growing while direct bookings and margins shrink",
      "Growth penalized — adding rooms or staff means paying more",
      "Guest communication before and during the stay is scattered across calls, emails, and personal WhatsApp numbers",
    ],
    features: [
      "Full PMS + Channel Manager + Booking Engine + RMS in one subscription",
      "Branded commission-free booking engine on your domain",
      "WhatsApp automation for the full guest journey",
      "Unlimited users, rooms, and future growth at no extra cost",
    ],
  },
  {
    Icon: TreePine,
    name: "Resorts & B&Bs",
    slug: "resorts",
    tagline: <>An experience-first property needs <GradientText variant="blue">an experience-first platform.</GradientText></>,
    pills: ["Package pricing", "F&B POS", "Experiential upselling"],
    description: "Handle the operational complexity of resorts — package pricing, F&B POS, activity upselling, and guest experience in one platform.",
    challenges: [
      "Package pricing (room + breakfast + activities) is too rigid in standard PMS software",
      "F&B charges from restaurant and room service need to post to the folio automatically",
      "No way to upsell spa, activities, or dining pre-arrival or during the stay",
      "Restaurant and pool bar orders rely on paper tickets and manual entry — slow service and lost revenue",
    ],
    features: [
      "Package builder: room + breakfast + spa + activities in one rate plan",
      "F&B POS with room charge integration — zero manual folio reconciliation",
      "Pre-arrival upsell offers for spa, dining, and experiences via WhatsApp",
      "QR self-ordering in the restaurant and pool bar",
    ],
  },
  {
    Icon: LayoutGrid,
    name: "Hotel Groups",
    slug: "hotel-groups",
    tagline: <>Scale your portfolio. <GradientText variant="blue">Not your complexity.</GradientText></>,
    pills: ["Unlimited scale", "Consolidated BI", "Multi-brand strategy"],
    description: "The only platform built for hotel groups that grows with you — unlimited properties, consolidated analytics, and multi-brand strategy at no extra cost.",
    challenges: [
      "Managing 5+ properties across separate PMS accounts creates reporting chaos",
      "Every new property multiplies your software licensing cost",
      "Comparing RevPAR across properties requires building Excel models",
      "Shared logins mean front desk staff at one property can see data from every other property",
    ],
    features: [
      "Multi-property CRS — one dashboard for all properties",
      "Unlimited pricing — add 50 more properties, cost stays the same",
      "Cross-property analytics: RevPAR, ADR, occupancy side by side",
      "Staff access by property — front desk staff see only their location",
    ],
  },
  {
    Icon: Link2,
    name: "Franchise Chains",
    slug: "franchise",
    tagline: <>One brand. <GradientText variant="blue">Consistent everywhere.</GradientText></>,
    pills: ["Brand consistency", "Central control", "Scalable licensing"],
    description: "Enforce brand standards, centralize distribution, and scale to new locations — without losing control of quality or identity.",
    challenges: [
      "Each franchise location on different software — no consolidated view, no standard process",
      "Rate parity violations across franchise locations are impossible to monitor",
      "Adding new franchise locations means new contracts, new training, new integrations",
      "Rate changes have to be pushed to each location's system individually — slow, inconsistent, and error-prone",
    ],
    features: [
      "Multi-brand + multi-property architecture with consistent brand enforcement",
      "Central rate management — push brand-wide rates to all locations at once",
      "Rate parity monitoring — violations flagged and auto-corrected instantly",
      "Role-based access — franchisees manage their location, franchisor sees everything",
    ],
  },
  {
    Icon: Building,
    name: "Serviced Apartments",
    slug: "serviced-apartments",
    tagline: <>One building. <GradientText variant="gold">Multiple revenue streams.</GradientText></>,
    pills: ["Multi-brand model", "Long-stay pricing", "Corporate portals"],
    description: "Run short-stay, long-stay, and corporate brands from a single inventory — purpose-built for serviced apartment operators.",
    challenges: [
      "Running the same apartment as both a short-stay rental and corporate long-stay requires two systems",
      "OTA nightly pricing and direct monthly corporate pricing can't coexist in one system",
      "Corporate clients demand self-serve portals with monthly invoicing",
      "Listing the same building under multiple brands on OTAs creates duplicate listings and rate conflicts",
    ],
    features: [
      "Multi-Brand Strategy: run premium and budget brands simultaneously from one inventory",
      "Long-stay rate plans with configurable minimum stay, weekly/monthly pricing",
      "Corporate portal with contracted rates, credit billing, and GST invoicing",
      "Brand-specific OTA listings per building via Channel Manager",
    ],
  },
  {
    Icon: Network,
    name: "Hospitality Management Companies",
    slug: "hmc",
    tagline: <>Manage more properties. <GradientText variant="blue">Under your brand.</GradientText></>,
    pills: ["100% white-labeled", "Owner portal", "Unlimited properties"],
    description: "Purpose-built for HMCs — white-labeled, owner-ready, and designed to scale your managed portfolio without adding overhead.",
    challenges: [
      "Managing 20+ properties for different owners — each needs its own branded presence",
      "Property owners demand performance visibility without operational access",
      "Scaling to more managed properties means more PMS subscriptions",
      "Checking portfolio performance means logging into each property's system separately — no consolidated view",
    ],
    features: [
      "Complete white-labeling: every portal, document, and communication carries your brand",
      "Owner portal: revenue, occupancy, costs, and NOI — without operational details",
      "Unlimited properties — 5 or 500 managed properties, one subscription",
      "Consolidated HMC dashboard: all managed properties' performance in one screen",
    ],
  },
];

export default function SolutionsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-bg via-bg to-bg-2 py-20 md:py-28">
        <div className="absolute inset-0 bg-glow-blue pointer-events-none" />
        <div className="absolute inset-0 bg-section-pattern opacity-[0.03] pointer-events-none" />
        <Container size="lg">
          <div className="flex flex-col gap-6 max-w-3xl">
            <HeroReveal><SectionLabel>Solutions</SectionLabel></HeroReveal>
            <HeroReveal>
              <h1 className="font-display text-display-lg font-bold text-text leading-tight tracking-tight">
                Built for every kind of <GradientText variant="blue">hospitality business.</GradientText>
              </h1>
            </HeroReveal>
            <HeroReveal>
              <p className="text-text-3 text-[1.05rem] leading-relaxed">
                Whether you run a single boutique hotel or a portfolio of managed properties, StayStack adapts to your segment — not the other way around.
              </p>
            </HeroReveal>
            <HeroReveal>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" href="/contact">Book a Demo</Button>
                <Button variant="ghost" href="/platform">See the Platform</Button>
              </div>
            </HeroReveal>
          </div>
        </Container>
      </section>

      {/* Segment navigator */}
      <section className="py-10 border-b border-border bg-bg-2">
        <Container size="lg">
          <FadeUp>
            <SectionLabel className="mb-5">Jump to your segment</SectionLabel>
            <div className="flex flex-wrap gap-3">
              {segments.map((s) => {
                const Icon = s.Icon;
                return (
                  <SmoothAnchor
                    key={s.slug}
                    href={`#${s.slug}`}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-bg border border-border hover:border-border-2 text-sm font-medium text-text-2 hover:text-text transition-all"
                  >
                    <Icon className="w-4 h-4 text-text-3" />
                    {s.name}
                  </SmoothAnchor>
                );
              })}
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* Individual segment sections */}
      {segments.map((s, idx) => {
        const Icon = s.Icon;
        return (
          <section
            key={s.slug}
            id={s.slug}
            className={`py-16 md:py-20 border-b border-border ${idx % 2 === 1 ? "bg-bg-2" : "bg-bg"}`}
          >
            <Container size="lg">
              {/* Header row */}
              <FadeUp className="flex flex-col gap-4 mb-10">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-4/40 flex items-center justify-center shrink-0">
                    <Icon className="w-[18px] h-[18px] text-blue" />
                  </div>
                  <SectionLabel>{s.name}</SectionLabel>
                </div>
                <h2 className="font-display text-display-sm font-semibold text-text leading-tight max-w-2xl">{s.tagline}</h2>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <p className="text-text-3 text-sm leading-relaxed max-w-xl">{s.description}</p>
                  <div className="flex flex-wrap gap-2 sm:ml-auto shrink-0">
                    {s.pills.map((p) => (
                      <Badge key={p} variant="blue" size="sm">{p}</Badge>
                    ))}
                  </div>
                </div>
              </FadeUp>

              {/* Two-column: pain points | solutions — both start at the same level */}
              <div className="grid lg:grid-cols-2 gap-6 items-start">
                <SlideIn from="left">
                  <div className="flex flex-col gap-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-text-4 mb-1">Common pain points</p>
                    {s.challenges.map((c, i) => (
                      <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-card border border-border border-l-[3px] border-l-pink">
                        <div className="w-5 h-5 rounded-full bg-pink-3 flex items-center justify-center shrink-0 mt-0.5">
                          <X className="w-3 h-3 text-pink" strokeWidth={3} />
                        </div>
                        <p className="text-text-2 text-sm leading-relaxed">{c}</p>
                      </div>
                    ))}
                  </div>
                </SlideIn>

                <SlideIn from="right" delay={0.08}>
                  <div className="flex flex-col gap-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-text-4 mb-1">How StayStack solves it</p>
                    <div className="flex flex-col gap-2.5">
                      {s.features.map((f, i) => (
                        <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-card border border-border border-l-[3px] border-l-mint-accent">
                          <div className="w-5 h-5 rounded-full bg-mint flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-mint-accent" strokeWidth={3} />
                          </div>
                          <p className="text-text-2 text-sm leading-relaxed">{f}</p>
                        </div>
                      ))}
                    </div>
                    <div className="pt-3 flex justify-center">
                      <Button variant="primary" href={`/solutions/${s.slug}`}>
                        See full {s.name} solution <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </SlideIn>
              </div>
            </Container>
          </section>
        );
      })}

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-navy pt-20 pb-14 md:pt-24 md:pb-16">
        <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ height: 72 }}>
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="w-full h-full" style={{ fill: "var(--color-bg)" }}>
            <path d="M0,72 Q720,0 1440,72 L1440,0 L0,0 Z" />
          </svg>
        </div>
        <div className="absolute inset-0 bg-section-pattern opacity-10 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 80% at 50% 50%, rgba(0,123,255,0.18) 0%, transparent 70%)" }} />
        <Container size="sm">
          <FadeUp>
            <div className="relative text-center flex flex-col items-center gap-6">
              <h2 className="font-display font-bold text-display-md text-white tracking-tight leading-tight max-w-xl">
                Not sure which segment fits you?
              </h2>
              <p className="text-white/55 text-[15px] max-w-md leading-relaxed">
                Talk to us. StayStack is flexible enough to fit mixed portfolios, unconventional property types, and operators who don&apos;t fit a single category.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button href="/contact" size="lg" className="bg-white text-navy hover:bg-white/90 shadow-lg font-bold">
                  Book a Demo <ArrowRight className="w-4 h-4" />
                </Button>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold text-white/80 hover:text-white border border-white/20 hover:border-white/40 rounded-xl transition-all"
                >
                  View Pricing
                </Link>
              </div>
            </div>
          </FadeUp>
        </Container>
      </section>
    </>
  );
}
