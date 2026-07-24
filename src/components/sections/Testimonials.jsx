"use client";

import { useRef } from "react";
import { Star, ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Badge from "@/components/ui/Badge";
import GradientText from "@/components/ui/GradientText";
import { motion, useInView } from "framer-motion";

const EASE = [0.21, 0.47, 0.32, 0.98];


const HERO_CASE = {
  quote:
    "StayStack replaced our entire fragmented tech stack. We went from six different tools and logins to a single dashboard our team actually enjoys using. The revenue management module alone paid for itself in the first quarter.",
  name: "Rajesh Kumar",
  title: "General Manager",
  property: "The Grand Meridian, New Delhi",
  type: "Luxury Hotel · 120 Rooms",
  imgLabel: "Lobby — The Grand Meridian",
  stats: [
    { v: "+18%", k: "RevPAR", d: "Quarter-on-quarter, first 90 days" },
    { v: "-34%", k: "OTA commission", d: "Shift to branded direct channel" },
    { v: "Day 1", k: "Go-live", d: "Booking portal online at signing" },
  ],
};

const SECONDARY = [
  {
    quote:
      "Launched a direct booking portal within hours of going live. OTA commission dropped significantly in the first 90 days.",
    name: "Priya Sharma",
    title: "Revenue Manager",
    property: "Skyline Serviced Residences",
    type: "3 Properties",
  },
  {
    quote:
      "The multi-property analytics dashboard gives ownership real-time visibility we never had before. No more Monday-morning spreadsheet exports.",
    name: "Arjun Mehta",
    title: "Director of Operations",
    property: "Meridian Hotels Group",
    type: "11 Properties",
  },
  {
    quote:
      "Migration was painless — our old PMS data was imported in a weekend and the team was fully trained in two days.",
    name: "Sana Desai",
    title: "General Manager",
    property: "Boutique Hostel Co.",
    type: "Independent · 40 Rooms",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className='py-20 md:py-28 bg-bg'>
      <Container size='xl'>
        {/* Header */}
        <motion.div
          className='flex flex-wrap items-end justify-between gap-6 mb-12'
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div>
            <SectionLabel className='mb-3'>Customer stories</SectionLabel>
            <h2 className='font-display font-bold text-display-md text-text tracking-tight leading-[1.05] max-w-2xl'>
              Operators who <GradientText variant='gold'>made the switch.</GradientText>
            </h2>
          </div>
          <p className='text-[15px] text-text-3 max-w-md leading-relaxed'>
            From single-property independents to multi-brand groups — here&apos;s
            what changed on Day 1, Day 30, and Day 90.
          </p>
        </motion.div>

        {/* Hero case-study */}
        <motion.div
          className='grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4 rounded-3xl overflow-hidden border border-border bg-card mb-4'
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        >
          {/* Left: quote */}
          <div className='h-full flex flex-col'>
            <div className='p-8 md:p-10 flex flex-col gap-6 flex-1'>
              <div className='flex items-center gap-3'>
                <div className='flex gap-0.5'>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className='w-4 h-4 text-gold fill-gold' />
                  ))}
                </div>
                <span className='font-mono text-[11px] uppercase tracking-[0.14em] text-text-4'>
                  Verified customer · 2025
                </span>
              </div>
              <blockquote className='font-display font-medium text-display-sm text-text leading-[1.2] tracking-tight'>
                <span className='text-blue'>&ldquo;</span>
                {HERO_CASE.quote}
                <span className='text-blue'>&rdquo;</span>
              </blockquote>
              <div className='flex items-center gap-3 pt-5 border-t border-border mt-auto'>
                <div className='w-11 h-11 rounded-full bg-linear-to-br from-blue-4 to-navy flex items-center justify-center text-white font-bold text-sm shrink-0'>
                  {HERO_CASE.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className='min-w-0'>
                  <p className='font-semibold text-text text-sm'>
                    {HERO_CASE.name}
                  </p>
                  <p className='text-xs text-text-3 truncate'>
                    {HERO_CASE.title} · {HERO_CASE.property}
                  </p>
                </div>
                <Badge variant='muted' size='sm' className='ml-auto shrink-0'>
                  {HERO_CASE.type}
                </Badge>
              </div>
            </div>
          </div>

          {/* Right: results panel */}
          <div className='relative bg-navy text-white p-8 md:p-10 flex flex-col gap-6 overflow-hidden'>
            <div className='absolute inset-0 bg-section-pattern opacity-10 pointer-events-none' />
            <div
              className='absolute inset-0 pointer-events-none'
              style={{
                background:
                  "radial-gradient(ellipse 70% 60% at 70% 30%, rgba(0,123,255,0.22) 0%, transparent 70%)",
              }}
            />
            <div className='relative flex items-center justify-between'>
              <p className='font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-mint-2'>
                Results
              </p>
              <ArrowUpRight className='w-4 h-4 text-white/50' />
            </div>
            <div className='relative flex flex-col divide-y divide-white/10 -my-2'>
              {HERO_CASE.stats.map((s) => (
                <div key={s.k} className='py-5 flex flex-col gap-1.5'>
                  <p
                    className='font-display font-extrabold text-white leading-none tracking-tight'
                    style={{ fontSize: "clamp(2.2rem, 3.4vw, 3rem)" }}
                  >
                    {s.v}
                  </p>
                  <p className='text-[13px] font-semibold text-white uppercase tracking-wide'>
                    {s.k}
                  </p>
                  <p className='text-[12px] text-white/55 leading-relaxed'>
                    {s.d}
                  </p>
                </div>
              ))}
            </div>
            <p className='relative text-[11px] text-white/40 leading-relaxed mt-auto'>
              Figures reported by the customer across the first two reporting
              quarters post-migration.
            </p>
          </div>
        </motion.div>

        {/* Secondary quotes row */}
        <motion.div
          className='grid grid-cols-1 md:grid-cols-3 gap-4'
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
        >
          {SECONDARY.map((t) => (
            <motion.div
              key={t.name}
              className='flex flex-col rounded-2xl border border-border bg-card p-7 gap-5'
              whileHover={{ y: -3, boxShadow: "0 10px 28px rgba(18,62,134,0.09)" }}
              transition={{ duration: 0.2 }}
            >
              <div className='flex gap-0.5'>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className='w-3.5 h-3.5 text-gold fill-gold' />
                ))}
              </div>
              <blockquote className='text-[13px] text-text-2 leading-[1.75] tracking-wide'>
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className='flex items-center gap-3 pt-4 border-t border-border mt-auto'>
                <div className='w-8 h-8 rounded-full bg-linear-to-br from-blue-4 to-navy flex items-center justify-center text-white font-bold text-[11px] shrink-0'>
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className='min-w-0'>
                  <p className='font-semibold text-text text-[13px] leading-tight'>
                    {t.name}
                  </p>
                  <p className='text-[11px] text-text-3 truncate'>
                    {t.title} · {t.property}
                  </p>
                </div>
              </div>
              <p className='font-mono text-[10px] uppercase tracking-[0.14em] text-text-4'>
                {t.type}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
