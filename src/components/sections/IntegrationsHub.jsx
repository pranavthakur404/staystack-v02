"use client";

import { useRef, useState } from "react";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";
import { motion, useInView } from "framer-motion";

const EASE = [0.21, 0.47, 0.32, 0.98];

const CATEGORIES = [
  {
    name: "OTAs & Distribution",
    count: 42,
    items: [
      "Booking.com",
      "Expedia",
      "Airbnb",
      "Agoda",
      "MakeMyTrip",
      "Google Hotels",
      "Hotelbeds",
      "+35 more",
    ],
  },
  {
    name: "Payments & Billing",
    count: 18,
    items: ["Stripe", "Razorpay", "Adyen", "PayU", "CCAvenue", "Tally", "+12 more"],
  },
  {
    name: "Marketing & CRM",
    count: 24,
    items: [
      "WhatsApp Business",
      "Mailchimp",
      "HubSpot",
      "Meta Ads",
      "Google Ads",
      "+19 more",
    ],
  },
  {
    name: "Operations & F&B",
    count: 16,
    items: ["QuickBooks", "Xero", "Zoho", "Slack", "Zapier", "+11 more"],
  },
];

const ORBIT_1 = [
  { name: "Booking.com", domain: "booking.com" },
  { name: "Expedia",     domain: "expedia.com" },
  { name: "Airbnb",      domain: "airbnb.com" },
  { name: "Agoda",       domain: "agoda.com" },
  { name: "MakeMyTrip",  domain: "makemytrip.com" },
  { name: "Google",      domain: "google.com" },
];

const ORBIT_2 = [
  { name: "Stripe",     domain: "stripe.com" },
  { name: "Razorpay",   domain: "razorpay.com" },
  { name: "Tally",      domain: "tallysolutions.com" },
  { name: "Zoho",       domain: "zoho.com" },
  { name: "WhatsApp",   domain: "whatsapp.com" },
  { name: "Mailchimp",  domain: "mailchimp.com" },
  { name: "QuickBooks", domain: "quickbooks.intuit.com" },
  { name: "Meta",       domain: "meta.com" },
];

/* Logo tile — Google favicon service at sz=128 for crisp rendering, letter fallback */
function LogoNode({ domain, name, size = "md" }) {
  const [err, setErr] = useState(false);
  const base = size === "md"
    ? "w-11 h-11 rounded-xl p-1.5 bg-white border border-border shadow-md"
    : "w-9 h-9 rounded-lg p-1 bg-white border border-border shadow-sm";

  return (
    <div className="relative group/logo">
      <div className={`${base} flex items-center justify-center overflow-hidden`}>
        {!err ? (
          <img
            src={`https://www.google.com/s2/favicons?sz=128&domain_url=https://${domain}`}
            alt={name}
            width={48}
            height={48}
            className="w-full h-full object-contain"
            onError={() => setErr(true)}
          />
        ) : (
          <span className="text-[11px] font-bold text-text-2 leading-none select-none">
            {name[0]}
          </span>
        )}
      </div>
      {/* Hover tooltip */}
      <div className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-navy px-2 py-1 text-[10px] font-semibold text-white opacity-0 group-hover/logo:opacity-100 transition-opacity duration-150 shadow-md z-50">
        {name}
      </div>
    </div>
  );
}

function HubDiagram() {
  const size   = 460;
  const cx     = size / 2;
  const cy     = size / 2;
  const r1     = 115;
  const r2     = 198;
  const rCenter = 52; // half of 104px center node

  /* Cartesian position for node i of n on radius r */
  const pt = (i, n, r) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
  };

  /* % position for the animated orbit containers */
  const pct = (i, n, r) => {
    const { x, y } = pt(i, n, r);
    return { x: (x / size) * 100, y: (y / size) * 100 };
  };

  return (
    <div
      className="relative mx-auto select-none"
      style={{ width: size, maxWidth: "100%", height: "auto", aspectRatio: "1 / 1" }}
    >
      {/* ── Static SVG layer: orbit rings + connector spokes ── */}
      <svg
        className="absolute inset-0 pointer-events-none"
        width="100%"
        height="100%"
        viewBox={`0 0 ${size} ${size}`}
      >
        <defs>
          {/* Gradient that fades from center outward for spoke lines */}
          <linearGradient id="spoke-grad-1" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="rgba(0,123,255,0.0)" />
            <stop offset="30%"  stopColor="rgba(0,123,255,0.35)" />
            <stop offset="100%" stopColor="rgba(0,123,255,0.08)" />
          </linearGradient>
          <linearGradient id="spoke-grad-2" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="rgba(0,123,255,0.0)" />
            <stop offset="25%"  stopColor="rgba(0,123,255,0.22)" />
            <stop offset="100%" stopColor="rgba(0,123,255,0.05)" />
          </linearGradient>
        </defs>

        {/* Orbit ring 1 */}
        <circle cx={cx} cy={cy} r={r1} fill="none" stroke="rgba(18,62,134,0.12)" strokeWidth="1" />
        {/* Orbit ring 2 */}
        <circle cx={cx} cy={cy} r={r2} fill="none" stroke="rgba(18,62,134,0.18)" strokeWidth="1" strokeDasharray="3 5" />

        {/* Inner spoke lines — center node edge → orbit 1 nodes (initial positions) */}
        {ORBIT_1.map((_, i) => {
          const { x, y } = pt(i, ORBIT_1.length, r1);
          // Line from center-node edge toward orbit node
          const dx = x - cx;
          const dy = y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const ux = dx / dist;
          const uy = dy / dist;
          return (
            <line
              key={`s1-${i}`}
              x1={cx + ux * rCenter}
              y1={cy + uy * rCenter}
              x2={x}
              y2={y}
              stroke="rgba(0,123,255,0.30)"
              strokeWidth="1"
            />
          );
        })}

        {/* Outer spoke lines — orbit 1 nodes → orbit 2 nodes (nearest pair) */}
        {ORBIT_2.map((_, i) => {
          const { x, y } = pt(i, ORBIT_2.length, r2);
          const dx = x - cx;
          const dy = y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const ux = dx / dist;
          const uy = dy / dist;
          return (
            <line
              key={`s2-${i}`}
              x1={cx + ux * rCenter}
              y1={cy + uy * rCenter}
              x2={x}
              y2={y}
              stroke="rgba(0,123,255,0.28)"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
          );
        })}

        {/* Accent dots on orbit 1 ring at initial node positions */}
        {ORBIT_1.map((_, i) => {
          const { x, y } = pt(i, ORBIT_1.length, r1);
          return <circle key={`d1-${i}`} cx={x} cy={y} r="2.5" fill="rgba(0,123,255,0.20)" />;
        })}
      </svg>

      {/* ── Inner orbit — clockwise 30 s ── */}
      <motion.div
        className="absolute inset-0"
        style={{ willChange: "transform" }}
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {ORBIT_1.map((item, i) => {
          const { x, y } = pct(i, ORBIT_1.length, r1);
          return (
            <div
              key={item.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              {/* Counter-rotate so each logo stays upright */}
              <motion.div
                style={{ willChange: "transform" }}
                initial={{ rotate: 0 }}
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <LogoNode domain={item.domain} name={item.name} size="md" />
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      {/* ── Outer orbit — counter-clockwise 50 s ── */}
      <motion.div
        className="absolute inset-0"
        style={{ willChange: "transform" }}
        initial={{ rotate: 0 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      >
        {ORBIT_2.map((item, i) => {
          const { x, y } = pct(i, ORBIT_2.length, r2);
          return (
            <div
              key={item.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <motion.div
                style={{ willChange: "transform" }}
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
              >
                <LogoNode domain={item.domain} name={item.name} size="sm" />
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      {/* ── Center node ── */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        style={{ width: 130, height: 130 }}
      >
        {/* Pulsing accent ring */}
        <motion.span
          className="absolute inset-0 rounded-full bg-blue/10"
          animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative w-26 h-26 rounded-full bg-white flex items-center justify-center shadow-xl shadow-navy/20 border border-border z-10 p-3">
          <img
            src="/stayStack-transparent.fe144ec2.png"
            alt="StayStack"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export default function IntegrationsHub() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-20 md:py-28 bg-bg border-b border-border"
    >
      <Container size="xl">
        {/* Editorial intro */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16 mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <div>
            <SectionLabel className="mb-3">Integrations</SectionLabel>
            <h2 className="font-display font-bold text-display-md text-text tracking-tight leading-[1.05]">
              The hub
              <br />
              <GradientText variant="blue">of your stack.</GradientText>
            </h2>
          </div>
          <p className="text-[17px] text-text-2 leading-relaxed max-w-140 self-end">
            StayStack sits at the centre of everything you already use —
            distribution channels, payments, marketing, and back-office.{" "}
            <span className="text-text">100+ integrations</span>, synced in
            real-time.
          </p>
        </motion.div>

        {/* Diagram + categories */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            className="w-full max-w-90 mx-auto lg:max-w-none"
          >
            <HubDiagram />
          </motion.div>

          <motion.div
            className="flex flex-col gap-3"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
          >
            {CATEGORIES.map((c) => (
              <div
                key={c.name}
                className="group rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:border-border-2 hover:shadow-[0_8px_24px_rgba(18,62,134,0.08)]"
              >
                <div className="flex items-baseline justify-between gap-4 mb-2.5">
                  <p className="font-display font-semibold text-text text-[15px]">
                    {c.name}
                  </p>
                  <p className="font-mono text-[11px] font-bold text-blue">
                    {c.count} live
                  </p>
                </div>
                <p className="text-[13px] text-text-3 leading-relaxed">
                  {c.items.join(" · ")}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
