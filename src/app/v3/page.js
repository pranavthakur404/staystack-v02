"use client";

import { useState, useEffect, useRef, Fragment } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import GradientText from "@/components/ui/GradientText";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeader from "@/components/sections/SectionHeader";
import ImpactStatsNew from "@/components/sections/ImpactStats";
import IntegrationsHubNew from "@/components/sections/IntegrationsHub";
import TestimonialsNew from "@/components/sections/Testimonials";
import LogoMarquee from "@/components/sections/LogoMarquee";
import { propertyTypes } from "@/data/features";
import { cn } from "@/lib/utils";
import {
  motion,
  useInView,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Building2,
  Building,
  LayoutGrid,
  Network,
  Link2,
  Signal,
  TrendingUp,
  Globe,
  Users,
  Bell,
  Wrench,
  UtensilsCrossed,
  BarChart3,
  Layers,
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
  MousePointer2,
  Search,
  FileText,
  Layout,
  Megaphone,
  Lock,
  Fingerprint,
  Code2,
  MonitorSmartphone,
  ShieldCheck,
  ClipboardList,
  UserCheck,
  BedDouble,
  PhoneCall,
  PieChart,
  Clock,
  Mail,
} from "lucide-react";

const LottiePlayer = dynamic(() => import("lottie-react"), { ssr: false });

const PROPERTY_ICONS = {
  Building2, Building, LayoutGrid, Network, Link2,
};

/* ─────────────────────────────────────────────────────────
   ANIMATION UTILITIES
───────────────────────────────────────────────────────── */
const EASE = [0.21, 0.47, 0.32, 0.98];

function FadeUp({ children, delay = 0, className }) {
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

function SlideIn({ children, from = "left", delay = 0, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: from === "left" ? -44 : 44 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScaleIn({ children, delay = 0, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95, y: 16 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const stagger = {
  container: {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  },
  item: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
  },
};

/* ─────────────────────────────────────────────────────────
   SHARED PLACEHOLDER COMPONENTS
───────────────────────────────────────────────────────── */
function ProductWindow({ children, className }) {
  return (
    <div className={cn("rounded-2xl border border-border-2 shadow-2xl shadow-navy/10 overflow-hidden bg-white", className)}>
      <div className='h-9 bg-bg-2 border-b border-border flex items-center px-4 gap-2 shrink-0'>
        <div className='flex gap-1.5'>
          <div className='w-2.5 h-2.5 rounded-full bg-pink-2/60' />
          <div className='w-2.5 h-2.5 rounded-full bg-gold-2/60' />
          <div className='w-2.5 h-2.5 rounded-full bg-mint/60' />
        </div>
        <div className='flex-1 mx-3 h-5 rounded-md bg-bg-3 max-w-50' />
      </div>
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   HERO DASHBOARD — fallback if Lottie hasn't loaded
───────────────────────────────────────────────────────── */
const HERO_ROOMS = [
  { num: "101", type: "Deluxe", status: "Occupied", guest: "Arun K.", cls: "bg-blue/8 border-blue/20 badge:bg-blue/10 badge:text-blue" },
  { num: "102", type: "Deluxe", status: "Vacant", guest: null, cls: "bg-mint-bg border-mint/25 badge:bg-mint-bg badge:text-mint-accent" },
  { num: "103", type: "Suite", status: "Dirty", guest: null, cls: "bg-gold-3/40 border-gold/20 badge:bg-gold-3/60 badge:text-gold" },
  { num: "201", type: "Suite", status: "Occupied", guest: "Priya S.", cls: "bg-blue/8 border-blue/20 badge:bg-blue/10 badge:text-blue" },
  { num: "202", type: "Studio", status: "Arriving", guest: "Mehta R.", cls: "bg-pink-3/50 border-pink-2/25 badge:bg-pink-3/70 badge:text-pink" },
  { num: "203", type: "Studio", status: "Vacant", guest: null, cls: "bg-mint-bg border-mint/25 badge:bg-mint-bg badge:text-mint-accent" },
  { num: "204", type: "Deluxe", status: "Occupied", guest: "Rahul V.", cls: "bg-blue/8 border-blue/20 badge:bg-blue/10 badge:text-blue" },
  { num: "301", type: "Suite", status: "Occupied", guest: "Sana M.", cls: "bg-blue/8 border-blue/20 badge:bg-blue/10 badge:text-blue" },
];

const STATUS_CLS = {
  Occupied:  "bg-blue/10 text-blue",
  Vacant:    "bg-mint-bg text-mint-accent",
  Dirty:     "bg-gold-3/60 text-gold",
  Arriving:  "bg-pink-3/60 text-pink",
};

function HeroDashboard() {
  const [tab, setTab] = useState(0);
  const TABS = ["Front Office", "Revenue", "Guest Journey"];

  useEffect(() => {
    const id = setInterval(() => setTab((t) => (t + 1) % 3), 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className='rounded-2xl border border-border-2 shadow-2xl shadow-navy/12 overflow-hidden bg-bg select-none'>
      <div className='h-10 bg-navy flex items-center px-4 gap-3 shrink-0'>
        <div className='flex gap-1.5'>
          <div className='w-2.5 h-2.5 rounded-full bg-pink/35' />
          <div className='w-2.5 h-2.5 rounded-full bg-gold/35' />
          <div className='w-2.5 h-2.5 rounded-full bg-mint/35' />
        </div>
        <div className='flex items-center gap-1.5 bg-white/10 rounded-md px-3 py-0.5 flex-1 max-w-45 ml-1'>
          <div className='w-1.5 h-1.5 rounded-full bg-mint shrink-0' />
          <span className='text-[10px] text-white/45 font-medium'>app.staystack.io</span>
        </div>
        <div className='ml-auto hidden sm:flex gap-1'>
          {TABS.map((t, i) => (
            <button
              key={t}
              onClick={() => setTab(i)}
              className={cn(
                "text-[9px] font-semibold px-2.5 py-1 rounded-md transition-all",
                tab === i ? "bg-blue text-white" : "text-white/35 hover:bg-white/10",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className='flex' style={{ height: 420 }}>
        <div className='w-12 bg-navy/95 border-r border-white/8 flex flex-col items-center pt-3 gap-2 shrink-0'>
          {[LayoutDashboard, BedDouble, TrendingUp, Users, BarChart3, Shield].map((Icon, i) => (
            <div
              key={i}
              className={cn(
                "w-8 h-8 rounded-xl flex items-center justify-center transition-colors",
                i === tab ? "bg-blue" : "hover:bg-white/10",
              )}
            >
              <Icon className={cn("w-4 h-4", i === tab ? "text-white" : "text-white/35")} />
            </div>
          ))}
        </div>

        <div className='flex-1 overflow-hidden relative bg-bg'>
          <AnimatePresence mode='wait'>
            {tab === 0 && (
              <motion.div
                key='fo'
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22 }}
                className='absolute inset-0 p-4 flex flex-col gap-3'
              >
                <div className='flex items-center justify-between shrink-0'>
                  <div>
                    <p className='text-sm font-bold text-text'>Front Office</p>
                    <p className='text-[10px] text-text-4'>Grand Meridian · Today</p>
                  </div>
                  <div className='px-3 py-1.5 rounded-lg bg-blue text-white text-[10px] font-bold'>+ New Reservation</div>
                </div>
                <div className='grid grid-cols-4 gap-2 shrink-0'>
                  {[
                    { l: "Arrivals", v: "8", c: "text-pink" },
                    { l: "In-House", v: "24", c: "text-blue" },
                    { l: "Departures", v: "5", c: "text-gold" },
                    { l: "Occupancy", v: "85%", c: "text-mint-accent" },
                  ].map((s) => (
                    <div key={s.l} className='bg-bg-2 border border-border rounded-xl p-3 text-center'>
                      <p className={cn("text-base font-bold", s.c)}>{s.v}</p>
                      <p className='text-[9px] text-text-4 mt-0.5'>{s.l}</p>
                    </div>
                  ))}
                </div>
                <div className='flex-1 grid grid-cols-4 gap-2 content-start'>
                  {HERO_ROOMS.map((r) => (
                    <div key={r.num} className={cn("rounded-xl border p-2.5 flex flex-col gap-1", r.cls.split(" ").slice(0, 2).join(" "))}>
                      <div className='flex items-center justify-between'>
                        <span className='text-[11px] font-bold text-text'>{r.num}</span>
                        <span className={cn("text-[8px] font-bold px-1.5 py-0.5 rounded", STATUS_CLS[r.status])}>{r.status}</span>
                      </div>
                      <span className='text-[9px] text-text-4'>{r.type}</span>
                      {r.guest && <span className='text-[10px] font-semibold text-text-2'>{r.guest}</span>}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {tab === 1 && (
              <motion.div
                key='rev'
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22 }}
                className='absolute inset-0 p-4 flex flex-col gap-3'
              >
                <div className='flex items-center justify-between shrink-0'>
                  <div>
                    <p className='text-sm font-bold text-text'>Revenue Intelligence</p>
                    <p className='text-[10px] text-text-4'>Live rates · Updated 2 min ago</p>
                  </div>
                  <div className='px-3 py-1.5 rounded-lg bg-mint-bg border border-mint/30 text-[10px] font-bold text-mint-accent'>All Clear</div>
                </div>
                <div className='grid grid-cols-3 gap-2 shrink-0'>
                  {[
                    { l: "Best Rate (BAR)", v: "₹6,200", c: "+8% vs last week", pos: true },
                    { l: "Competitor Avg", v: "₹5,850", c: "Well positioned", pos: true },
                    { l: "Demand Forecast", v: "High", c: "Next 7 days", pos: true },
                  ].map((c) => (
                    <div key={c.l} className='bg-bg-2 border border-border rounded-xl p-3'>
                      <p className='text-[9px] text-text-4 uppercase tracking-wider mb-1'>{c.l}</p>
                      <p className='text-lg font-bold text-text'>{c.v}</p>
                      <p className='text-[10px] text-mint-accent mt-1 font-medium'>{c.c}</p>
                    </div>
                  ))}
                </div>
                <div className='flex-1 bg-bg-2 rounded-xl border border-border overflow-hidden'>
                  <div className='px-4 py-2 border-b border-border bg-bg flex gap-3 text-[9px] font-bold uppercase tracking-widest text-text-4'>
                    <span className='w-24'>Room Type</span>
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                      <span key={d} className='flex-1'>{d}</span>
                    ))}
                  </div>
                  {[["Deluxe Room", 5200], ["Executive Suite", 5600], ["Studio Apt", 4800]].map(([room, base]) => (
                    <div key={room} className='px-4 py-2.5 flex gap-3 items-center border-b border-border last:border-0 text-[10px]'>
                      <span className='w-24 font-semibold text-text'>{room}</span>
                      {[0, 200, 600, 1000, 2300, 3700].map((diff, pi) => (
                        <span
                          key={pi}
                          className={cn(
                            "flex-1 font-semibold rounded px-1 py-0.5 text-center",
                            pi >= 4 ? "bg-pink-3 text-pink" : pi >= 2 ? "bg-gold-3 text-gold" : "bg-mint-bg text-mint-accent",
                          )}
                        >
                          ₹{((base + diff) / 1000).toFixed(1)}k
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {tab === 2 && (
              <motion.div
                key='gj'
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22 }}
                className='absolute inset-0 p-4 flex gap-3'
              >
                <div className='w-44 flex flex-col gap-3 shrink-0'>
                  <div className='bg-bg-2 border border-border rounded-xl p-3'>
                    <div className='flex items-center gap-2.5 mb-3'>
                      <div className='w-9 h-9 rounded-full bg-linear-to-br from-blue-4 to-navy flex items-center justify-center text-white font-bold text-xs shrink-0'>AK</div>
                      <div>
                        <div className='w-20 h-3 bg-text/10 rounded mb-1.5' />
                        <div className='w-14 h-2 bg-text/6 rounded' />
                      </div>
                    </div>
                    {[
                      { icon: Calendar, l: "Check-in: Today" },
                      { icon: Key, l: "Room 304 · 3 nights" },
                      { icon: Star, l: "Gold · 2,400 pts" },
                    ].map(({ icon: Icon, l }) => (
                      <div key={l} className='flex items-center gap-2 text-[10px] text-text-3 mb-1.5'>
                        <Icon className='w-3 h-3 text-text-4 shrink-0' /> {l}
                      </div>
                    ))}
                  </div>
                  <div className='bg-blue rounded-xl p-3'>
                    <p className='text-[9px] font-bold text-white/60 uppercase tracking-wider mb-1'>Upsell offer</p>
                    <p className='text-[11px] font-semibold text-white'>Late checkout for ₹800</p>
                    <div className='flex gap-1.5 mt-2'>
                      <div className='flex-1 h-5 rounded bg-white text-[8px] font-bold text-blue flex items-center justify-center'>Accept</div>
                      <div className='flex-1 h-5 rounded bg-white/15 text-[8px] text-white flex items-center justify-center'>Decline</div>
                    </div>
                  </div>
                </div>
                <div className='flex-1 bg-bg-2 rounded-xl border border-border p-3'>
                  <p className='text-[9px] font-semibold text-text-3 uppercase tracking-wide mb-3'>Guest Journey</p>
                  {[
                    { l: "Booking confirmed", done: true },
                    { l: "Pre-arrival email sent", done: true },
                    { l: "Digital check-in", active: true },
                    { l: "Room assigned: 304", active: true },
                    { l: "In-stay services", done: false },
                    { l: "Checkout & invoice", done: false },
                  ].map((step, i) => (
                    <div key={i} className='flex items-center gap-2.5 relative'>
                      <div
                        className={cn(
                          "w-4 h-4 rounded-full flex items-center justify-center shrink-0 z-10",
                          step.done ? "bg-mint-bg border border-mint" : step.active ? "bg-blue" : "bg-bg-3 border border-border",
                        )}
                      >
                        {step.done && <Check className='w-2.5 h-2.5 text-mint-accent' strokeWidth={3} />}
                        {step.active && <div className='w-1.5 h-1.5 rounded-full bg-white' />}
                      </div>
                      {i < 5 && <div className={cn("absolute left-[7px] top-4 w-px h-4", step.done ? "bg-mint/40" : "bg-border")} />}
                      <p className={cn("text-[11px] py-2", step.done ? "text-text-3 line-through" : step.active ? "text-text font-semibold" : "text-text-4")}>
                        {step.l}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className='hidden lg:flex w-44 border-l border-border bg-bg-2 flex-col p-3 gap-3 shrink-0'>
          <p className='text-[9px] font-bold text-text-4 uppercase tracking-widest'>Today's Revenue</p>
          <div className='bg-card border border-border rounded-xl p-3'>
            <p className='text-[9px] text-text-4 mb-1'>Collected</p>
            <p className='text-xl font-bold text-text'>₹1.24L</p>
            <p className='text-[10px] text-mint-accent mt-1 font-medium'>+12% vs yesterday</p>
          </div>
          {[
            { l: "ADR", v: "₹5,200", c: "text-blue" },
            { l: "RevPAR", v: "₹4,420", c: "text-navy" },
            { l: "Pending", v: "₹32,400", c: "text-gold" },
          ].map((s) => (
            <div key={s.l} className='flex items-center justify-between bg-card border border-border rounded-lg px-2.5 py-2'>
              <span className='text-[9px] text-text-4'>{s.l}</span>
              <span className={cn("text-[10px] font-bold", s.c)}>{s.v}</span>
            </div>
          ))}
          <div className='mt-auto'>
            <p className='text-[9px] font-bold text-text-4 uppercase tracking-widest mb-2'>Arrivals Queue</p>
            {[
              { n: "Mehta R.", t: "2:00 PM" },
              { n: "Sana M.", t: "3:30 PM" },
              { n: "Arjun D.", t: "4:00 PM" },
            ].map((a) => (
              <div key={a.n} className='flex items-center justify-between py-1.5 border-b border-border last:border-0'>
                <span className='text-[9px] text-text-2 font-medium'>{a.n}</span>
                <span className='text-[9px] text-text-4'>{a.t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   SCREENSHOT COMPONENTS
───────────────────────────────────────────────────────── */
function RevenueScreenshot() {
  return (
    <ProductWindow>
      <div className='p-5 bg-bg h-90 flex flex-col gap-4'>
        <div className='flex items-center justify-between shrink-0'>
          <div>
            <div className='w-40 h-5 bg-text/10 rounded mb-1.5' />
            <div className='w-56 h-3.5 bg-text/6 rounded' />
          </div>
          <div className='flex gap-2'>
            {["Daily", "Weekly", "Monthly"].map((t, i) => (
              <div key={t} className={cn("h-7 px-3 rounded-lg text-[10px] font-semibold flex items-center", i === 1 ? "bg-blue text-white" : "bg-bg-2 border border-border text-text-3")}>{t}</div>
            ))}
          </div>
        </div>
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
        <div className='flex-1 bg-card rounded-xl border border-border overflow-hidden'>
          <div className='px-4 py-2.5 border-b border-border bg-bg-2 flex gap-4 text-[9px] font-bold uppercase tracking-widest text-text-4'>
            <span className='w-24'>Room Type</span>
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <span key={d} className='flex-1'>{d}</span>)}
          </div>
          {["Deluxe Room", "Executive Suite", "Studio Apt"].map((room, ri) => (
            <div key={room} className='px-4 py-2.5 flex gap-4 items-center border-b border-border last:border-0 text-[11px]'>
              <span className='w-24 font-semibold text-text'>{room}</span>
              {[5200, 5400, 5800, 6200, 7500, 8900].map((price, pi) => (
                <span key={pi} className={cn("flex-1 font-semibold rounded-md px-1 py-0.5 text-center", pi >= 4 ? "bg-pink-3 text-pink" : pi >= 2 ? "bg-gold-3 text-gold" : "bg-mint-bg text-mint-accent")}>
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
      <div className='p-5 bg-bg h-90 flex gap-4'>
        <div className='w-52 flex flex-col gap-3 shrink-0'>
          <div className='bg-card rounded-xl border border-border p-4'>
            <div className='flex items-center gap-3 mb-3'>
              <div className='w-10 h-10 rounded-full bg-linear-to-br from-blue-4 to-navy flex items-center justify-center text-white font-bold text-sm shrink-0'>AK</div>
              <div>
                <div className='w-24 h-3.5 bg-text/10 rounded mb-1.5' />
                <div className='w-16 h-2.5 bg-text/6 rounded' />
              </div>
            </div>
            <div className='space-y-2'>
              {[{ icon: Calendar, label: "Check-in: Today" }, { icon: Key, label: "Room 304 · 3 nights" }, { icon: Star, label: "Gold member · 2,400 pts" }].map(({ icon: Icon, label }) => (
                <div key={label} className='flex items-center gap-2 text-[11px] text-text-3'>
                  <Icon className='w-3.5 h-3.5 text-text-4 shrink-0' />{label}
                </div>
              ))}
            </div>
          </div>
          <div className='bg-blue rounded-xl p-3'>
            <p className='text-[9px] font-bold text-white/70 uppercase tracking-wider mb-1'>Upsell offer</p>
            <p className='text-[12px] font-semibold text-white'>Late checkout for ₹800</p>
            <div className='flex gap-2 mt-2'>
              <div className='flex-1 h-6 rounded bg-white text-[9px] font-bold text-blue flex items-center justify-center'>Accept</div>
              <div className='flex-1 h-6 rounded bg-white/20 text-[9px] text-white flex items-center justify-center'>Decline</div>
            </div>
          </div>
        </div>
        <div className='flex-1 bg-card rounded-xl border border-border p-4'>
          <p className='text-[10px] font-semibold text-text-3 uppercase tracking-wide mb-4'>Guest Journey</p>
          <div className='flex flex-col gap-0'>
            {timeline.map((step, i) => (
              <div key={i} className='flex items-center gap-3 relative'>
                <div className={cn("w-5 h-5 rounded-full flex items-center justify-center shrink-0 z-10", step.done ? "bg-mint-bg border border-mint" : step.active ? "bg-blue" : "bg-bg-3 border border-border")}>
                  {step.done && <Check className='w-3 h-3 text-mint-accent' strokeWidth={3} />}
                  {step.active && <div className='w-2 h-2 rounded-full bg-white' />}
                </div>
                {i < timeline.length - 1 && <div className={cn("absolute left-2.25 top-5 w-px h-5", step.done ? "bg-mint/40" : "bg-border")} />}
                <p className={cn("text-[12px] py-2.5", step.done ? "text-text-3 line-through" : step.active ? "text-text font-semibold" : "text-text-4")}>{step.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ProductWindow>
  );
}

function CMSScreenshot() {
  const portals = [
    { label: "Corporate", cls: "bg-blue-4/40 text-blue border-blue/20" },
    { label: "Agent", cls: "bg-gold-3/60 text-gold border-gold/20" },
    { label: "Guest", cls: "bg-mint-bg text-mint-accent border-mint/30" },
    { label: "Owner", cls: "bg-pink-3/60 text-pink border-pink-2/20" },
  ];
  return (
    <ProductWindow>
      <div className='p-5 bg-bg h-90 flex flex-col gap-3'>
        <div className='flex-1 rounded-xl border border-border overflow-hidden flex flex-col'>
          <div className='bg-navy/90 px-3 py-2 flex items-center gap-2.5 shrink-0'>
            <div className='flex items-center gap-1.5 bg-white/10 rounded px-2 py-0.5 flex-1 max-w-40'>
              <div className='w-2 h-2 rounded-full bg-mint-accent/70 shrink-0' />
              <span className='text-[9px] text-white/50 font-medium truncate'>grandmeridian.com</span>
            </div>
            <div className='flex gap-1.5 ml-auto'>
              {["Sections", "Design", "SEO"].map((t, i) => (
                <div key={t} className={cn("px-2 py-0.5 rounded text-[9px] font-semibold", i === 0 ? "bg-blue text-white" : "bg-white/10 text-white/50")}>{t}</div>
              ))}
            </div>
            <div className='w-14 h-5 rounded bg-mint text-[9px] text-navy font-bold flex items-center justify-center shrink-0'>Publish</div>
          </div>
          <div className='flex-1 flex'>
            <div className='w-22.5 bg-bg-2 border-r border-border p-2 flex flex-col gap-1 shrink-0'>
              <p className='text-[8px] font-bold text-text-4 uppercase tracking-widest mb-0.5'>Blocks</p>
              {["Hero Banner", "Room Cards", "Gallery", "Book Now", "Blog Posts", "Reviews"].map((b) => (
                <div key={b} className='text-[8px] text-text-3 bg-card border border-border rounded px-1.5 py-1 leading-tight'>{b}</div>
              ))}
            </div>
            <div className='flex-1 p-2.5 flex flex-col gap-2 bg-bg-3/20'>
              <div className='h-10 rounded-lg bg-navy/70 flex items-center justify-center'>
                <span className='text-[9px] text-white/50 font-medium'>Hero Banner · Drag to reorder</span>
              </div>
              <div className='h-7 rounded-lg bg-blue/10 border border-blue/20 flex items-center justify-center'>
                <span className='text-[9px] text-blue font-semibold'>Room Cards Grid</span>
              </div>
              <div className='h-7 rounded-lg bg-gold-3/40 border border-gold/20 flex items-center justify-center'>
                <span className='text-[9px] text-gold font-semibold'>Book Now CTA</span>
              </div>
              <div className='h-7 rounded-lg bg-bg-2 border border-border flex items-center justify-center'>
                <span className='text-[9px] text-text-4'>Blog Posts</span>
              </div>
            </div>
          </div>
        </div>
        <div className='shrink-0 flex gap-1.5'>
          {portals.map(({ label, cls }) => (
            <div key={label} className={cn("flex-1 rounded-lg px-2 py-1.5 text-center text-[9px] font-bold border", cls)}>{label} Portal</div>
          ))}
        </div>
        <div className='shrink-0 flex items-center gap-2 bg-card rounded-xl border border-border px-3 py-2'>
          <div className='w-4 h-4 rounded-full bg-mint-bg border border-mint/30 flex items-center justify-center shrink-0'>
            <Check className='w-2.5 h-2.5 text-mint-accent' strokeWidth={3} />
          </div>
          <span className='text-[11px] text-text font-semibold'>grandmeridian.com</span>
          <span className='mx-1 text-text-4/40'>·</span>
          <span className='text-[10px] text-text-4'>SSL active · SEO score 98</span>
          <span className='ml-auto text-[10px] font-bold text-mint-accent'>Live</span>
        </div>
      </div>
    </ProductWindow>
  );
}

function SecurityScreenshot() {
  const checks = ["Data Encrypted at Rest", "TLS 1.3 In Transit", "2FA — All Staff Accounts", "API Rate Limiting Active", "IP Whitelist Enforced", "Device Trust Policy"];
  return (
    <ProductWindow>
      <div className='p-5 bg-bg h-90 flex flex-col gap-4'>
        <div className='flex items-center justify-between shrink-0'>
          <div>
            <div className='w-32 h-4 bg-text/10 rounded mb-1.5' />
            <div className='w-40 h-3 bg-text/6 rounded' />
          </div>
          <div className='px-3 py-1 rounded-full bg-mint-bg border border-mint/30 text-[10px] font-bold text-mint-accent'>All Clear</div>
        </div>
        <div className='bg-card rounded-xl border border-border p-4 flex items-center gap-4 shrink-0'>
          <div className='w-14 h-14 rounded-full border-[3px] border-mint/50 flex items-center justify-center shrink-0'>
            <span className='text-xl font-bold text-text'>A+</span>
          </div>
          <div>
            <p className='text-[10px] text-text-4 mb-1 uppercase tracking-wide'>Security Score</p>
            <p className='text-2xl font-bold text-text leading-none'>100 <span className='text-base text-text-4'>/ 100</span></p>
            <p className='text-[10px] text-mint-accent mt-1'>Enterprise grade · SOC2 aligned</p>
          </div>
        </div>
        <div className='flex-1 grid grid-cols-2 gap-2'>
          {checks.map((label) => (
            <div key={label} className='flex items-center gap-2 bg-card rounded-lg px-3 py-2.5 border border-border'>
              <div className='w-4 h-4 rounded-full bg-mint-bg border border-mint/40 flex items-center justify-center shrink-0'>
                <Check className='w-2.5 h-2.5 text-mint-accent' strokeWidth={3} />
              </div>
              <span className='text-[10px] text-text-3 font-medium leading-tight'>{label}</span>
            </div>
          ))}
        </div>
        <div className='shrink-0 bg-card rounded-lg border border-border px-4 py-2.5 flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <div className='w-1.5 h-1.5 rounded-full bg-mint-accent' />
            <span className='text-[10px] text-text-3'>3 active sessions</span>
          </div>
          <span className='text-[10px] text-text-4'>0 blocked IPs · 0 alerts</span>
        </div>
      </div>
    </ProductWindow>
  );
}

function FrontOfficeScreenshot() {
  const rooms = [
    { num: "101", type: "Deluxe", status: "Occupied", guest: "Arun K. · 3N", statusCls: "bg-blue/10 border-blue/20 text-blue" },
    { num: "102", type: "Deluxe", status: "Vacant", guest: null, statusCls: "bg-mint-bg border-mint/30 text-mint-accent" },
    { num: "103", type: "Suite", status: "Dirty", guest: null, statusCls: "bg-gold-3/50 border-gold/20 text-gold" },
    { num: "201", type: "Suite", status: "Occupied", guest: "Priya S. · 1N", statusCls: "bg-blue/10 border-blue/20 text-blue" },
    { num: "202", type: "Studio", status: "Arriving", guest: "Mehta R.", statusCls: "bg-pink-3/60 border-pink-2/20 text-pink" },
    { num: "203", type: "Studio", status: "Vacant", guest: null, statusCls: "bg-mint-bg border-mint/30 text-mint-accent" },
  ];
  const arrivals = [
    { name: "Mehta Ramesh", room: "202", time: "2:00 PM" },
    { name: "Sana Mirza", room: "104", time: "3:30 PM" },
    { name: "Arjun Dev", room: "301", time: "4:00 PM" },
  ];
  return (
    <ProductWindow>
      <div className='p-5 bg-bg h-95 flex flex-col gap-3'>
        <div className='grid grid-cols-3 gap-2 shrink-0'>
          {[{ label: "Arrivals Today", value: "8", color: "text-pink" }, { label: "In-House", value: "24", color: "text-blue" }, { label: "Departures", value: "5", color: "text-gold" }].map((s) => (
            <div key={s.label} className='bg-card border border-border rounded-xl p-3 text-center'>
              <p className={cn("text-xl font-bold", s.color)}>{s.value}</p>
              <p className='text-[9px] text-text-4 mt-0.5'>{s.label}</p>
            </div>
          ))}
        </div>
        <div className='flex-1 grid grid-cols-3 gap-2 content-start'>
          {rooms.map((r) => (
            <div key={r.num} className={cn("rounded-xl border p-3 flex flex-col gap-1", r.statusCls.split(" ").slice(0, 2).join(" "))}>
              <div className='flex items-center justify-between'>
                <span className='text-[11px] font-bold text-text'>{r.num}</span>
                <span className={cn("text-[8px] font-bold px-1.5 py-0.5 rounded", r.statusCls)}>{r.status}</span>
              </div>
              <span className='text-[9px] text-text-4'>{r.type}</span>
              {r.guest && <span className='text-[10px] font-semibold text-text-2 mt-0.5'>{r.guest}</span>}
            </div>
          ))}
        </div>
        <div className='shrink-0 bg-card border border-border rounded-xl p-3'>
          <p className='text-[9px] font-bold text-text-4 uppercase tracking-widest mb-2'>Upcoming Arrivals</p>
          <div className='flex flex-col gap-1.5'>
            {arrivals.map((a) => (
              <div key={a.name} className='flex items-center justify-between'>
                <span className='text-[10px] font-medium text-text-2'>{a.name}</span>
                <span className='text-[10px] text-text-4'>Rm {a.room} · {a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ProductWindow>
  );
}

function LeadsScreenshot() {
  const srcCls = { Website: "bg-blue-4/40 text-blue", WhatsApp: "bg-mint-bg text-mint-accent", Call: "bg-gold-3/50 text-gold", Agent: "bg-pink-3/50 text-pink", Direct: "bg-mint-bg text-mint-accent" };
  const columns = [
    { label: "New", color: "text-text-4", leads: [{ name: "Arjun M.", src: "Website", info: "2N · Deluxe" }, { name: "Sana K.", src: "WhatsApp", info: "Corporate · 5 rooms" }] },
    { label: "Follow-up", color: "text-blue", leads: [{ name: "Rahul V.", src: "Call", info: "Suite · Anniversary" }] },
    { label: "Quoted", color: "text-gold", leads: [{ name: "Priya S.", src: "Agent", info: "3N · Group booking" }] },
    { label: "Converted", color: "text-mint-accent", leads: [{ name: "Dev R.", src: "Direct", info: "₹18,400 confirmed" }] },
  ];
  return (
    <ProductWindow>
      <div className='p-4 bg-bg h-90 flex flex-col gap-3'>
        <div className='flex gap-2 shrink-0'>
          {[{ label: "Total", value: "34", cls: "bg-card border-border text-text" }, { label: "Hot Leads", value: "9", cls: "bg-pink-3/50 border-pink-2/20 text-pink" }, { label: "Converted", value: "12", cls: "bg-mint-bg border-mint/30 text-mint-accent" }, { label: "Conv. Rate", value: "35%", cls: "bg-mint-bg border-mint/30 text-mint-accent" }].map((s) => (
            <div key={s.label} className={cn("flex-1 rounded-lg border p-2 text-center", s.cls.split(" ").slice(0, 2).join(" "))}>
              <p className={cn("text-sm font-bold", s.cls.split(" ")[2])}>{s.value}</p>
              <p className='text-[8px] text-text-4 leading-tight mt-0.5'>{s.label}</p>
            </div>
          ))}
        </div>
        <div className='flex-1 grid grid-cols-4 gap-2'>
          {columns.map((col) => (
            <div key={col.label} className='flex flex-col gap-1.5'>
              <p className={cn("text-[9px] font-bold uppercase tracking-wider", col.color)}>
                {col.label} <span className='text-text-4 font-normal normal-case'>· {col.leads.length}</span>
              </p>
              {col.leads.map((lead) => (
                <div key={lead.name} className='bg-card border border-border rounded-lg p-2 flex flex-col gap-1'>
                  <span className='text-[10px] font-semibold text-text'>{lead.name}</span>
                  <span className={cn("self-start text-[8px] font-bold px-1.5 py-0.5 rounded", srcCls[lead.src])}>{lead.src}</span>
                  <span className='text-[9px] text-text-4 leading-tight'>{lead.info}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className='shrink-0 bg-blue/5 border border-blue/15 rounded-lg px-3 py-2 flex items-center gap-2'>
          <div className='w-1.5 h-1.5 rounded-full bg-blue shrink-0' />
          <span className='text-[10px] text-text-3'>3 follow-ups due today — <span className='text-blue font-semibold'>WhatsApp automation active</span></span>
        </div>
      </div>
    </ProductWindow>
  );
}

/* ─────────────────────────────────────────────────────────
   MOBILE FEATURE PILLS
───────────────────────────────────────────────────────── */
function MobileFeaturePills({ items, color = "blue" }) {
  const colorMap = {
    blue: "bg-blue-4/30 text-blue border-blue/20",
    pink: "bg-pink-3/40 text-pink border-pink-2/25",
    gold: "bg-gold-3/50 text-gold border-gold/25",
    mint: "bg-mint-bg text-mint-accent border-mint/30",
  };
  return (
    <div className={cn("rounded-2xl border p-5", colorMap[color].split(" ").slice(1).join(" "), "bg-bg-2")}>
      <div className='flex flex-wrap gap-2'>
        {items.map((item) => (
          <span key={item} className={cn("inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium", colorMap[color])}>
            <Check className='w-3 h-3' strokeWidth={2.5} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   1. HERO
───────────────────────────────────────────────────────── */
function Hero() {
  const [animData, setAnimData] = useState(null);

  useEffect(() => {
    fetch("/dashboard%20animation%20cod%20file.json")
      .then((r) => r.json())
      .then(setAnimData)
      .catch(() => {});
  }, []);

  return (
    <section className='relative overflow-hidden bg-bg bg-section-pattern'>
      <div className='absolute inset-0 bg-glow-blue pointer-events-none' />
      <div className='absolute inset-0 bg-glow-pink pointer-events-none' />

      <Container size='xl'>
        <div className='relative pt-10 md:pt-12 lg:pt-14 pb-3 md:pb-4 flex flex-col items-center text-center gap-3 md:gap-4'>
          <motion.p
            className='text-sm font-semibold text-text-3 uppercase tracking-widest'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            Hospitality Management Cloud
          </motion.p>

          <motion.h1
            className='font-display font-bold text-4xl md:text-5xl lg:text-display-lg text-text leading-[1.04] tracking-tight max-w-4xl'
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          >
            The complete platform for{" "}
            <GradientText variant='blue'>modern hotels.</GradientText>
          </motion.h1>

          <motion.p
            className='text-text-3 text-base md:text-lg lg:text-base leading-relaxed max-w-2xl mt-2 md:mt-3'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
          >
            One platform to manage every reservation, drive direct revenue, automate operations, and deliver a guest experience your competitors can&apos;t match.
          </motion.p>

          <motion.div
            className='flex flex-wrap items-center justify-center gap-3 mt-2 md:mt-3'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
          >
            <Button variant='primary' size='lg' href='/contact'>
              Book a Demo <ArrowRight className='w-4 h-4' />
            </Button>
            <Button variant='ghost' size='lg' href='/platform'>
              Explore the Platform
            </Button>
          </motion.div>

          <motion.p
            className='text-xs text-text-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            {/* <span className='flex items-center gap-1.5'><CheckCircle2 className='w-3.5 h-3.5 text-mint-accent' /> No setup fees</span>
            <span className='text-text-4/40'>·</span>
            <span className='flex items-center gap-1.5'><CheckCircle2 className='w-3.5 h-3.5 text-mint-accent' /> Go live on Day 1</span>
            <span className='text-text-4/40'>·</span>
            <span className='flex items-center gap-1.5'><CheckCircle2 className='w-3.5 h-3.5 text-mint-accent' /> Unlimited properties</span> */}
          </motion.p>
        </div>

        <motion.div
          className='relative pb-0 -mb-px -mx-4 sm:-mx-6 lg:-mx-8'
          initial={{ opacity: 0, y: 48, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.5, ease: EASE }}
        >
          {animData ? (
            <div className="w-[90%] sm:w-[85%] md:w-3/4 mx-auto aspect-[1220/943]">
              <LottiePlayer animationData={animData} loop={false} autoplay style={{ display: 'block', width: '100%', height: '100%' }} />
            </div>
          ) : (
            <div className="w-[90%] sm:w-[85%] md:w-3/4 mx-auto aspect-[1220/943]" />
          )}
        </motion.div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   2. TRUST STRIP
───────────────────────────────────────────────────────── */
const TRUST_TYPES = [
  { icon: Building2, label: "Independent Hotels" },
  { icon: Building, label: "Hotel Groups" },
  { icon: LayoutGrid, label: "Serviced Apartments" },
  { icon: Globe, label: "Resorts" },
  { icon: Network, label: "Franchise Chains" },
  { icon: Briefcase, label: "HMCs" },
];

function TrustStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  return (
    <div className='bg-bg border-b border-border py-10' ref={ref}>
      <Container size='xl'>
        <motion.p
          className='text-center text-[11px] font-bold text-blue uppercase tracking-[0.18em] mb-7'
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4 }}
        >
          Built for every property type
        </motion.p>
        <motion.div
          className='grid grid-cols-3 md:grid-cols-6 gap-3'
          variants={stagger.container}
          initial='hidden'
          animate={inView ? "visible" : "hidden"}
        >
          {TRUST_TYPES.map(({ icon: Icon, label }) => (
            <motion.div
              key={label}
              variants={stagger.item}
              className='flex flex-col items-center gap-2.5 py-4 px-3 rounded-2xl bg-bg-2 border border-border hover:border-blue/30 hover:bg-blue-4/10 transition-colors group'
            >
              <div className='w-9 h-9 rounded-xl bg-bg-3 border border-border flex items-center justify-center group-hover:bg-blue-4/40 group-hover:border-blue/20 transition-colors'>
                <Icon className='w-4 h-4 text-text-3 group-hover:text-blue transition-colors' />
              </div>
              <span className='text-[11px] font-semibold text-text-3 text-center leading-tight group-hover:text-text transition-colors'>{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   3. REPLACE YOUR STACK
───────────────────────────────────────────────────────── */
function ReplaceStack() {
  const old = [
    { icon: Building2, name: "PMS Vendor" },
    { icon: Signal, name: "Channel Manager" },
    { icon: TrendingUp, name: "Revenue Tool" },
    { icon: Globe, name: "Website / CMS" },
    { icon: BarChart3, name: "Analytics Platform" },
    { icon: Users, name: "CRM Tool" },
    { icon: Bell, name: "Guest Messaging" },
    { icon: BarChart3, name: "Reporting & BI" },
  ];
  const included = ["PMS & Front Office", "Channel Manager", "Revenue Management", "Website + Booking Engine", "Analytics & BI", "CRM & Marketing", "Guest Experience", "F&B POS", "Owner Portal", "Multi-Brand Engine"];

  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className='py-20 md:py-28 overflow-x-clip' ref={ref}>
      <Container size='xl'>
        <FadeUp className='text-center mb-14'>
          <SectionLabel className='mb-3'>The old way vs. the StayStack way</SectionLabel>
          <h2 className='font-display font-bold text-display-md text-text tracking-tight'>
            Replace your fragmented stack. <GradientText variant='blue'>Start using one.</GradientText>
          </h2>
          <p className='text-text-3 text-base mt-4 max-w-xl mx-auto leading-relaxed'>
            Most hotel operators cobble together a fragmented stack of disconnected vendors. StayStack replaces all of it.
          </p>
        </FadeUp>

        <div className='grid lg:grid-cols-2 gap-6 items-stretch'>
          <SlideIn from='left' className='h-full'>
            <div className='relative rounded-2xl border border-border bg-bg-2 p-8 h-full flex flex-col'>
              <div className='flex items-center gap-3 mb-6'>
                <div className='w-7 h-7 rounded-full bg-pink-3 border border-pink-2/40 flex items-center justify-center shrink-0'>
                  <span className='text-pink text-sm font-bold leading-none'>×</span>
                </div>
                <p className='font-display font-semibold text-text'>Your current stack</p>
              </div>
              <motion.div
                className='grid grid-cols-2 gap-3 flex-1'
                variants={stagger.container}
                initial='hidden'
                animate={inView ? "visible" : "hidden"}
              >
                {old.map(({ icon: Icon, name }) => (
                  <motion.div key={name} variants={stagger.item} className='flex items-center gap-3 p-3 bg-card rounded-xl border border-border'>
                    <div className='w-8 h-8 rounded-lg bg-bg-2 flex items-center justify-center shrink-0'>
                      <Icon className='w-4 h-4 text-text-3' />
                    </div>
                    <div className='min-w-0'>
                      <p className='text-xs font-semibold text-text leading-tight'>{name}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
              <div className='border-t border-border pt-4 mt-6 flex items-center justify-between'>
                <div className='text-sm text-text-3'>Multiple vendors · Multiple contracts</div>
                <div className='text-xs text-pink font-semibold'>Fragmented support</div>
              </div>
            </div>
          </SlideIn>

          <SlideIn from='right' delay={0.1} className='h-full'>
            <div className='relative rounded-2xl border-2 border-blue/30 bg-linear-to-br from-blue-4/20 to-bg-3 p-8 h-full flex flex-col'>
              <div className='flex items-center gap-3 mb-6'>
                <div className='w-7 h-7 rounded-full bg-mint-bg border border-mint flex items-center justify-center shrink-0'>
                  <Check className='w-3.5 h-3.5 text-mint-accent' strokeWidth={3} />
                </div>
                <p className='font-display font-semibold text-text'>With StayStack</p>
              </div>
              <motion.div
                className='grid grid-cols-2 gap-3 flex-1'
                variants={stagger.container}
                initial='hidden'
                animate={inView ? "visible" : "hidden"}
              >
                {included.map((f) => (
                  <motion.div key={f} variants={stagger.item} className='flex items-center gap-3 p-3 bg-card rounded-xl border border-blue/15'>
                    <div className='w-8 h-8 rounded-lg bg-mint-bg border border-mint/30 flex items-center justify-center shrink-0'>
                      <Check className='w-4 h-4 text-mint-accent' strokeWidth={2.5} />
                    </div>
                    <p className='text-xs font-semibold text-text leading-tight'>{f}</p>
                  </motion.div>
                ))}
              </motion.div>
              <div className='border-t border-blue/20 pt-4 mt-6 flex items-center justify-between'>
                <div className='text-sm text-text-3'><span className='font-bold text-text'>One subscription</span></div>
                <div className='text-xs text-mint-accent font-semibold'>One team · One platform</div>
              </div>
            </div>
          </SlideIn>
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   4. PROPERTY TYPES
───────────────────────────────────────────────────────── */
const PROPERTY_COLORS = [
  { iconBg: "bg-blue-4/40 group-hover:bg-blue-4/70", iconText: "text-blue", titleHover: "group-hover:text-blue" },
  { iconBg: "bg-pink-3/60 group-hover:bg-pink-3", iconText: "text-pink", titleHover: "group-hover:text-pink" },
  { iconBg: "bg-gold-3/60 group-hover:bg-gold-3", iconText: "text-gold", titleHover: "group-hover:text-gold" },
  { iconBg: "bg-mint-bg group-hover:bg-mint", iconText: "text-mint-accent", titleHover: "group-hover:text-mint-accent" },
  { iconBg: "bg-navy/8 group-hover:bg-blue-4/50", iconText: "text-navy", titleHover: "group-hover:text-blue" },
];

function PropertyTypesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section className='pt-20 md:pt-28 pb-12 md:pb-16 bg-bg border-t border-border' ref={ref}>
      <Container size='xl'>
        <FadeUp>
          <SectionHeader
            label="Who It's For"
            title='Built for every property type.'
            subtitle='Whether you run a boutique hotel, a serviced apartment portfolio, or a franchise chain — StayStack scales with you.'
            className='mb-14'
          />
        </FadeUp>
        <motion.div
          className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4'
          variants={stagger.container}
          initial='hidden'
          animate={inView ? "visible" : "hidden"}
        >
          {propertyTypes.map((pt, i) => {
            const Icon = PROPERTY_ICONS[pt.icon];
            const { iconBg, iconText, titleHover } = PROPERTY_COLORS[i % PROPERTY_COLORS.length];
            return (
              <motion.div key={pt.href} variants={stagger.item}>
                <Link href={pt.href} className='group block h-full'>
                  <Card hover className='p-6 text-center flex flex-col items-center gap-3 h-full'>
                    <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-colors", iconBg)}>
                      {Icon && <Icon className={cn("w-6 h-6 transition-colors", iconText)} />}
                    </div>
                    <div>
                      <p className={cn("font-display font-semibold text-text text-sm transition-colors leading-tight", titleHover)}>{pt.name}</p>
                      <p className='text-xs text-text-3 mt-0.5'>{pt.desc}</p>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
        <FadeUp className='text-center mt-8'>
          <Button variant='outline' href='/solutions'>
            Explore all solutions <ArrowRight className='w-4 h-4' />
          </Button>
        </FadeUp>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   STICKY SPOTLIGHTS — single sticky-scroll section
   replacing 6 individual spotlight sections
───────────────────────────────────────────────────────── */
const SPOTLIGHT_DATA = [
  {
    label: "Revenue Management",
    title: <><span>Stop guessing.</span> <GradientText variant='blue'>Start earning more.</GradientText></>,
    desc: "StayStack's built-in Revenue Management System gives every hotel access to AI-driven pricing intelligence that was once only available to large chains with dedicated revenue managers.",
    features: [
      { icon: TrendingUp, text: "AI dynamic pricing based on demand, comp rates & seasonality" },
      { icon: LineChart, text: "Demand forecasting up to 365 days with scenario modeling" },
      { icon: Signal, text: "Real-time competitor rate intelligence" },
      { icon: RefreshCw, text: "One-click automated rate pushes to all OTAs" },
    ],
    cta: { label: "Explore Revenue Management", href: "/platform/revenue-management" },
    screenshot: <RevenueScreenshot />,
    color: "blue",
  },
  {
    label: "Guest Experience",
    title: <><span>Every guest touchpoint,</span> <GradientText variant='pink'>perfectly timed.</GradientText></>,
    desc: "From the moment a reservation is confirmed to the post-stay review request, StayStack automates every touchpoint so your team can focus on delivering exceptional hospitality — not managing software.",
    features: [
      { icon: Smartphone, text: "Digital pre-check-in with KYC verification" },
      { icon: MessageSquare, text: "Automated WhatsApp & email touchpoints" },
      { icon: Star, text: "Loyalty engine with points, tiers & upgrade offers" },
      { icon: CreditCard, text: "Express checkout with auto invoice delivery" },
    ],
    cta: { label: "Explore Guest Experience", href: "/platform/guest-experience" },
    screenshot: <GuestScreenshot />,
    color: "pink",
  },
  {
    label: "CMS & Digital Presence",
    title: <><span>Day 1 digital presence.</span> <GradientText variant='gold'>No agencies needed.</GradientText></>,
    desc: "StayStack gives every property a fully branded web presence from the moment they go live — drag-and-drop tools, SEO built in, and a multi-brand engine that scales from a single boutique to a portfolio of hundreds.",
    features: [
      { icon: MousePointer2, text: "Drag-and-drop builder — publish a site in minutes, zero code" },
      { icon: Globe, text: "Multi-brand hosting with white-labelled custom domains" },
      { icon: Search, text: "SEO-ready templates with sitemaps, schema & meta management" },
      { icon: FileText, text: "Blog & campaign landing pages with conversion tracking" },
    ],
    cta: { label: "Explore CMS & Digital Presence", href: "/platform/cms" },
    screenshot: <CMSScreenshot />,
    color: "gold",
  },
  {
    label: "Security & Compliance",
    title: <><span>Your data.</span> <GradientText variant='blue'>Built to stay safe.</GradientText></>,
    desc: "StayStack is built with security as a first principle — not an afterthought. Every layer of the platform is hardened so your guests' data and your business data stays protected.",
    features: [
      { icon: Lock, text: "AES-256 at rest, TLS 1.3 in transit — all guest, payment & property data" },
      { icon: Fingerprint, text: "Mandatory 2FA for all staff with granular role-based permissions" },
      { icon: Code2, text: "OAuth 2.0, rate limiting, signed webhooks & full audit logs on every endpoint" },
      { icon: MonitorSmartphone, text: "Restrict access to trusted IPs and devices with instant anomaly alerts" },
    ],
    cta: { label: "Explore Security & Compliance", href: "/platform/security" },
    screenshot: <SecurityScreenshot />,
    color: "blue",
  },
  {
    label: "Front Office & Operations",
    title: <><span>Everything your front desk needs.</span> <GradientText variant='blue'>One screen.</GradientText></>,
    desc: "StayStack's PMS puts your entire operation in one place — reservations, room management, housekeeping, guest requests, and maintenance, all connected and updating in real-time so nothing falls through the cracks.",
    features: [
      { icon: Building2, text: "Centralised property, room & brand setup across multiple locations" },
      { icon: ClipboardList, text: "Unified reservations — OTA, direct, corporate, walk-in, all in one view" },
      { icon: BedDouble, text: "Live room status sync with housekeeping and maintenance in real-time" },
      { icon: Clock, text: "Full stay lifecycle — check-in to departure with SLA-tracked service tickets" },
    ],
    cta: { label: "Explore Front Office", href: "/platform/pms" },
    screenshot: <FrontOfficeScreenshot />,
    color: "blue",
  },
  {
    label: "Leads & Business Growth",
    title: <><span>Turn every enquiry</span> <GradientText variant='pink'>into a booking.</GradientText></>,
    desc: "StayStack gives your sales team a built-in CRM designed for hospitality — multi-source lead capture, automated follow-ups, and conversion analytics in a single pipeline. Stop losing bookings to slow response times.",
    features: [
      { icon: PhoneCall, text: "Multi-source lead capture — website, WhatsApp, calls & campaigns in one pipeline" },
      { icon: Mail, text: "Automated follow-ups via WhatsApp, SMS & email so no enquiry goes cold" },
      { icon: Users, text: "Full conversation history per lead — calls, messages, notes & documents" },
      { icon: PieChart, text: "Conversion analytics and team performance metrics" },
    ],
    cta: { label: "Explore Leads & CRM", href: "/platform/crm" },
    screenshot: <LeadsScreenshot />,
    color: "pink",
  },
];

const COLOR_MAP = {
  blue: { iconBg: "bg-blue-4/40", iconText: "text-blue" },
  pink: { iconBg: "bg-pink-3/60", iconText: "text-pink" },
  gold: { iconBg: "bg-gold-3/50", iconText: "text-gold" },
};

function SpotlightBlock({ section, blockRef }) {
  const { iconBg, iconText } = COLOR_MAP[section.color];

  return (
    <div ref={blockRef} className='py-12 md:py-16 flex flex-col gap-6'>
      <SectionLabel>{section.label}</SectionLabel>
      <h2 className='font-display font-bold text-display-md text-text tracking-tight leading-tight'>
        {section.title}
      </h2>
      <p className='text-text-3 text-[16px] leading-relaxed'>{section.desc}</p>

      <ul className='flex flex-col gap-5'>
        {section.features.map(({ icon: Icon, text }) => (
          <li key={text} className='flex items-start gap-4'>
            <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5", iconBg)}>
              <Icon className={cn("w-4 h-4", iconText)} />
            </div>
            <span className='text-[15px] text-text-2 leading-relaxed pt-1.5'>{text}</span>
          </li>
        ))}
      </ul>

      {section.cta && (
        <div>
          <Button variant='primary' href={section.cta.href} className='mt-2'>
            {section.cta.label} <ArrowRight className='w-4 h-4' />
          </Button>
        </div>
      )}

      {/* Mobile screenshot pills */}
      <div className='lg:hidden'>
        <MobileFeaturePills
          color={section.color}
          items={section.features.map((f) => f.text.split(" ").slice(0, 4).join(" "))}
        />
      </div>
    </div>
  );
}

function StickySpotlights() {
  const [active, setActive] = useState(0);
  const blockRefs = useRef([]);

  useEffect(() => {
    function onScroll() {
      const vh = window.innerHeight;
      // Which block overlaps most with the middle band (20%–80%) of the viewport
      let bestIdx = 0;
      let bestOverlap = -1;

      blockRefs.current.forEach((el, i) => {
        if (!el) return;
        const { top, bottom } = el.getBoundingClientRect();
        const bandTop = vh * 0.2;
        const bandBot = vh * 0.8;
        const overlap = Math.max(0, Math.min(bottom, bandBot) - Math.max(top, bandTop));
        if (overlap > bestOverlap) {
          bestOverlap = overlap;
          bestIdx = i;
        }
      });

      setActive((prev) => (prev === bestIdx ? prev : bestIdx));
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className='bg-bg'>
      <Container size='xl'>
        <div className='lg:grid lg:grid-cols-2 lg:gap-16'>
          {/* Left: stacked scrolling content */}
          <div>
            {SPOTLIGHT_DATA.map((section, i) => (
              <Fragment key={i}>
                <SpotlightBlock
                  section={section}
                  blockRef={(el) => { blockRefs.current[i] = el; }}
                />
                {i < SPOTLIGHT_DATA.length - 1 && (
                  <div className='border-t border-border' />
                )}
              </Fragment>
            ))}
          </div>

          {/* Right: sticky screenshot panel (desktop only) */}
          <div className='hidden lg:block'>
            <div className='sticky top-0 h-screen flex items-center w-full'>
              <AnimatePresence mode='wait'>
                <motion.div
                  key={active}
                  className='w-full'
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  {SPOTLIGHT_DATA[active].screenshot}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   GUEST JOURNEY TIMELINE
───────────────────────────────────────────────────────── */
function GuestJourney() {
  const steps = [
    { icon: Calendar, label: "Pre-arrival", items: ["Booking confirmation", "Upsell email", "Digital check-in form", "KYC verification"] },
    { icon: Key, label: "Arrival", items: ["QR-based check-in", "Room assignment", "Welcome WhatsApp", "Digital room key"] },
    { icon: Bell, label: "In-stay", items: ["Service requests", "F&B ordering via QR", "Housekeeping triggers", "Upsell offers"] },
    { icon: CreditCard, label: "Departure", items: ["Express checkout", "Auto invoice", "Loyalty points credited", "Feedback request"] },
    { icon: Star, label: "Post-stay", items: ["Review nudge", "Re-engagement email", "Loyalty tier update", "Referral incentive"] },
  ];
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const stepColors = [
    { iconBg: "bg-blue-4/40", iconColor: "text-blue", checkColor: "text-blue" },
    { iconBg: "bg-mint-bg", iconColor: "text-mint-accent", checkColor: "text-mint-accent" },
    { iconBg: "bg-gold-3/60", iconColor: "text-gold", checkColor: "text-gold" },
    { iconBg: "bg-pink-3/60", iconColor: "text-pink", checkColor: "text-pink" },
    { iconBg: "bg-bg-3 border border-border", iconColor: "text-navy", checkColor: "text-navy" },
  ];

  return (
    <section className='py-20 md:py-28 bg-bg-2' ref={ref}>
      <Container size='xl'>
        <FadeUp className='text-center mb-14'>
          <SectionLabel className='mb-3'>Guest Journey</SectionLabel>
          <h2 className='font-display font-bold text-display-md text-text tracking-tight'>One guest. <GradientText variant='pink'>One seamless experience.</GradientText></h2>
          <p className='text-text-3 text-base mt-4 max-w-xl mx-auto leading-relaxed'>
            StayStack automates every stage of the guest lifecycle so nothing slips through the cracks.
          </p>
        </FadeUp>

        {/* Cards + circular arrow badges */}
        <div className='relative'>
          <motion.div
            className='grid grid-cols-1 md:grid-cols-5 gap-px bg-border rounded-2xl overflow-hidden'
            variants={stagger.container}
            initial='hidden'
            animate={inView ? "visible" : "hidden"}
          >
            {steps.map((step, i) => {
              const Icon = step.icon;
              const { iconBg, iconColor, checkColor } = stepColors[i];
              return (
                <motion.div key={i} variants={stagger.item} className='bg-card p-6 flex flex-col gap-0'>
                  <div className='flex items-center gap-3 mb-3'>
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", iconBg)}>
                      <Icon className={cn("w-5 h-5", iconColor)} />
                    </div>
                    <div>
                      <p className='text-[10px] font-bold text-text-4 uppercase tracking-widest'>Step {i + 1}</p>
                      <p className='font-display font-semibold text-text text-[14px]'>{step.label}</p>
                    </div>
                  </div>
                  {/* Hairline separator */}
                  <div className='border-t border-border mb-3' />
                  <ul className='flex flex-col gap-2'>
                    {step.items.map((item) => (
                      <li key={item} className='flex items-center gap-2 text-[12px] text-text-3'>
                        <Check className={cn("w-3 h-3 shrink-0", checkColor)} strokeWidth={2.5} />{item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Circular arrow badges between cards (desktop) */}
          {[1, 2, 3, 4].map((col) => (
            <div
              key={col}
              className='hidden md:flex absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 w-8 h-8 rounded-full bg-white border-2 border-blue/20 shadow-md items-center justify-center'
              style={{ left: `${(col / 5) * 100}%` }}
            >
              <ArrowRight className='w-3.5 h-3.5 text-blue' />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   FINAL CTA — dark aurora theme
───────────────────────────────────────────────────────── */
function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <section
      ref={ref}
      className='relative overflow-hidden py-24 md:py-32'
      style={{ background: "#07080f" }}
    >
      {/* Aurora glow layers */}
      <div className='absolute inset-0 pointer-events-none'>
        <div
          className='absolute rounded-full blur-3xl opacity-40'
          style={{
            width: "50%", height: "80%",
            top: "10%", left: "5%",
            background: "radial-gradient(ellipse, rgba(30,80,220,0.6) 0%, transparent 70%)",
          }}
        />
        <div
          className='absolute rounded-full blur-3xl opacity-30'
          style={{
            width: "45%", height: "70%",
            top: "20%", right: "5%",
            background: "radial-gradient(ellipse, rgba(100,40,180,0.5) 0%, transparent 70%)",
          }}
        />
        <div
          className='absolute rounded-full blur-3xl opacity-20'
          style={{
            width: "60%", height: "50%",
            bottom: "0%", left: "20%",
            background: "radial-gradient(ellipse, rgba(0,160,120,0.4) 0%, transparent 70%)",
          }}
        />
      </div>

      <Container size='md'>
        <motion.div
          className='relative text-center flex flex-col items-center gap-7'
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <Badge variant='blue' dot>Ready to make the switch?</Badge>

          <h2 className='font-display font-bold text-display-md text-white leading-tight tracking-tight max-w-2xl'>
            See StayStack running your hotel — live, in 30 minutes.
          </h2>

          <p className='text-white/50 text-[15px] leading-relaxed max-w-lg'>
            Book a personalised demo with our team. We&apos;ll show you exactly how StayStack works for your property type and answer every question you have.
          </p>

          <motion.div
            className='flex flex-wrap justify-center gap-3 mt-2'
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          >
            <Button size='lg' href='/contact' className='bg-white text-navy hover:bg-white/90 shadow-lg'>
              Book a Demo <ArrowRight className='w-4 h-4' />
            </Button>
            <Link
              href='/pricing'
              className='inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold text-white/80 hover:text-white border border-white/20 hover:border-white/40 rounded-xl transition-all'
            >
              View Pricing
            </Link>
          </motion.div>

          <div className='flex flex-wrap justify-center gap-6 text-xs text-white/35 pt-2'>
            <span className='flex items-center gap-1.5'><CheckCircle2 className='w-3.5 h-3.5 text-white/30' /> No setup fees</span>
            <span className='flex items-center gap-1.5'><CheckCircle2 className='w-3.5 h-3.5 text-white/30' /> Go live on Day 1</span>
            <span className='flex items-center gap-1.5'><CheckCircle2 className='w-3.5 h-3.5 text-white/30' /> Dedicated onboarding support</span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   PAGE EXPORT
───────────────────────────────────────────────────────── */
export default function HomePageV3() {
  return (
    <>
      <Hero />
      <LogoMarquee label='Trusted by properties across India' />
      <ReplaceStack />
      <PropertyTypesSection />
      <StickySpotlights />
      <ImpactStatsNew />
      <GuestJourney />
      <TestimonialsNew />
      <IntegrationsHubNew />
      <FinalCTA />
    </>
  );
}
