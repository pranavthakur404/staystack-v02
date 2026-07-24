"use client";

import { useRef } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import GradientText from "@/components/ui/GradientText";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE = [0.21, 0.47, 0.32, 0.98];

const STATS = [
  {
    num: "01",
    big: "Day 1",
    k: "Time to live",
    side: "Branded booking portal online the day you sign. No kickoff meetings. No implementation quarter.",
  },
  {
    num: "02",
    big: "100%",
    k: "White-labelled",
    side: "Your brand on every touchpoint — booking flow, emails, guest portals, invoices, owner dashboards.",
  },
  {
    num: "03",
    big: "5–7×",
    k: "Tools consolidated",
    side: "PMS, CM, RMS, CRM, POS, CMS, BI — all replaced by one connected system on one contract.",
  },
  {
    num: "04",
    big: "∞",
    k: "Properties",
    side: "Unlimited properties, brands, users, rooms. Scale from a single boutique to a portfolio of hundreds.",
  },
];

export default function ImpactStats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className='relative overflow-hidden bg-bg-2 py-16 md:py-24'>
      <div className='absolute inset-0 pointer-events-none'>
        <div
          className='absolute top-0 left-0 right-0 bottom-0'
          style={{
            background: "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(0,123,255,0.06) 0%, transparent 70%)",
          }}
        />
      </div>

      <Container size='xl' className='relative px-6 sm:px-8 lg:px-12 xl:px-8'>
        {/* Header row */}
        <motion.div
          className='flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16'
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <div>
            <p className='text-[11px] font-bold uppercase tracking-[0.16em] text-blue mb-3'>
              What you get, <span className='italic font-medium normal-case tracking-normal'>in numbers.</span>
            </p>
            <h2 className='font-display font-bold text-display-md text-text tracking-tight leading-[1.06] max-w-xl'>
              One platform. <GradientText variant='gold'>Measurable results </GradientText>from Day&nbsp;1.
            </h2>
          </div>
          <Link
            href='/contact'
            className='inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue text-white text-sm font-semibold hover:bg-blue/90 transition-colors shrink-0 self-start md:self-auto'
          >
            Book a Demo <ArrowRight className='w-4 h-4' />
          </Link>
        </motion.div>

        {/* Stat grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8'>
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              className='flex flex-col gap-3 border-t-2 border-blue/20 pt-6'
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.08 + i * 0.08, ease: EASE }}
            >
              <p className='font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-text-4'>{s.num}</p>
              <div className='h-20 flex items-end'>
                <p className='font-display font-extrabold text-text leading-none tracking-tight' style={{ fontSize: "clamp(3rem, 5.5vw, 5rem)" }}>
                  {s.big}
                </p>
              </div>
              <p className='font-display font-bold text-[18px] text-text leading-tight'>{s.k}</p>
              <p className='text-[14px] text-text-3 leading-relaxed'>{s.side}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
