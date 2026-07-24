import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import GradientText from "@/components/ui/GradientText";
import SectionLabel from "@/components/ui/SectionLabel";
import FeatureCheck from "@/components/ui/FeatureCheck";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Building2,
  Signal,
  TrendingUp,
  Globe,
  Users,
  Bell,
  Wrench,
  UtensilsCrossed,
  BarChart3,
  Layers,
  Zap,
  Shield,
  Award,
  Briefcase,
  Target,
  Star,
  Calendar,
  MessageSquare,
  CreditCard,
  Key,
  LayoutDashboard,
  LineChart,
  Smartphone,
  RefreshCw,
  Image as ImageIcon,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────
   SHARED PLACEHOLDER COMPONENTS
───────────────────────────────────────────────────────── */

/** Dark photography-style image placeholder */
function HotelImg({ label = "Property Photography", aspect = "aspect-video", className }) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl select-none", aspect, className)}>
      <div className='absolute inset-0 bg-gradient-to-br from-navy via-navy-2 to-blue-2' />
      <div className='absolute inset-0 bg-section-pattern opacity-20' />
      <div className='absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/50 to-transparent' />
      <div className='absolute bottom-4 left-4 flex items-center gap-2'>
        <div className='w-6 h-6 rounded bg-white/15 backdrop-blur-sm flex items-center justify-center'>
          <ImageIcon className='w-3.5 h-3.5 text-white/70' />
        </div>
        <span className='text-xs text-white/80 font-medium tracking-wide'>{label}</span>
      </div>
    </div>
  );
}

/** Light product screenshot placeholder */
function ProductWindow({ children, className }) {
  return (
    <div className={cn("rounded-2xl border border-border-2 shadow-2xl shadow-navy/10 overflow-hidden bg-white", className)}>
      {/* Chrome */}
      <div className='h-9 bg-bg-2 border-b border-border flex items-center px-4 gap-2 shrink-0'>
        <div className='flex gap-1.5'>
          <div className='w-2.5 h-2.5 rounded-full bg-pink-2/60' />
          <div className='w-2.5 h-2.5 rounded-full bg-gold-2/60' />
          <div className='w-2.5 h-2.5 rounded-full bg-mint/60' />
        </div>
        <div className='flex-1 mx-3 h-5 rounded-md bg-bg-3 max-w-[200px]' />
      </div>
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   WIDE DASHBOARD (hero full-width)
───────────────────────────────────────────────────────── */
function WideProductMockup() {
  return (
    <ProductWindow>
      <div className='flex h-[440px]'>
        {/* Sidebar */}
        <div className='w-[60px] bg-navy flex flex-col items-center pt-5 gap-3 shrink-0'>
          <div className='w-9 h-9 rounded-xl bg-blue flex items-center justify-center mb-2'>
            <Building2 className='w-4 h-4 text-white' />
          </div>
          {[LayoutDashboard, BarChart3, Users, Globe, Bell, Zap, Shield].map((Icon, i) => (
            <div
              key={i}
              className={cn("w-9 h-9 rounded-xl flex items-center justify-center transition-colors", i === 0 ? "bg-white/20" : "bg-white/0")}
            >
              <Icon className='w-4 h-4 text-white/55' />
            </div>
          ))}
        </div>

        {/* Content */}
        <div className='flex-1 p-5 flex flex-col gap-4 bg-bg overflow-hidden'>
          {/* Header row */}
          <div className='flex items-center justify-between shrink-0'>
            <div>
              <div className='w-36 h-5 bg-text/10 rounded mb-1.5' />
              <div className='w-52 h-3.5 bg-text/6 rounded' />
            </div>
            <div className='flex gap-2'>
              <div className='h-8 w-28 rounded-lg bg-bg-2 border border-border' />
              <div className='h-8 w-28 rounded-lg bg-blue' />
            </div>
          </div>

          {/* Stats */}
          <div className='grid grid-cols-4 gap-3 shrink-0'>
            {[
              { label: "Occupied", value: "87%", w: "87%", from: "from-blue", to: "to-navy" },
              { label: "RevPAR", value: "₹4,280", w: "72%", from: "from-pink", to: "to-gold" },
              { label: "ADR", value: "₹5,100", w: "65%", from: "from-mint-2", to: "to-mint-accent" },
              { label: "Check-ins", value: "14", w: "58%", from: "from-blue-3", to: "to-blue" },
            ].map((s) => (
              <div key={s.label} className='bg-card rounded-xl p-3 border border-border'>
                <p className='text-[9px] text-text-4 uppercase tracking-widest'>{s.label}</p>
                <p className='text-[15px] font-bold text-text mt-0.5'>{s.value}</p>
                <div className='mt-2 h-1 bg-bg-3 rounded-full overflow-hidden'>
                  <div className={cn("h-full rounded-full bg-gradient-to-r", s.from, s.to)} style={{ width: s.w }} />
                </div>
              </div>
            ))}
          </div>

          {/* Main row */}
          <div className='flex gap-4 flex-1 min-h-0'>
            {/* Chart */}
            <div className='flex-1 bg-card rounded-xl border border-border p-4 flex flex-col'>
              <div className='flex items-center justify-between mb-3 shrink-0'>
                <p className='text-[10px] font-semibold text-text-3 uppercase tracking-wide'>Revenue — last 30 days</p>
                <div className='flex gap-1'>
                  {["7D", "1M", "3M", "1Y"].map((t, i) => (
                    <span key={t} className={cn("text-[8px] px-1.5 py-0.5 rounded font-semibold", i === 1 ? "bg-blue text-white" : "text-text-4")}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className='flex items-end gap-1 flex-1'>
                {[28, 44, 35, 58, 40, 70, 52, 80, 62, 57, 82, 70, 75, 90, 77, 94].map((h, i) => (
                  <div key={i} className='flex-1 rounded-t-sm bg-gradient-to-t from-blue/60 to-blue-3/30' style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>

            {/* Side panel */}
            <div className='w-56 flex flex-col gap-3 shrink-0'>
              <div className='flex-1 bg-card rounded-xl border border-border p-4'>
                <p className='text-[10px] font-semibold text-text-3 uppercase tracking-wide mb-3'>Today's Arrivals</p>
                <div className='flex flex-col gap-2.5'>
                  {[
                    { s: "bg-mint-bg text-mint-accent", l: "Arriving" },
                    { s: "bg-blue-4/60 text-blue", l: "Checked In" },
                    { s: "bg-gold-3 text-gold", l: "Checkout" },
                    { s: "bg-mint-bg text-mint-accent", l: "Arriving" },
                    { s: "bg-pink-3 text-pink", l: "Pending" },
                  ].map((row, i) => (
                    <div key={i} className='flex items-center gap-2'>
                      <div className='w-6 h-6 rounded-full bg-bg-3 shrink-0' />
                      <div className='flex-1 min-w-0'>
                        <div className='h-2.5 bg-bg-3 rounded mb-1' />
                        <div className='h-2 bg-bg-3/50 rounded w-3/4' />
                      </div>
                      <span className={cn("text-[7px] px-1.5 py-0.5 rounded-full font-bold shrink-0", row.s)}>{row.l}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className='bg-card rounded-xl border border-border p-3'>
                <p className='text-[10px] font-semibold text-text-3 uppercase tracking-wide mb-2'>Housekeeping</p>
                <div className='flex gap-0.5'>
                  {[...Array(18)].map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "flex-1 h-3.5 rounded-sm",
                        i < 10
                          ? "bg-mint-bg border border-mint/30"
                          : i < 14
                            ? "bg-gold-3 border border-gold-2/40"
                            : "bg-pink-3 border border-pink-2/40",
                      )}
                    />
                  ))}
                </div>
                <div className='flex gap-3 mt-1.5 text-[8px] text-text-4'>
                  <span>Clean 10</span>
                  <span>In prog. 4</span>
                  <span>Dirty 4</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProductWindow>
  );
}

/* ─────────────────────────────────────────────────────────
   REVENUE SCREENSHOT
───────────────────────────────────────────────────────── */
function RevenueScreenshot() {
  return (
    <ProductWindow>
      <div className='p-5 bg-bg h-[360px] flex flex-col gap-4'>
        {/* Header */}
        <div className='flex items-center justify-between shrink-0'>
          <div>
            <div className='w-40 h-5 bg-text/10 rounded mb-1.5' />
            <div className='w-56 h-3.5 bg-text/6 rounded' />
          </div>
          <div className='flex gap-2'>
            {["Daily", "Weekly", "Monthly"].map((t, i) => (
              <div
                key={t}
                className={cn(
                  "h-7 px-3 rounded-lg text-[10px] font-semibold flex items-center",
                  i === 1 ? "bg-blue text-white" : "bg-bg-2 border border-border text-text-3",
                )}
              >
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* Rate grid */}
        <div className='grid grid-cols-3 gap-3 shrink-0'>
          {[
            { label: "Best Available Rate", value: "₹6,200", change: "+8% vs last week", positive: true },
            { label: "Competitor Avg.", value: "₹5,850", change: "You're positioned well", positive: true },
            { label: "Forecast Demand", value: "High", change: "Next 7 days", positive: true },
          ].map((card) => (
            <div key={card.label} className='bg-card rounded-xl p-4 border border-border'>
              <p className='text-[10px] text-text-4 uppercase tracking-wider mb-1'>{card.label}</p>
              <p className='text-xl font-bold text-text'>{card.value}</p>
              <p className={cn("text-[11px] mt-1.5 font-medium", card.positive ? "text-mint-accent" : "text-pink")}>{card.change}</p>
            </div>
          ))}
        </div>

        {/* Pricing table */}
        <div className='flex-1 bg-card rounded-xl border border-border overflow-hidden'>
          <div className='px-4 py-2.5 border-b border-border bg-bg-2 flex gap-4 text-[9px] font-bold uppercase tracking-widest text-text-4'>
            <span className='w-24'>Room Type</span>
            <span className='flex-1'>Mon</span>
            <span className='flex-1'>Tue</span>
            <span className='flex-1'>Wed</span>
            <span className='flex-1'>Thu</span>
            <span className='flex-1'>Fri</span>
            <span className='flex-1'>Sat</span>
          </div>
          {["Deluxe Room", "Executive Suite", "Studio Apt"].map((room, ri) => (
            <div key={room} className='px-4 py-2.5 flex gap-4 items-center border-b border-border last:border-0 text-[11px]'>
              <span className='w-24 font-semibold text-text'>{room}</span>
              {[5200, 5400, 5800, 6200, 7500, 8900].map((price, pi) => (
                <span
                  key={pi}
                  className={cn(
                    "flex-1 font-semibold rounded-md px-1 py-0.5 text-center",
                    pi >= 4 ? "bg-pink-3 text-pink" : pi >= 2 ? "bg-gold-3 text-gold" : "bg-mint-bg text-mint-accent",
                  )}
                >
                  ₹{(price + ri * 400).toLocaleString()}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </ProductWindow>
  );
}

/* ─────────────────────────────────────────────────────────
   GUEST EXPERIENCE SCREENSHOT
───────────────────────────────────────────────────────── */
function GuestScreenshot() {
  const timeline = [
    { label: "Booking confirmed", done: true },
    { label: "Pre-arrival email sent", done: true },
    { label: "Digital check-in", active: true },
    { label: "Room assigned: 304", active: true },
    { label: "In-stay services", done: false },
    { label: "Checkout & invoice", done: false },
  ];
  return (
    <ProductWindow>
      <div className='p-5 bg-bg h-[360px] flex gap-4'>
        {/* Left — guest profile */}
        <div className='w-52 flex flex-col gap-3 shrink-0'>
          <div className='bg-card rounded-xl border border-border p-4'>
            <div className='flex items-center gap-3 mb-3'>
              <div className='w-10 h-10 rounded-full bg-gradient-to-br from-blue-4 to-navy flex items-center justify-center text-white font-bold text-sm shrink-0'>
                AK
              </div>
              <div>
                <div className='w-24 h-3.5 bg-text/10 rounded mb-1.5' />
                <div className='w-16 h-2.5 bg-text/6 rounded' />
              </div>
            </div>
            <div className='space-y-2'>
              {[
                { icon: Calendar, label: "Check-in: Today" },
                { icon: Key, label: "Room 304 · 3 nights" },
                { icon: Star, label: "Gold member · 2,400 pts" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className='flex items-center gap-2 text-[11px] text-text-3'>
                  <Icon className='w-3.5 h-3.5 text-text-4 shrink-0' />
                  {label}
                </div>
              ))}
            </div>
          </div>
          {/* Upsell */}
          <div className='bg-blue rounded-xl p-3'>
            <p className='text-[9px] font-bold text-white/70 uppercase tracking-wider mb-1'>Upsell offer</p>
            <p className='text-[12px] font-semibold text-white'>Late checkout for ₹800</p>
            <div className='flex gap-2 mt-2'>
              <div className='flex-1 h-6 rounded bg-white text-[9px] font-bold text-blue flex items-center justify-center'>Accept</div>
              <div className='flex-1 h-6 rounded bg-white/20 text-[9px] text-white flex items-center justify-center'>Decline</div>
            </div>
          </div>
        </div>

        {/* Right — journey timeline */}
        <div className='flex-1 bg-card rounded-xl border border-border p-4'>
          <p className='text-[10px] font-semibold text-text-3 uppercase tracking-wide mb-4'>Guest Journey</p>
          <div className='flex flex-col gap-0'>
            {timeline.map((step, i) => (
              <div key={i} className='flex items-center gap-3 relative'>
                <div
                  className={cn(
                    "w-5 h-5 rounded-full flex items-center justify-center shrink-0 z-10",
                    step.done ? "bg-mint-bg border border-mint" : step.active ? "bg-blue" : "bg-bg-3 border border-border",
                  )}
                >
                  {step.done && <Check className='w-3 h-3 text-mint-accent' strokeWidth={3} />}
                  {step.active && <div className='w-2 h-2 rounded-full bg-white' />}
                </div>
                {i < timeline.length - 1 && <div className={cn("absolute left-[9px] top-5 w-px h-5", step.done ? "bg-mint/40" : "bg-border")} />}
                <p
                  className={cn(
                    "text-[12px] py-2.5",
                    step.done ? "text-text-3 line-through" : step.active ? "text-text font-semibold" : "text-text-4",
                  )}
                >
                  {step.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ProductWindow>
  );
}

/* ─────────────────────────────────────────────────────────
   1. HERO — centered with wide mockup below
───────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className='relative overflow-hidden bg-bg bg-section-pattern'>
      <div className='absolute inset-0 bg-glow-blue pointer-events-none' />
      <div className='absolute inset-0 bg-glow-pink pointer-events-none' />

      <Container size='xl'>
        {/* Centered text */}
        <div className='relative pt-20 md:pt-28 pb-14 flex flex-col items-center text-center gap-7'>
          <Badge variant='blue' dot size='md'>
            The Hospitality Growth Platform
          </Badge>

          <h1 className='font-display font-bold text-display-xl text-text leading-[1.04] tracking-tight max-w-4xl'>
            The operating system for <GradientText variant='blue'>modern hotels.</GradientText>
          </h1>

          <p className='text-text-3 text-lg leading-relaxed max-w-2xl'>
            One platform to manage every reservation, drive direct revenue, automate operations, and deliver a guest experience your competitors can't
            match.
          </p>

          <div className='flex flex-wrap items-center justify-center gap-3'>
            <Button variant='primary' size='lg' href='/contact'>
              Book a Demo <ArrowRight className='w-4 h-4' />
            </Button>
            <Button variant='ghost' size='lg' href='/platform'>
              Explore the Platform
            </Button>
          </div>

          <p className='text-xs text-text-4 flex items-center gap-2'>
            <CheckCircle2 className='w-3.5 h-3.5 text-mint-accent' />
            No setup fees &nbsp;·&nbsp;
            <CheckCircle2 className='w-3.5 h-3.5 text-mint-accent' />
            Go live on Day 1 &nbsp;·&nbsp;
            <CheckCircle2 className='w-3.5 h-3.5 text-mint-accent' />
            Unlimited properties
          </p>
        </div>

        {/* Wide product mockup */}
        <div className='relative pb-0 -mb-px'>
          <div className='absolute inset-x-0 -top-8 h-8 bg-gradient-to-b from-transparent to-white/0 pointer-events-none' />
          <WideProductMockup />
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   2. OPERATOR TRUST STRIP
───────────────────────────────────────────────────────── */
function TrustStrip() {
  const types = ["Independent Hotels", "Hotel Groups", "Serviced Apartments", "Resorts", "Franchise Chains", "HMCs"];
  return (
    <div className='bg-bg-2 border-y border-border py-5'>
      <Container size='xl'>
        <div className='flex flex-wrap items-center justify-center gap-3 md:gap-6'>
          <span className='text-[11px] font-bold text-text-4 uppercase tracking-widest shrink-0'>Built for:</span>
          {types.map((t) => (
            <span
              key={t}
              className='inline-flex items-center gap-1.5 text-sm font-medium text-text-3 bg-card border border-border rounded-full px-4 py-1.5'
            >
              {t}
            </span>
          ))}
        </div>
      </Container>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   3. REPLACE YOUR STACK
───────────────────────────────────────────────────────── */
function ReplaceStack() {
  const old = [
    { icon: Building2, name: "PMS Vendor", cost: "$420/mo" },
    { icon: Signal, name: "Channel Manager", cost: "$180/mo" },
    { icon: TrendingUp, name: "Revenue Tool", cost: "$350/mo" },
    { icon: Globe, name: "Website / CMS", cost: "$250/mo" },
    { icon: BarChart3, name: "Analytics Platform", cost: "$200/mo" },
    { icon: Users, name: "CRM Tool", cost: "$280/mo" },
  ];

  const included = [
    "PMS & Front Office",
    "Channel Manager",
    "Revenue Management",
    "Website + Booking Engine",
    "Analytics & BI",
    "CRM & Marketing",
    "Guest Experience",
    "F&B POS",
    "Owner Portal",
    "Multi-Brand Engine",
  ];

  return (
    <section className='py-20 md:py-28'>
      <Container size='xl'>
        <div className='text-center mb-14'>
          <SectionLabel className='mb-3'>The old way vs. the StayStack way</SectionLabel>
          <h2 className='font-display font-bold text-display-md text-text tracking-tight'>
            Stop managing 7 apps. <GradientText variant='blue'>Start using one.</GradientText>
          </h2>
          <p className='text-text-3 text-base mt-4 max-w-xl mx-auto leading-relaxed'>
            Most hotel operators cobble together a fragmented stack of disconnected vendors. StayStack replaces all of it.
          </p>
        </div>

        <div className='grid lg:grid-cols-2 gap-6 items-stretch'>
          {/* Before */}
          <div className='relative rounded-2xl border border-border bg-bg-2 p-8'>
            <div className='flex items-center gap-3 mb-6'>
              <div className='w-7 h-7 rounded-full bg-pink-3 border border-pink-2/40 flex items-center justify-center shrink-0'>
                <span className='text-pink text-sm font-bold leading-none'>×</span>
              </div>
              <p className='font-display font-semibold text-text'>Your current stack</p>
            </div>
            <div className='grid grid-cols-2 gap-3 mb-6'>
              {old.map(({ icon: Icon, name, cost }) => (
                <div key={name} className='flex items-center gap-3 p-3 bg-card rounded-xl border border-border'>
                  <div className='w-8 h-8 rounded-lg bg-bg-2 flex items-center justify-center shrink-0'>
                    <Icon className='w-4 h-4 text-text-3' />
                  </div>
                  <div className='min-w-0'>
                    <p className='text-xs font-semibold text-text leading-tight'>{name}</p>
                    <p className='text-[11px] text-text-4'>{cost}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className='border-t border-border pt-4 flex items-center justify-between'>
              <div className='text-sm text-text-3'>
                <span className='font-bold text-text'>~$1,680/mo</span> across 6 vendors
              </div>
              <div className='text-xs text-pink font-semibold'>6 contracts · 6 support teams</div>
            </div>
          </div>

          {/* After */}
          <div className='relative rounded-2xl border-2 border-blue/30 bg-gradient-to-br from-blue-4/20 to-bg-3 p-8'>
            <div className='flex items-center gap-3 mb-6'>
              <div className='w-7 h-7 rounded-full bg-mint-bg border border-mint flex items-center justify-center shrink-0'>
                <Check className='w-3.5 h-3.5 text-mint-accent' strokeWidth={3} />
              </div>
              <p className='font-display font-semibold text-text'>With StayStack</p>
            </div>
            <div className='flex flex-col gap-2 mb-6'>
              {included.map((f) => (
                <div key={f} className='flex items-center gap-2.5 text-sm text-text-2'>
                  <Check className='w-3.5 h-3.5 text-mint-accent shrink-0' strokeWidth={2.5} />
                  {f}
                </div>
              ))}
            </div>
            <div className='border-t border-blue/20 pt-4 flex items-center justify-between'>
              <div className='text-sm text-text-3'>
                <span className='font-bold text-text'>One subscription</span>
              </div>
              <div className='text-xs text-mint-accent font-semibold'>1 login · 1 invoice · 1 team</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   4. FEATURE SPOTLIGHT — Revenue Intelligence
───────────────────────────────────────────────────────── */
function RevenueSpotlight() {
  const features = [
    { icon: TrendingUp, text: "AI-powered dynamic pricing based on demand, comp rates & seasonality" },
    { icon: LineChart, text: "Demand forecasting up to 365 days out with scenario modeling" },
    { icon: Signal, text: "Competitor rate intelligence updated in real-time" },
    { icon: RefreshCw, text: "Automated rate pushes to all OTAs with one click" },
  ];
  return (
    <section className='py-20 md:py-28 bg-bg-2'>
      <Container size='xl'>
        <div className='grid lg:grid-cols-2 gap-14 items-center'>
          {/* Left */}
          <div className='flex flex-col gap-6'>
            <SectionLabel>Revenue Management</SectionLabel>
            <h2 className='font-display font-bold text-display-md text-text tracking-tight leading-tight'>
              Stop guessing. <GradientText variant='blue'>Start earning more.</GradientText>
            </h2>
            <p className='text-text-3 text-[15px] leading-relaxed'>
              StayStack's built-in Revenue Management System gives every hotel access to AI-driven pricing intelligence that was once only available
              to large chains with dedicated revenue managers.
            </p>
            <ul className='flex flex-col gap-4'>
              {features.map(({ icon: Icon, text }) => (
                <li key={text} className='flex items-start gap-3'>
                  <div className='w-8 h-8 rounded-lg bg-blue-4/40 flex items-center justify-center shrink-0 mt-0.5'>
                    <Icon className='w-4 h-4 text-blue' />
                  </div>
                  <span className='text-[14px] text-text-2 leading-relaxed'>{text}</span>
                </li>
              ))}
            </ul>
            <div>
              <Button variant='primary' href='/platform/revenue-management' className='mt-2'>
                Explore Revenue Management <ArrowRight className='w-4 h-4' />
              </Button>
            </div>
          </div>

          {/* Right */}
          <RevenueScreenshot />
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   5. FEATURE SPOTLIGHT — Guest Experience
───────────────────────────────────────────────────────── */
function GuestSpotlight() {
  const features = [
    { icon: Smartphone, text: "Digital pre-check-in with KYC verification before arrival" },
    { icon: MessageSquare, text: "Automated WhatsApp & email touchpoints throughout the stay" },
    { icon: Star, text: "Built-in loyalty engine with points, tiers & upgrade offers" },
    { icon: CreditCard, text: "Express checkout with automated invoice delivery" },
  ];
  return (
    <section className='py-20 md:py-28'>
      <Container size='xl'>
        <div className='grid lg:grid-cols-2 gap-14 items-center'>
          {/* Left — screenshot */}
          <GuestScreenshot />

          {/* Right */}
          <div className='flex flex-col gap-6'>
            <SectionLabel>Guest Experience</SectionLabel>
            <h2 className='font-display font-bold text-display-md text-text tracking-tight leading-tight'>
              Every guest touchpoint, <GradientText variant='pink'>perfectly timed.</GradientText>
            </h2>
            <p className='text-text-3 text-[15px] leading-relaxed'>
              From the moment a reservation is confirmed to the post-stay review request, StayStack automates every touchpoint so your team can focus
              on delivering exceptional hospitality — not managing software.
            </p>
            <ul className='flex flex-col gap-4'>
              {features.map(({ icon: Icon, text }) => (
                <li key={text} className='flex items-start gap-3'>
                  <div className='w-8 h-8 rounded-lg bg-pink-3/60 flex items-center justify-center shrink-0 mt-0.5'>
                    <Icon className='w-4 h-4 text-pink' />
                  </div>
                  <span className='text-[14px] text-text-2 leading-relaxed'>{text}</span>
                </li>
              ))}
            </ul>
            <div>
              <Button variant='primary' href='/platform/guest-experience' className='mt-2'>
                Explore Guest Experience <ArrowRight className='w-4 h-4' />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   6. DARK IMPACT STATS
───────────────────────────────────────────────────────── */
function ImpactStats() {
  const stats = [
    { value: "Day 1", label: "Go live with a branded booking portal on your first day" },
    { value: "100%", label: "Complete white-labeling — your brand on every touchpoint" },
    { value: "5–7×", label: "Tools consolidated into a single hospitality platform" },
    { value: "∞", label: "Scale to unlimited properties, brands & team members" },
  ];
  return (
    <section className='bg-navy py-20 md:py-28 relative overflow-hidden'>
      <div className='absolute inset-0 bg-section-pattern opacity-10' />
      <div
        className='absolute inset-0'
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,123,255,0.15) 0%, transparent 70%)",
        }}
      />
      <Container size='xl'>
        <div className='relative grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden'>
          {stats.map((s, i) => (
            <div key={i} className='flex flex-col items-center justify-center text-center py-14 px-8 bg-navy gap-4'>
              <p className='font-display font-bold text-display-md text-white leading-none'>{s.value}</p>
              <p className='text-white/50 text-sm leading-relaxed max-w-[180px]'>{s.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   7. GUEST JOURNEY TIMELINE
───────────────────────────────────────────────────────── */
function GuestJourney() {
  const steps = [
    {
      icon: Calendar,
      label: "Pre-arrival",
      items: ["Booking confirmation", "Upsell email", "Digital check-in form", "KYC verification"],
    },
    {
      icon: Key,
      label: "Arrival",
      items: ["QR-based check-in", "Room assignment", "Welcome WhatsApp", "Digital room key"],
    },
    {
      icon: Bell,
      label: "In-stay",
      items: ["Service requests", "F&B ordering via QR", "Housekeeping triggers", "Upsell offers"],
    },
    {
      icon: CreditCard,
      label: "Departure",
      items: ["Express checkout", "Auto invoice", "Loyalty points credited", "Feedback request"],
    },
    {
      icon: Star,
      label: "Post-stay",
      items: ["Review nudge", "Re-engagement email", "Loyalty tier update", "Referral incentive"],
    },
  ];
  return (
    <section className='py-20 md:py-28 bg-bg-2'>
      <Container size='xl'>
        <div className='text-center mb-14'>
          <SectionLabel className='mb-3'>Guest Journey</SectionLabel>
          <h2 className='font-display font-bold text-display-md text-text tracking-tight'>One guest. One seamless experience.</h2>
          <p className='text-text-3 text-base mt-4 max-w-xl mx-auto leading-relaxed'>
            StayStack automates every stage of the guest lifecycle so nothing slips through the cracks.
          </p>
        </div>

        {/* Timeline */}
        <div className='grid grid-cols-1 md:grid-cols-5 gap-px bg-border rounded-2xl overflow-hidden'>
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className='bg-card p-6 flex flex-col gap-4'>
                <div className='flex items-center gap-3'>
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                      i === 0 ? "bg-blue-4/40" : i === 1 ? "bg-mint-bg" : i === 2 ? "bg-gold-3/60" : i === 3 ? "bg-pink-3/60" : "bg-bg-3",
                    )}
                  >
                    <Icon
                      className={cn(
                        "w-5 h-5",
                        i === 0 ? "text-blue" : i === 1 ? "text-mint-accent" : i === 2 ? "text-gold" : i === 3 ? "text-pink" : "text-navy",
                      )}
                    />
                  </div>
                  <div>
                    <p className='text-[10px] font-bold text-text-4 uppercase tracking-widest'>Step {i + 1}</p>
                    <p className='font-display font-semibold text-text text-[14px]'>{step.label}</p>
                  </div>
                </div>
                <ul className='flex flex-col gap-2'>
                  {step.items.map((item) => (
                    <li key={item} className='flex items-center gap-2 text-[12px] text-text-3'>
                      <Check className='w-3 h-3 text-mint-accent shrink-0' strokeWidth={2.5} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   8. TESTIMONIALS
───────────────────────────────────────────────────────── */
function Testimonials() {
  const testimonials = [
    {
      quote:
        "StayStack replaced our entire fragmented tech stack. We went from six different tools and logins to a single dashboard our team actually enjoys using. The revenue management module alone paid for the platform within the first quarter.",
      name: "Rajesh Kumar",
      title: "General Manager",
      property: "The Grand Meridian, New Delhi",
      type: "Luxury Hotel · 120 Rooms",
      imgLabel: "Lobby — The Grand Meridian",
    },
    {
      quote:
        "We launched a direct booking portal within hours of going live. Our OTA commission spend dropped significantly in the first 90 days. The multi-property analytics dashboard gives our ownership team real-time visibility we never had before.",
      name: "Priya Sharma",
      title: "Revenue Manager",
      property: "Skyline Serviced Residences",
      type: "Serviced Apartments · 3 Properties",
      imgLabel: "Reception — Skyline Residences",
    },
  ];

  return (
    <section className='py-20 md:py-28'>
      <Container size='xl'>
        <div className='text-center mb-14'>
          <SectionLabel className='mb-3'>Customer Stories</SectionLabel>
          <h2 className='font-display font-bold text-display-md text-text tracking-tight'>Operators who made the switch.</h2>
        </div>

        <div className='grid md:grid-cols-2 gap-6'>
          {testimonials.map((t) => (
            <div key={t.name} className='flex flex-col rounded-2xl border border-border overflow-hidden bg-card'>
              {/* Hotel photo */}
              <HotelImg label={t.imgLabel} aspect='aspect-[16/7]' className='rounded-none' />

              {/* Content */}
              <div className='p-7 flex flex-col gap-5 flex-1'>
                {/* Stars */}
                <div className='flex gap-1'>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className='w-4 h-4 text-gold fill-gold' />
                  ))}
                </div>

                <blockquote className='text-[15px] text-text-2 leading-relaxed'>&ldquo;{t.quote}&rdquo;</blockquote>

                <div className='flex items-center gap-3 pt-3 border-t border-border mt-auto'>
                  <div className='w-10 h-10 rounded-full bg-gradient-to-br from-blue-4 to-navy flex items-center justify-center text-white font-bold text-sm shrink-0'>
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className='font-semibold text-text text-sm'>{t.name}</p>
                    <p className='text-xs text-text-3'>
                      {t.title} · {t.property}
                    </p>
                  </div>
                  <Badge variant='muted' size='sm' className='ml-auto shrink-0'>
                    {t.type}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   9. INTEGRATIONS
───────────────────────────────────────────────────────── */
function Integrations() {
  const channels = [
    "Booking.com",
    "Expedia",
    "Airbnb",
    "Agoda",
    "MakeMyTrip",
    "Cleartrip",
    "Goibibo",
    "TripAdvisor",
    "Hotelbeds",
    "Yatra",
    "EaseMyTrip",
    "Google Hotels",
    "Via.com",
    "TBO Holidays",
    "Thomas Cook",
    "Wego",
    "Musafir",
    "iXiGo",
    "HRS",
    "Hostelworld",
  ];
  const tools = [
    { icon: MessageSquare, name: "WhatsApp Business" },
    { icon: CreditCard, name: "Razorpay" },
    { icon: CreditCard, name: "Stripe" },
    { icon: BarChart3, name: "Google Analytics" },
    { icon: Briefcase, name: "Tally / Zoho Books" },
    { icon: Shield, name: "Aadhaar KYC API" },
  ];

  return (
    <section className='py-20 md:py-28 bg-bg-2'>
      <Container size='xl'>
        <div className='text-center mb-14'>
          <SectionLabel className='mb-3'>Integrations</SectionLabel>
          <h2 className='font-display font-bold text-display-md text-text tracking-tight'>
            Connects with everything <GradientText variant='blue'>you already use.</GradientText>
          </h2>
          <p className='text-text-3 text-base mt-4 max-w-xl mx-auto leading-relaxed'>
            StayStack syncs with 100+ OTAs, payment gateways, and business tools in real-time.
          </p>
        </div>

        {/* OTA channels */}
        <div className='mb-4'>
          <p className='text-[11px] font-bold uppercase tracking-widest text-text-4 mb-4 text-center'>OTA & Distribution Channels</p>
          <div className='flex flex-wrap justify-center gap-2.5'>
            {channels.map((c) => (
              <span
                key={c}
                className='inline-flex items-center px-4 py-2 rounded-xl bg-card border border-border text-sm font-medium text-text-2 hover:border-border-2 hover:shadow-sm transition-all'
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className='mt-10'>
          <p className='text-[11px] font-bold uppercase tracking-widest text-text-4 mb-4 text-center'>Business Tools & Payments</p>
          <div className='flex flex-wrap justify-center gap-3'>
            {tools.map(({ icon: Icon, name }) => (
              <div
                key={name}
                className='flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-card border border-border hover:border-border-2 transition-all'
              >
                <div className='w-7 h-7 rounded-lg bg-blue-4/40 flex items-center justify-center shrink-0'>
                  <Icon className='w-3.5 h-3.5 text-blue' />
                </div>
                <span className='text-sm font-semibold text-text'>{name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className='text-center mt-10'>
          <Link href='/platform' className='inline-flex items-center gap-1.5 text-sm font-semibold text-blue hover:text-blue-2 transition-colors'>
            View all integrations <ArrowRight className='w-4 h-4' />
          </Link>
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   10. FINAL CTA — navy gradient
───────────────────────────────────────────────────────── */
function FinalCTA() {
  return (
    <section className='relative overflow-hidden bg-navy py-24 md:py-32'>
      <div className='absolute inset-0 bg-section-pattern opacity-10' />
      <div
        className='absolute inset-0'
        style={{
          background: "radial-gradient(ellipse 70% 80% at 50% 50%, rgba(0,123,255,0.18) 0%, transparent 70%)",
        }}
      />

      <Container size='md'>
        <div className='relative text-center flex flex-col items-center gap-7'>
          <Badge variant='blue' dot>
            Ready to make the switch?
          </Badge>

          <h2 className='font-display font-bold text-display-md text-white leading-tight tracking-tight max-w-2xl'>
            See StayStack running your hotel — live, in 30 minutes.
          </h2>

          <p className='text-white/55 text-[15px] leading-relaxed max-w-lg'>
            Book a personalised demo with our team. We&apos;ll show you exactly how StayStack works for your property type and answer every question
            you have.
          </p>

          <div className='flex flex-wrap justify-center gap-3 mt-2'>
            <Button variant='gold' size='lg' href='/contact'>
              Book a Demo <ArrowRight className='w-4 h-4' />
            </Button>
            <Link
              href='/pricing'
              className='inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold text-white/80 hover:text-white border border-white/20 hover:border-white/40 rounded-xl transition-all'
            >
              View Pricing
            </Link>
          </div>

          <div className='flex flex-wrap justify-center gap-6 text-xs text-white/35 pt-2'>
            <span className='flex items-center gap-1.5'>
              <CheckCircle2 className='w-3.5 h-3.5 text-white/30' /> No setup fees
            </span>
            <span className='flex items-center gap-1.5'>
              <CheckCircle2 className='w-3.5 h-3.5 text-white/30' /> Go live on Day 1
            </span>
            <span className='flex items-center gap-1.5'>
              <CheckCircle2 className='w-3.5 h-3.5 text-white/30' /> Dedicated onboarding support
            </span>
          </div>

          <div className='pt-4 border-t border-white/10 flex flex-wrap justify-center gap-6 text-sm text-white/40'>
            <a href='tel:+919717990390' className='hover:text-white/70 transition-colors'>
              +91 97179 90390
            </a>
            <span>·</span>
            <a href='mailto:ping@encrobytes.com' className='hover:text-white/70 transition-colors'>
              ping@encrobytes.com
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   PAGE EXPORT
───────────────────────────────────────────────────────── */
export default function HomePageV2() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ReplaceStack />
      <RevenueSpotlight />
      <GuestSpotlight />
      <ImpactStats />
      <GuestJourney />
      <Testimonials />
      <Integrations />
      {/* <FinalCTA /> */}
    </>
  );
}
