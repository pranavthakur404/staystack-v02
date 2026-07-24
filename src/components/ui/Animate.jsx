"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.21, 0.47, 0.32, 0.98];

export const stagger = {
  container: {
    hidden: {},
    visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  },
  item: {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
  },
};

export function FadeUp({ children, delay = 0, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SlideIn({ children, from = "left", delay = 0, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: from === "left" ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScaleIn({ children, delay = 0, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95, y: 16 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      variants={stagger.container}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }) {
  return (
    <motion.div variants={stagger.item} className={className}>
      {children}
    </motion.div>
  );
}

export function HeroReveal({ children, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Animated wave steps ─────────────────────────────────── */
export function WaveSteps({ steps }) {
  const ref  = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const n   = steps.length;
  const W   = 1000;
  const H   = 150;
  const PAD = 100;

  /* Y alternates high/low for wave feel */
  const yAt = (i) => (i % 2 === 0 ? 52 : 98);
  const xAt = (i) => Math.round(PAD + (i / (n - 1)) * (W - PAD * 2));

  /* Build smooth cubic bezier path through every node */
  const pathD = steps.map((_, i) => {
    const x = xAt(i), y = yAt(i);
    if (i === 0) return `M ${x},${y}`;
    const px = xAt(i - 1), py = yAt(i - 1);
    const cx = (px + x) / 2;
    return `C ${cx},${py} ${cx},${y} ${x},${y}`;
  }).join(" ");

  const nodeFill = (i) => (i % 2 === 0 ? "#007BFF" : "#123E86");

  return (
    <div ref={ref}>
      {/* SVG wave */}
      <div className="relative w-full overflow-visible mb-2">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full"
          style={{ height: "clamp(80px, 12vw, 150px)" }}
        >
          <defs>
            <filter id="glow-blue">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* Track (faint) */}
          <path d={pathD} fill="none" stroke="rgba(18,62,134,0.10)" strokeWidth="2" />

          {/* Animated line */}
          <motion.path
            d={pathD}
            fill="none"
            stroke="#007BFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            filter="url(#glow-blue)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 1.8, ease: "easeInOut", opacity: { duration: 0.3 } }}
          />

          {steps.map((_, i) => {
            const x = xAt(i), y = yAt(i);
            return (
              <g key={i}>
                {/* Outer glow ring */}
                <motion.circle cx={x} cy={y} r={26}
                  fill={nodeFill(i)} fillOpacity={0.12}
                  initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.38, duration: 0.4, ease: "easeOut" }}
                  style={{ transformOrigin: `${x}px ${y}px` }}
                />
                {/* Main circle */}
                <motion.circle cx={x} cy={y} r={18}
                  fill={nodeFill(i)}
                  initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: 0.25 + i * 0.38, type: "spring", stiffness: 260, damping: 18 }}
                  style={{ transformOrigin: `${x}px ${y}px` }}
                />
                <motion.text
                  x={x} y={y + 5}
                  textAnchor="middle"
                  fill="white"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="system-ui, sans-serif"
                  initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.45 + i * 0.38 }}
                >
                  {i + 1}
                </motion.text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Step cards */}
      <div className={`grid gap-4 ${n <= 3 ? "sm:grid-cols-3" : n === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-5"}`}>
        {steps.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.55 + i * 0.12, duration: 0.45, ease: EASE }}
          >
            <div className="rounded-2xl border border-border bg-card p-5 h-full flex flex-col gap-2.5 hover:border-border-2 hover:shadow-sm transition-all">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue">Step {String(i + 1).padStart(2, "0")}</span>
              <p className="font-display font-semibold text-text text-[15px] leading-snug">{s.title}</p>
              <p className="text-text-3 text-sm leading-relaxed">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
