"use client";

import React from "react";
import Link from "next/link";
import GradientText from "@/components/ui/GradientText";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import SectionLabel from "@/components/ui/SectionLabel";
import { FadeUp, SlideIn, ScaleIn, StaggerContainer, StaggerItem, HeroReveal, WaveSteps } from "@/components/ui/Animate";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ChevronRight, Check, X,
  Building2, Signal, Globe, Bell, BarChart3, TrendingUp, Users, Target,
  Award, Zap, Layers, Shield, Sparkles, UtensilsCrossed, Wrench,
  Calendar, Key, Receipt, LayoutDashboard, RefreshCw, DollarSign,
  Search, Megaphone, Link2, MessageSquare, Star, Monitor, Smartphone,
  Package, CreditCard, Building, Plane, Gift, Ticket, Settings2,
  ClipboardList, Cloud, Mail, BellRing, Network, Lock, FileText, Briefcase,
} from "lucide-react";

/* ── Icon registry ──────────────────────────────────────────── */
const ICONS = {
  Building2, Signal, Globe, Bell, BarChart3, TrendingUp, Users, Target,
  Award, Zap, Layers, Shield, Sparkles, UtensilsCrossed, Wrench,
  Calendar, Key, Receipt, LayoutDashboard, RefreshCw, DollarSign,
  Search, Megaphone, Link2, MessageSquare, Star, Monitor, Smartphone,
  Package, CreditCard, Building, Plane, Gift, Ticket, Settings2,
  ClipboardList, Cloud, Mail, BellRing, Network, Lock, FileText, Briefcase,
};

function Icon({ name, className = "w-5 h-5 text-blue" }) {
  const Comp = ICONS[name] ?? Building2;
  return <Comp className={className} />;
}

/* ─────────────────────────────────────────────────────────────
   PRODUCT WINDOW CHROME
   Used by all UI mockups — looks like a real SaaS product
───────────────────────────────────────────────────────── */
function ProductWindow({ children, className }) {
  return (
    <div className={cn(
      "rounded-xl border border-border shadow-2xl shadow-black/8 overflow-hidden select-none bg-white",
      className
    )}>
      {/* macOS-style titlebar */}
      <div className="h-10 bg-[#1C2333] flex items-center px-4 gap-2 shrink-0">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
        </div>
        <div className="flex-1 mx-3 h-5 rounded-md bg-white/10 max-w-[180px]" />
        <div className="flex gap-1.5 ml-auto">
          {[1,2].map((i) => <div key={i} className="w-5 h-5 rounded bg-white/8" />)}
        </div>
      </div>
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   HERO SCREENSHOT VARIANTS
───────────────────────────────────────────────────────── */
function DashboardShot() {
  const rows = [
    { s: "bg-emerald-50 text-emerald-700 border border-emerald-200", l: "Check-in"  },
    { s: "bg-blue-50 text-blue-700 border border-blue-200",           l: "In-stay"  },
    { s: "bg-amber-50 text-amber-700 border border-amber-200",        l: "Checkout" },
    { s: "bg-emerald-50 text-emerald-700 border border-emerald-200",  l: "Arriving" },
    { s: "bg-slate-100 text-slate-500 border border-slate-200",       l: "Pending"  },
  ];
  return (
    <ProductWindow>
      <div className="p-4 bg-bg-2 flex flex-col gap-3 h-[320px]">
        <div className="grid grid-cols-4 gap-2 shrink-0">
          {[
            { l: "Occupied",  v: "87%",    bar: "from-blue to-navy" },
            { l: "RevPAR",    v: "₹4,280", bar: "from-blue to-blue-2" },
            { l: "Arrivals",  v: "14",     bar: "from-mint-2 to-mint-accent" },
            { l: "In-house",  v: "62",     bar: "from-blue-3 to-blue" },
          ].map((s) => (
            <div key={s.l} className="bg-white rounded-lg p-2.5 border border-border">
              <p className="text-[8px] text-text-4 uppercase tracking-widest">{s.l}</p>
              <p className="text-[13px] font-bold text-text mt-0.5">{s.v}</p>
              <div className="mt-1.5 h-1 bg-bg-3 rounded-full overflow-hidden">
                <div className={cn("h-full rounded-full bg-gradient-to-r w-[70%]", s.bar)} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex-1 bg-white rounded-lg border border-border overflow-hidden">
          <div className="px-3 py-2 border-b border-border bg-bg-2 grid grid-cols-[1fr_auto_auto_auto] gap-3 text-[8px] font-bold uppercase tracking-widest text-text-4">
            <span>Guest</span><span>Room</span><span>Nights</span><span>Status</span>
          </div>
          {rows.map((row, i) => (
            <div key={i} className="px-3 py-2.5 border-b border-border last:border-0 grid grid-cols-[1fr_auto_auto_auto] gap-3 items-center">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-bg-3 shrink-0" />
                <div className="flex-1 h-2.5 bg-bg-3 rounded" />
              </div>
              <div className="w-6 text-center text-[9px] font-semibold text-text-3">{201 + i}</div>
              <div className="w-4 text-center text-[9px] font-semibold text-text-3">{i + 1}</div>
              <span className={cn("text-[7px] px-2 py-0.5 rounded-full font-semibold shrink-0", row.s)}>{row.l}</span>
            </div>
          ))}
        </div>
      </div>
    </ProductWindow>
  );
}

function RevenueShot() {
  const rooms = ["Deluxe", "Executive", "Studio"];
  const days  = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const prices = [
    [5200, 5400, 5800, 6200, 8200, 9500],
    [6800, 7000, 7400, 7900, 10500, 12000],
    [4400, 4600, 4900, 5200, 7000, 8200],
  ];
  return (
    <ProductWindow>
      <div className="p-4 bg-bg-2 flex flex-col gap-3 h-[320px]">
        <div className="grid grid-cols-3 gap-2 shrink-0">
          {[
            { l: "ADR",      v: "₹6,200", c: "text-blue"       },
            { l: "RevPAR",   v: "₹5,394", c: "text-navy"       },
            { l: "Forecast", v: "High",   c: "text-mint-accent" },
          ].map((s) => (
            <div key={s.l} className="bg-white rounded-lg p-2.5 border border-border">
              <p className="text-[8px] text-text-4 uppercase tracking-widest">{s.l}</p>
              <p className={cn("text-[14px] font-bold mt-0.5", s.c)}>{s.v}</p>
            </div>
          ))}
        </div>
        <div className="flex-1 bg-white rounded-lg border border-border overflow-hidden">
          <div className="grid grid-cols-[70px_repeat(6,1fr)] border-b border-border bg-bg-2">
            <div className="p-2 text-[8px] font-bold uppercase text-text-4" />
            {days.map((d) => (
              <div key={d} className="p-2 text-center text-[8px] font-bold uppercase text-text-4">{d}</div>
            ))}
          </div>
          {rooms.map((room, ri) => (
            <div key={room} className="grid grid-cols-[70px_repeat(6,1fr)] border-b border-border last:border-0">
              <div className="p-2 text-[9px] font-semibold text-text flex items-center">{room}</div>
              {prices[ri].map((price, pi) => (
                <div key={pi} className={cn(
                  "p-2 text-center text-[9px] font-semibold flex items-center justify-center",
                  pi >= 4 ? "bg-red-50 text-red-600" : pi >= 2 ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"
                )}>₹{(price / 1000).toFixed(1)}k</div>
              ))}
            </div>
          ))}
        </div>
        <div className="bg-white rounded-lg border border-border p-2.5 shrink-0">
          <p className="text-[8px] font-semibold text-text-4 uppercase tracking-wider mb-1.5">Pickup pace (7 days)</p>
          <div className="flex items-end gap-1 h-6">
            {[30,45,38,60,55,80,70].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm bg-blue" style={{ height: `${h}%`, opacity: 0.5 + h / 200 }} />
            ))}
          </div>
        </div>
      </div>
    </ProductWindow>
  );
}

function GuestShot() {
  const steps = [
    { l: "Booking confirmed",  done: true   },
    { l: "Pre-arrival email",  done: true   },
    { l: "Digital check-in",   active: true },
    { l: "In-stay services",   done: false  },
    { l: "Checkout & invoice", done: false  },
  ];
  return (
    <ProductWindow>
      <div className="p-4 bg-bg-2 flex gap-3 h-[320px]">
        <div className="w-44 flex flex-col gap-2.5 shrink-0">
          <div className="bg-white rounded-lg border border-border p-3 flex-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-full bg-navy flex items-center justify-center text-white font-bold text-xs shrink-0">AK</div>
              <div className="min-w-0">
                <div className="w-20 h-2.5 bg-bg-3 rounded mb-1" />
                <div className="w-14 h-2 bg-bg-3 rounded" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {[
                { i: Calendar, t: "Check-in: Today"     },
                { i: Key,      t: "Room 304 · 3 nights" },
                { i: Star,     t: "Gold · 2,400 pts"    },
              ].map(({ i: I, t }) => (
                <div key={t} className="flex items-center gap-1.5 text-[10px] text-text-3">
                  <I className="w-3 h-3 text-text-4 shrink-0" />{t}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-blue rounded-lg p-3">
            <p className="text-[8px] font-bold text-white/60 uppercase tracking-wider mb-1">Upsell offer</p>
            <p className="text-[11px] font-semibold text-white">Late checkout ₹800</p>
            <div className="flex gap-1.5 mt-2">
              <div className="flex-1 h-5 rounded bg-white text-[8px] font-bold text-blue flex items-center justify-center">Accept</div>
              <div className="flex-1 h-5 rounded bg-white/20 text-[8px] text-white flex items-center justify-center">Decline</div>
            </div>
          </div>
        </div>
        <div className="flex-1 bg-white rounded-lg border border-border p-3">
          <p className="text-[9px] font-semibold text-text-3 uppercase tracking-wide mb-3">Guest Journey</p>
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-2.5 relative">
              <div className={cn(
                "w-5 h-5 rounded-full flex items-center justify-center shrink-0 z-10",
                s.done ? "bg-mint-accent" : s.active ? "bg-blue" : "bg-bg-3 border border-border"
              )}>
                {s.done   && <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />}
                {s.active && <div className="w-2 h-2 rounded-full bg-white" />}
              </div>
              {i < steps.length - 1 && (
                <div className={cn("absolute left-[9px] top-5 w-px h-6", s.done ? "bg-mint-accent/40" : "bg-border")} />
              )}
              <p className={cn("text-[11px] py-3", s.done ? "text-text-4 line-through" : s.active ? "text-text font-semibold" : "text-text-4")}>
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ProductWindow>
  );
}

function ContentShot() {
  const settings = [
    { l: "Direct booking portal",     on: true  },
    { l: "Brand-specific rate plans", on: true  },
    { l: "Auto-publish to channels",  on: true  },
    { l: "Guest data encryption",     on: true  },
    { l: "OTA commission tracking",   on: false },
  ];
  return (
    <ProductWindow>
      <div className="flex h-[320px] bg-bg-2">
        <div className="w-36 border-r border-border bg-[#1C2333] pt-3 flex flex-col gap-0.5 shrink-0">
          {["Overview","Settings","Channels","Branding","Security","Reports"].map((item, i) => (
            <div key={item} className={cn(
              "px-3 py-2 text-[11px] font-medium mx-1.5 rounded",
              i === 1 ? "bg-blue text-white" : "text-white/40"
            )}>{item}</div>
          ))}
        </div>
        <div className="flex-1 p-4 flex flex-col gap-4 overflow-hidden bg-white">
          <div>
            <div className="w-40 h-4 bg-bg-3 rounded mb-1.5" />
            <div className="w-56 h-3 bg-bg-2 rounded" />
          </div>
          <div className="flex-1 rounded-lg border border-border">
            {settings.map((s, i) => (
              <div key={i} className="flex items-center justify-between px-4 py-3 border-b border-border last:border-0">
                <p className="text-[11px] font-medium text-text-2">{s.l}</p>
                <div className={cn("w-9 h-5 rounded-full relative shrink-0", s.on ? "bg-blue" : "bg-bg-3")}>
                  <div className={cn("absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm", s.on ? "right-0.5" : "left-0.5")} />
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 shrink-0">
            <div className="flex-1 h-8 rounded-lg bg-blue flex items-center justify-center text-[10px] font-semibold text-white">Save Changes</div>
            <div className="flex-1 h-8 rounded-lg border border-border flex items-center justify-center text-[10px] font-medium text-text-3">Preview</div>
          </div>
        </div>
      </div>
    </ProductWindow>
  );
}

const SCREENSHOTS = {
  dashboard: DashboardShot,
  revenue:   RevenueShot,
  guest:     GuestShot,
  content:   ContentShot,
};

/* ─────────────────────────────────────────────────────────────
   FEATURE GROUP VISUAL MOCKUPS
   All have a dark app-shell header — looks like a real product
───────────────────────────────────────────────────────── */

/* Sidebar app shell wrapper */
function AppShell({ title, subtitle, statusLabel, statusColor, children }) {
  return (
    <div className="rounded-xl border border-border shadow-2xl shadow-black/8 overflow-hidden select-none bg-white">
      {/* Dark title bar */}
      <div className="bg-[#1C2333] px-5 py-3.5 flex items-center justify-between gap-4">
        <div>
          <p className="text-[9px] font-semibold text-white/40 uppercase tracking-widest">{title}</p>
          <p className="text-sm font-semibold text-white mt-0.5">{subtitle}</p>
        </div>
        {statusLabel && (
          <div className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold shrink-0", statusColor)}>
            <div className="w-1.5 h-1.5 rounded-full bg-current" />
            {statusLabel}
          </div>
        )}
      </div>
      <div className="bg-bg-2">{children}</div>
    </div>
  );
}

/* Visual 0 — Booking calendar */
function BookingCalendarVisual() {
  const rooms = ["Deluxe", "Executive", "Studio", "Suite"];
  const days  = ["M", "T", "W", "T", "F", "S", "S"];
  const grid  = [
    [0, 1, 1, 1, 2, 1, 0],
    [1, 1, 0, 1, 1, 1, 1],
    [0, 0, 2, 1, 1, 3, 0],
    [1, 0, 0, 2, 1, 1, 1],
  ];
  const cellCls = (v) => {
    if (v === 1) return "bg-blue/15 border border-blue/20";
    if (v === 2) return "bg-emerald-100 border border-emerald-300";
    if (v === 3) return "bg-amber-100 border border-amber-300";
    return "bg-white border border-border";
  };
  return (
    <AppShell title="Reservation Calendar" subtitle="June 2025" statusLabel="87% Occupied" statusColor="bg-emerald-500/20 text-emerald-400">
      <div className="p-4 bg-white">
        <div className="grid grid-cols-[56px_repeat(7,1fr)] gap-1 mb-2">
          <div />
          {days.map((d, i) => (
            <div key={i} className="text-center text-[9px] font-bold text-text-4 uppercase">{d}</div>
          ))}
        </div>
        {rooms.map((room, ri) => (
          <div key={room} className="grid grid-cols-[56px_repeat(7,1fr)] gap-1 mb-1.5">
            <div className="text-[10px] font-medium text-text-3 flex items-center truncate">{room}</div>
            {grid[ri].map((val, ci) => (
              <div key={ci} className={cn("h-7 rounded", cellCls(val))} />
            ))}
          </div>
        ))}
        <div className="flex gap-4 mt-4 pt-3 border-t border-border">
          {[
            { c: "bg-blue/15 border-blue/20", l: "Occupied" },
            { c: "bg-emerald-100 border-emerald-300", l: "Arriving" },
            { c: "bg-amber-100 border-amber-300", l: "Checkout" },
          ].map((item) => (
            <div key={item.l} className="flex items-center gap-1.5">
              <div className={cn("w-3 h-3 rounded-sm border", item.c)} />
              <span className="text-[9px] text-text-4">{item.l}</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

/* Visual 1 — Digital check-in */
function CheckInVisual() {
  const steps = [
    { label: "Booking Confirmed", status: "done"    },
    { label: "Pre-arrival Email", status: "done"    },
    { label: "Digital Check-in",  status: "active"  },
    { label: "Key Issued",        status: "pending" },
    { label: "Checkout",          status: "pending" },
  ];
  return (
    <AppShell title="Digital Check-In" subtitle="Room 304 · 3 nights" statusLabel="In Progress" statusColor="bg-blue/20 text-blue-3">
      <div className="p-4 bg-white flex gap-4">
        <div className="flex-1 flex flex-col gap-0">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-3 relative pb-3 last:pb-0">
              {i < steps.length - 1 && (
                <div className={cn("absolute left-[10px] top-5 bottom-0 w-px", s.status === "done" ? "bg-mint-accent/40" : "bg-border")} />
              )}
              <div className={cn(
                "w-5 h-5 rounded-full flex items-center justify-center shrink-0 z-10",
                s.status === "done"   ? "bg-mint-accent" :
                s.status === "active" ? "bg-blue" :
                "bg-bg-3 border border-border"
              )}>
                {s.status === "done"   && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                {s.status === "active" && <div className="w-2 h-2 rounded-full bg-white" />}
              </div>
              <p className={cn(
                "text-[11px] font-medium",
                s.status === "done"   ? "text-text-4 line-through" :
                s.status === "active" ? "text-text font-semibold" :
                "text-text-4"
              )}>{s.label}</p>
            </div>
          ))}
        </div>
        <div className="w-28 shrink-0 flex flex-col gap-2">
          <div className="bg-navy rounded-lg p-3">
            <p className="text-[8px] font-bold text-white/50 uppercase tracking-wide mb-2">ID Verified</p>
            <div className="w-full h-10 bg-white/10 rounded flex items-center justify-center mb-2">
              <div className="w-12 h-7 bg-white/20 rounded" />
            </div>
            <p className="text-[10px] text-white font-semibold">Anjali Kumar</p>
            <p className="text-[8px] text-white/50 mt-0.5">DL: ****8823</p>
          </div>
          <div className="border border-border rounded-lg p-2.5 bg-white">
            <p className="text-[8px] font-bold text-text-4 uppercase tracking-wide">eSignature</p>
            <div className="mt-1.5 h-7 border border-dashed border-border rounded flex items-center justify-center">
              <div className="w-12 h-1.5 bg-text-4/30 rounded-full" />
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-mint-accent/10 border border-mint-accent/20 rounded-lg p-2">
            <Check className="w-3 h-3 text-mint-accent shrink-0" strokeWidth={3} />
            <p className="text-[9px] font-semibold text-mint-accent">Verified</p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* Visual 2 — Folio / invoice */
function FolioVisual() {
  const charges = [
    { label: "Room · Deluxe · 3 nights", amount: "₹12,000" },
    { label: "Restaurant & Bar",          amount: "₹3,200"  },
    { label: "Spa Treatment",             amount: "₹1,500"  },
    { label: "GST (12%)",                 amount: "₹1,980"  },
  ];
  return (
    <AppShell title="Folio #2451" subtitle="Anjali Kumar · Room 304" statusLabel="Auto-settled" statusColor="bg-mint-accent/15 text-mint-accent">
      <div className="p-4 bg-white">
        <div className="rounded-lg border border-border overflow-hidden mb-3">
          {charges.map((c, i) => (
            <div key={i} className="flex items-center justify-between px-4 py-2.5 border-b border-border last:border-0 bg-white">
              <p className="text-[11px] text-text-3">{c.label}</p>
              <p className="text-[11px] font-semibold text-text">{c.amount}</p>
            </div>
          ))}
          <div className="flex items-center justify-between px-4 py-3 bg-navy">
            <p className="text-xs font-bold text-white">Total</p>
            <p className="text-sm font-bold text-white">₹18,680</p>
          </div>
        </div>
        <div className="flex gap-2 mb-3">
          <div className="flex-1 h-8 rounded-lg bg-blue flex items-center justify-center text-[10px] font-semibold text-white">Email Invoice</div>
          <div className="flex-1 h-8 rounded-lg border border-border bg-white flex items-center justify-center text-[10px] font-medium text-text-3">Print</div>
        </div>
        <div className="flex items-center gap-2 p-2.5 rounded-lg bg-bg-2 border border-border">
          <div className="w-4 h-4 rounded-full bg-mint-accent flex items-center justify-center shrink-0">
            <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
          </div>
          <p className="text-[10px] font-medium text-text-2">Reconciled automatically on checkout</p>
        </div>
      </div>
    </AppShell>
  );
}

/* Visual 3 — Live operations */
function OpsVisual() {
  const activities = [
    { text: "Room 201 — Checked out",           time: "2m",  done: true   },
    { text: "Room 308 — Housekeeping complete",  time: "5m",  done: true   },
    { text: "Room 412 — Late checkout request",  time: "8m",  done: false  },
    { text: "Night audit — Scheduled 2:00 AM",  time: "",    done: null   },
  ];
  return (
    <AppShell title="Front Office Dashboard" subtitle="Shift A · Live" statusLabel="Live" statusColor="bg-mint-accent/15 text-mint-accent">
      <div className="p-4 bg-white">
        <div className="grid grid-cols-4 gap-2 mb-4">
          {[
            { l: "Occupied", v: "87%", c: "text-blue"        },
            { l: "Arrivals", v: "14",  c: "text-text"        },
            { l: "Checkouts",v: "6",   c: "text-text"        },
            { l: "In-House", v: "62",  c: "text-mint-accent" },
          ].map((s) => (
            <div key={s.l} className="bg-bg-2 rounded-lg p-2 border border-border text-center">
              <p className="text-[8px] text-text-4 uppercase tracking-wider">{s.l}</p>
              <p className={cn("text-[13px] font-bold mt-0.5", s.c)}>{s.v}</p>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-border overflow-hidden bg-white">
          <div className="px-3 py-2 bg-bg-2 border-b border-border">
            <p className="text-[9px] font-bold text-text-4 uppercase tracking-wide">Recent Activity</p>
          </div>
          {activities.map((a, i) => (
            <div key={i} className="flex items-center gap-2.5 px-3 py-2.5 border-b border-border last:border-0">
              <div className={cn(
                "w-4 h-4 rounded-full flex items-center justify-center shrink-0",
                a.done === true  ? "bg-mint-accent/15" :
                a.done === false ? "bg-amber-100" :
                "bg-bg-3"
              )}>
                {a.done === true  && <Check className="w-2.5 h-2.5 text-mint-accent" strokeWidth={3} />}
                {a.done === false && <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />}
                {a.done === null  && <div className="w-1.5 h-1.5 rounded-full bg-text-4" />}
              </div>
              <p className="flex-1 text-[10px] text-text-3">{a.text}</p>
              {a.time && <p className="text-[9px] text-text-4">{a.time} ago</p>}
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

const GROUP_VISUALS = [BookingCalendarVisual, CheckInVisual, FolioVisual, OpsVisual];

/* ─────────────────────────────────────────────────────────────
   CHANNEL MANAGER VISUALS
───────────────────────────────────────────────────────── */
function OTASyncVisual() {
  const otas = [
    { name: "Booking.com",  rooms: 12, time: "just now" },
    { name: "Expedia",      rooms: 12, time: "2s ago"   },
    { name: "Airbnb",       rooms: 8,  time: "2s ago"   },
    { name: "MakeMyTrip",   rooms: 12, time: "4s ago"   },
    { name: "Agoda",        rooms: 12, time: "4s ago"   },
    { name: "Hotels.com",   rooms: 10, time: "5s ago"   },
  ];
  return (
    <AppShell title="Channel Sync" subtitle="100+ OTAs connected" statusLabel="All Synced" statusColor="bg-mint-accent/15 text-mint-accent">
      <div className="p-4 bg-white">
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[{ l:"Channels", v:"100+" }, { l:"Inventory", v:"12 rooms" }, { l:"Last sync", v:"2s ago" }].map(s=>(
            <div key={s.l} className="bg-bg-2 rounded-lg p-2.5 border border-border text-center">
              <p className="text-[8px] text-text-4 uppercase tracking-wide">{s.l}</p>
              <p className="text-[12px] font-bold text-text mt-0.5">{s.v}</p>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="grid grid-cols-[1fr_auto_auto] bg-bg-2 border-b border-border px-3 py-2 text-[8px] font-bold uppercase tracking-widest text-text-4">
            <span>Channel</span><span>Rooms</span><span>Updated</span>
          </div>
          {otas.map((o,i)=>(
            <div key={i} className="grid grid-cols-[1fr_auto_auto] px-3 py-2.5 border-b border-border last:border-0 items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-bg-3 shrink-0"/>
                <span className="text-[11px] font-medium text-text">{o.name}</span>
              </div>
              <span className="text-[10px] text-text-3">{o.rooms}</span>
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-mint-accent/10 text-mint-accent font-semibold">{o.time}</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function RatePlansVisual() {
  const rooms = ["Deluxe", "Executive", "Studio"];
  const plans = [
    { name: "BAR",       cls: "bg-blue/10 text-blue",        prices: ["₹5,200","₹6,800","₹4,400"] },
    { name: "Non-Refund",cls: "bg-emerald-50 text-emerald-700", prices: ["₹4,680","₹6,120","₹3,960"] },
    { name: "Corporate", cls: "bg-amber-50 text-amber-700",   prices: ["₹4,940","₹6,460","₹4,180"] },
  ];
  return (
    <AppShell title="Rate Plans" subtitle="3 room types · 3 plans">
      <div className="p-4 bg-white">
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="grid grid-cols-[80px_repeat(3,1fr)] bg-bg-2 border-b border-border text-[8px] font-bold uppercase tracking-widest text-text-4">
            <div className="p-2"/>
            {plans.map(p=><div key={p.name} className={cn("p-2 text-center rounded-t-sm", p.cls)}>{p.name}</div>)}
          </div>
          {rooms.map((room,ri)=>(
            <div key={room} className="grid grid-cols-[80px_repeat(3,1fr)] border-b border-border last:border-0">
              <div className="p-3 text-[10px] font-semibold text-text flex items-center">{room}</div>
              {plans.map((p,pi)=>(
                <div key={pi} className="p-3 text-center text-[11px] font-bold text-text">{p.prices[ri]}</div>
              ))}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 mt-3 p-2.5 bg-bg-2 rounded-lg border border-border">
          <div className="w-3.5 h-3.5 rounded-full bg-mint-accent flex items-center justify-center shrink-0">
            <Check className="w-2 h-2 text-white" strokeWidth={3}/>
          </div>
          <p className="text-[10px] text-text-3">Rate parity monitoring active — 0 violations</p>
        </div>
      </div>
    </AppShell>
  );
}

function ChannelBarsVisual() {
  const channels = [
    { name: "Booking.com", pct: 42, rev: "₹1.8L", cls: "bg-bg-3"    },
    { name: "Direct",      pct: 28, rev: "₹1.2L", cls: "bg-blue"    },
    { name: "Expedia",     pct: 15, rev: "₹64K",  cls: "bg-bg-3"    },
    { name: "MakeMyTrip",  pct: 10, rev: "₹43K",  cls: "bg-bg-3"    },
    { name: "Others",      pct:  5, rev: "₹21K",  cls: "bg-bg-3"    },
  ];
  return (
    <AppShell title="Channel Analytics" subtitle="Revenue by source · MTD">
      <div className="p-4 bg-white">
        <div className="flex flex-col gap-3">
          {channels.map((c,i)=>(
            <div key={i}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-medium text-text">{c.name}</span>
                  {c.name==="Direct" && <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-blue/10 text-blue font-semibold">Best margin</span>}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-text-4">{c.rev}</span>
                  <span className="text-[11px] font-bold text-text w-8 text-right">{c.pct}%</span>
                </div>
              </div>
              <div className="h-2 bg-bg-3 rounded-full overflow-hidden">
                <div className={cn("h-full rounded-full", c.cls)} style={{width:`${c.pct}%`}}/>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
          <span className="text-[10px] text-text-4">Total MTD Revenue</span>
          <span className="text-sm font-bold text-text">₹4.3L</span>
        </div>
      </div>
    </AppShell>
  );
}

function MultiBrandDistVisual() {
  const brands = [
    { name: "Budget Stay",     adPr: "₹3,200", otas: 8,  cls:"border-blue/30 bg-blue/5"    },
    { name: "Boutique Plus",   adPr: "₹5,800", otas: 12, cls:"border-navy/30 bg-navy/5"    },
    { name: "Premium Select",  adPr: "₹9,400", otas: 6,  cls:"border-gold/30 bg-gold-3/30" },
  ];
  return (
    <AppShell title="Multi-Brand Distribution" subtitle="1 property · 3 brands">
      <div className="p-4 bg-white">
        <div className="bg-navy rounded-lg p-3 mb-4 text-center">
          <p className="text-[9px] text-white/50 uppercase tracking-widest">Source property</p>
          <p className="text-sm font-bold text-white mt-0.5">The Riverside, Rishikesh</p>
          <p className="text-[10px] text-white/50 mt-0.5">48 rooms · 1 backend</p>
        </div>
        <div className="flex gap-2 mb-1">
          {[1,2,3].map(i=><div key={i} className="flex-1 h-px bg-border"/>)}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {brands.map((b,i)=>(
            <div key={i} className={cn("rounded-lg border p-2.5 text-center", b.cls)}>
              <p className="text-[9px] font-bold text-text leading-tight">{b.name}</p>
              <p className="text-[11px] font-bold text-text mt-1">{b.adPr}</p>
              <p className="text-[8px] text-text-4 mt-0.5">ADR</p>
              <div className="mt-2 text-[8px] text-text-4">{b.otas} OTAs</div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 mt-3 p-2 bg-bg-2 rounded-lg border border-border">
          <Check className="w-3 h-3 text-mint-accent shrink-0"/>
          <p className="text-[9px] text-text-3">Zero duplication · Managed from one backend</p>
        </div>
      </div>
    </AppShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   BOOKING ENGINE VISUALS
───────────────────────────────────────────────────────── */
function BookingWidgetVisual() {
  return (
    <AppShell title="Direct Booking Engine" subtitle="yourbrand.com/book">
      <div className="p-4 bg-white">
        <div className="rounded-xl border border-border overflow-hidden">
          <div className="bg-navy px-4 py-3 flex items-center justify-between">
            <div className="w-24 h-5 bg-white/20 rounded"/>
            <span className="text-[10px] text-white/60 font-medium">Best Rate Guaranteed</span>
          </div>
          <div className="p-4 flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="border border-border rounded-lg p-2.5">
                <p className="text-[8px] text-text-4 uppercase tracking-wide">Check-in</p>
                <p className="text-[12px] font-bold text-text mt-0.5">14 Jun 2025</p>
              </div>
              <div className="border border-border rounded-lg p-2.5">
                <p className="text-[8px] text-text-4 uppercase tracking-wide">Check-out</p>
                <p className="text-[12px] font-bold text-text mt-0.5">17 Jun 2025</p>
              </div>
            </div>
            <div className="border border-border rounded-lg p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold text-text">Deluxe Room</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[10px] text-text-4 line-through">OTA ₹6,200</span>
                    <span className="text-[11px] font-bold text-mint-accent">Direct ₹5,500</span>
                  </div>
                </div>
                <span className="text-[9px] px-2 py-1 rounded-full bg-mint-accent/10 text-mint-accent font-bold">Save 11%</span>
              </div>
            </div>
            <div className="h-9 rounded-lg bg-blue flex items-center justify-center">
              <span className="text-[11px] font-bold text-white">Book Direct — Best Price</span>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function ConversionVisual() {
  return (
    <AppShell title="Conversion Optimizer" subtitle="Higher direct booking rate">
      <div className="p-4 bg-white">
        <div className="rounded-xl border border-border overflow-hidden">
          <div className="relative">
            <div className="h-20 bg-bg-3 flex items-center justify-center">
              <span className="text-[9px] text-text-4">Room photo</span>
            </div>
            <div className="absolute top-2 left-2 bg-red-500 text-white text-[8px] font-bold px-2 py-0.5 rounded-full">Only 2 rooms left</div>
            <div className="absolute top-2 right-2 bg-white/90 text-text-3 text-[8px] font-medium px-2 py-0.5 rounded-full border border-border">4 people viewing</div>
          </div>
          <div className="p-3">
            <p className="text-[12px] font-bold text-text">Deluxe Sea View</p>
            <div className="flex items-center gap-1 mt-1">
              {[1,2,3,4,5].map(i=><Star key={i} className="w-2.5 h-2.5 fill-gold text-gold"/>)}
              <span className="text-[9px] text-text-4 ml-1">4.8 (284 reviews)</span>
            </div>
            <div className="flex items-center gap-3 mt-2">
              <div>
                <p className="text-[9px] text-text-4 line-through">OTA: ₹6,200/night</p>
                <p className="text-[14px] font-bold text-text">₹5,500 <span className="text-[9px] font-normal text-text-4">/night</span></p>
              </div>
              <div className="ml-auto h-7 px-3 rounded-lg bg-blue flex items-center justify-center">
                <span className="text-[10px] font-bold text-white">Book Now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function BookingFunnelVisual() {
  const steps = [
    { label: "Visitors",          val: "4,820", pct: 100 },
    { label: "Searched",          val: "2,140", pct: 44  },
    { label: "Room Selected",     val: "891",   pct: 18  },
    { label: "Checkout Started",  val: "312",   pct: 6.5 },
    { label: "Booked",            val: "187",   pct: 3.9 },
  ];
  return (
    <AppShell title="Booking Funnel" subtitle="Last 30 days">
      <div className="p-4 bg-white flex flex-col gap-2">
        {steps.map((s,i)=>(
          <div key={i}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-medium text-text">{s.label}</span>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold text-text">{s.val}</span>
                {i===steps.length-1 && <span className="text-[9px] px-2 py-0.5 rounded-full bg-blue/10 text-blue font-bold">3.9% CVR</span>}
              </div>
            </div>
            <div className="h-5 bg-bg-3 rounded-md overflow-hidden">
              <div className={cn("h-full rounded-md", i===3||i===4 ? "bg-blue" : "bg-navy/60")} style={{width:`${s.pct}%`}}/>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   REVENUE MANAGEMENT VISUALS
───────────────────────────────────────────────────────── */
function DynamicPricingVisual() {
  const rules = [
    { trigger: "Occupancy > 80%",    action: "+15% BAR",  active: true  },
    { trigger: "7 days lead time",   action: "−10%",      active: true  },
    { trigger: "Weekend + Event",    action: "+25% BAR",  active: true  },
  ];
  return (
    <AppShell title="Dynamic Pricing Rules" subtitle="3 rules active">
      <div className="p-4 bg-white">
        <div className="flex flex-col gap-2 mb-4">
          {rules.map((r,i)=>(
            <div key={i} className="flex items-center gap-2 p-3 rounded-lg border border-border bg-bg-2">
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-text-4 uppercase tracking-wide">If</p>
                <p className="text-[11px] font-semibold text-text">{r.trigger}</p>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-text-4 shrink-0"/>
              <div className="shrink-0">
                <p className="text-[10px] text-text-4 uppercase tracking-wide">Then</p>
                <p className="text-[11px] font-bold text-blue">{r.action}</p>
              </div>
              <div className="w-2 h-2 rounded-full bg-mint-accent shrink-0 ml-1"/>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-border bg-white p-3">
          <p className="text-[9px] text-text-4 uppercase tracking-wide mb-1">Tonight's calculated rate</p>
          <div className="flex items-center gap-3">
            <div>
              <p className="text-[10px] text-text-4 line-through">Base: ₹5,500</p>
              <p className="text-xl font-bold text-blue">₹6,325</p>
            </div>
            <div className="ml-auto flex items-center gap-1 bg-mint-accent/10 border border-mint-accent/20 rounded-lg px-2.5 py-1.5">
              <TrendingUp className="w-3 h-3 text-mint-accent"/>
              <span className="text-[10px] font-bold text-mint-accent">+15% applied</span>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function CompetitorRatesVisual() {
  const rows = [
    { period:"Tonight",    you:"₹5,800", a:"₹6,200", b:"₹5,600", status:"leading" },
    { period:"Tomorrow",   you:"₹5,800", a:"₹5,400", b:"₹5,900", status:"check"   },
    { period:"Weekend",    you:"₹7,200", a:"₹7,800", b:"₹7,000", status:"leading" },
  ];
  return (
    <AppShell title="Market Intelligence" subtitle="Competitor rates · Daily">
      <div className="p-4 bg-white">
        <div className="rounded-lg border border-border overflow-hidden mb-3">
          <div className="grid grid-cols-[80px_1fr_1fr_1fr_auto] bg-bg-2 border-b border-border text-[8px] font-bold uppercase tracking-widest text-text-4 px-3 py-2 gap-2">
            <span>Period</span><span>You</span><span>Comp A</span><span>Comp B</span><span>Status</span>
          </div>
          {rows.map((r,i)=>(
            <div key={i} className="grid grid-cols-[80px_1fr_1fr_1fr_auto] px-3 py-2.5 border-b border-border last:border-0 gap-2 items-center">
              <span className="text-[10px] font-medium text-text">{r.period}</span>
              <span className="text-[11px] font-bold text-blue">{r.you}</span>
              <span className="text-[10px] text-text-3">{r.a}</span>
              <span className="text-[10px] text-text-3">{r.b}</span>
              <span className={cn("text-[8px] px-1.5 py-0.5 rounded-full font-semibold", r.status==="leading" ? "bg-mint-accent/10 text-mint-accent" : "bg-amber-50 text-amber-700")}>{r.status==="leading"?"Lead":"Review"}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 p-2.5 bg-bg-2 rounded-lg border border-border">
          <div className="w-3.5 h-3.5 rounded-full bg-mint-accent flex items-center justify-center shrink-0">
            <Check className="w-2 h-2 text-white" strokeWidth={3}/>
          </div>
          <p className="text-[10px] text-text-3">Rate parity: 0 violations detected today</p>
        </div>
      </div>
    </AppShell>
  );
}

function GroupQuoteVisual() {
  return (
    <AppShell title="Group Quotation" subtitle="Corporate inquiry #42">
      <div className="p-4 bg-white">
        <div className="rounded-lg border border-border overflow-hidden mb-3">
          <div className="bg-bg-2 border-b border-border px-4 py-3">
            <p className="text-[11px] font-bold text-text">TechCorp India — Annual Offsite</p>
            <p className="text-[10px] text-text-3 mt-0.5">28 pax · 3 nights · 14–17 Jun 2025</p>
          </div>
          <div className="p-3 flex flex-col gap-2">
            {[
              { room:"Deluxe", qty:"20", rate:"₹4,800", total:"₹2,88,000" },
              { room:"Executive", qty:"8", rate:"₹6,200", total:"₹1,48,800" },
            ].map((r,i)=>(
              <div key={i} className="flex items-center justify-between text-[10px]">
                <span className="text-text">{r.room} × {r.qty}</span>
                <span className="text-text-3">{r.rate}/night</span>
                <span className="font-bold text-text">{r.total}</span>
              </div>
            ))}
            <div className="border-t border-border pt-2 flex items-center justify-between">
              <span className="text-[10px] font-bold text-text">Total (3 nights)</span>
              <span className="text-sm font-bold text-navy">₹13,10,400</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 p-2 bg-amber-50 border border-amber-200 rounded-lg mb-3">
          <DollarSign className="w-3.5 h-3.5 text-amber-600 shrink-0"/>
          <p className="text-[10px] text-amber-700">Displacement cost: ₹28,000 — group is profitable</p>
        </div>
        <div className="h-8 rounded-lg bg-blue flex items-center justify-center">
          <span className="text-[11px] font-bold text-white">Send Quote via WhatsApp / Email</span>
        </div>
      </div>
    </AppShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   GUEST EXPERIENCE VISUALS
───────────────────────────────────────────────────────── */
function WhatsAppVisual() {
  const msgs = [
    { from:"bot", text:"Hi Anjali! Your booking at The Riverside is confirmed ✓", time:"10:02 AM" },
    { from:"bot", text:"Your check-in is tomorrow at 2 PM. Here's your digital key 🗝️", time:"9:00 AM" },
    { from:"bot", text:"We have a room upgrade to Suite available for ₹500. Interested?", time:"9:01 AM" },
    { from:"user", text:"Yes please! 🙌", time:"9:03 AM" },
  ];
  return (
    <AppShell title="WhatsApp Automation" subtitle="Pre-arrival sequence">
      <div className="p-3 bg-[#ECE5DD] flex flex-col gap-2.5 min-h-[220px]">
        {msgs.map((m,i)=>(
          <div key={i} className={cn("flex", m.from==="user" ? "justify-end" : "justify-start")}>
            <div className={cn("rounded-xl px-3 py-2 max-w-[75%] shadow-sm", m.from==="user" ? "bg-[#DCF8C6] rounded-br-sm" : "bg-white rounded-bl-sm")}>
              {m.from==="bot" && <p className="text-[8px] font-bold text-blue mb-0.5">StayStack · Automated</p>}
              <p className="text-[11px] text-[#111] leading-relaxed">{m.text}</p>
              <p className="text-[8px] text-text-4 text-right mt-0.5">{m.time} {m.from==="user" && "✓✓"}</p>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}

function LoyaltyCardVisual() {
  return (
    <AppShell title="Loyalty Dashboard" subtitle="Gold Member · Anjali Kumar">
      <div className="p-4 bg-white">
        <div className="rounded-xl bg-gradient-to-br from-navy to-blue-2 p-4 mb-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2"/>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[9px] text-white/50 uppercase tracking-widest">Member</p>
              <p className="text-sm font-bold text-white mt-0.5">Anjali Kumar</p>
            </div>
            <div className="px-2.5 py-1 rounded-full bg-gold text-white text-[9px] font-bold">GOLD</div>
          </div>
          <div className="mt-3">
            <p className="text-[9px] text-white/50">Available Points</p>
            <p className="text-2xl font-bold text-white">2,480</p>
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1">
              <p className="text-[8px] text-white/50">Progress to Platinum</p>
              <p className="text-[8px] text-white/60">520 pts needed</p>
            </div>
            <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-gold rounded-full" style={{width:"83%"}}/>
            </div>
          </div>
        </div>
        <p className="text-[9px] font-bold text-text-4 uppercase tracking-widest mb-2">Gold Benefits</p>
        <div className="flex flex-col gap-1.5">
          {["Late checkout (2 PM)","Room upgrade token (1/year)","10% F&B discount"].map((b,i)=>(
            <div key={i} className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-gold shrink-0"/>
              <span className="text-[11px] text-text-2">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function UpsellOffersVisual() {
  const offers = [
    { title:"Early Check-In",  price:"₹400",  tag:"Available",       tagCls:"bg-mint-accent/10 text-mint-accent" },
    { title:"Upgrade to Suite",price:"₹600",  tag:"Only 1 left!",    tagCls:"bg-red-50 text-red-500"             },
    { title:"Airport Transfer",price:"₹800",  tag:"Popular",         tagCls:"bg-blue/10 text-blue"              },
  ];
  return (
    <AppShell title="Upsell Engine" subtitle="Pre-arrival offers · Active">
      <div className="p-4 bg-white">
        <div className="flex flex-col gap-2 mb-4">
          {offers.map((o,i)=>(
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-border bg-bg-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-[11px] font-semibold text-text">{o.title}</p>
                  <span className={cn("text-[8px] font-bold px-1.5 py-0.5 rounded-full", o.tagCls)}>{o.tag}</span>
                </div>
                <p className="text-[12px] font-bold text-navy mt-0.5">{o.price}</p>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <div className="h-6 px-2.5 rounded bg-blue text-white text-[9px] font-bold flex items-center">Accept</div>
                <div className="h-6 px-2.5 rounded border border-border text-text-3 text-[9px] flex items-center">Skip</div>
              </div>
            </div>
          ))}
        </div>
        <div className="p-3 rounded-lg bg-mint-accent/8 border border-mint-accent/20 flex items-center justify-between">
          <p className="text-[10px] text-mint-accent font-semibold">Revenue generated via upsell</p>
          <p className="text-sm font-bold text-mint-accent">₹1,84,000 MTD</p>
        </div>
      </div>
    </AppShell>
  );
}

function ReviewFeedVisual() {
  const reviews = [
    { platform:"Google",      stars:5, excerpt:"Exceptional service. Staff went above and beyond.", status:"Replied"         },
    { platform:"TripAdvisor", stars:4, excerpt:"Great location, clean rooms. Breakfast could improve.", status:"Pending reply" },
    { platform:"Booking.com", stars:5, excerpt:"Perfect stay! Will definitely come back next year.",   status:"Replied"        },
  ];
  return (
    <AppShell title="Review Management" subtitle="4.6 avg · 12 pending replies">
      <div className="p-4 bg-white">
        <div className="flex items-center justify-between mb-4 p-3 bg-bg-2 rounded-lg border border-border">
          <div>
            <p className="text-[9px] text-text-4 uppercase tracking-wide">Overall Rating</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <p className="text-xl font-bold text-text">4.6</p>
              <div className="flex gap-0.5">{[1,2,3,4,5].map(i=><Star key={i} className="w-3 h-3 fill-gold text-gold"/>)}</div>
            </div>
          </div>
          <span className="text-[9px] px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 font-semibold">12 pending replies</span>
        </div>
        <div className="flex flex-col gap-2">
          {reviews.map((r,i)=>(
            <div key={i} className="p-3 rounded-lg border border-border bg-white">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-text">{r.platform}</span>
                  <div className="flex gap-0.5">{Array.from({length:r.stars}).map((_,j)=><Star key={j} className="w-2.5 h-2.5 fill-gold text-gold"/>)}</div>
                </div>
                <span className={cn("text-[8px] font-semibold px-1.5 py-0.5 rounded-full", r.status==="Replied" ? "bg-mint-accent/10 text-mint-accent" : "bg-amber-50 text-amber-600")}>{r.status}</span>
              </div>
              <p className="text-[10px] text-text-3 leading-relaxed">{r.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   CRM VISUALS
───────────────────────────────────────────────────────── */
function LeadPipelineVisual() {
  const cols = [
    { label:"New",           count:5, cls:"text-blue",  leads:[{co:"Infosys",val:"₹4.2L"},{co:"TCS Offsite",val:"₹2.8L"}] },
    { label:"Contacted",     count:3, cls:"text-navy",  leads:[{co:"Wipro Ltd",val:"₹1.9L"},{co:"HCL Tech",val:"₹3.1L"}] },
    { label:"Proposal Sent", count:2, cls:"text-gold",  leads:[{co:"Deloitte",val:"₹5.6L"}] },
    { label:"Confirmed",     count:1, cls:"text-mint-accent", leads:[{co:"KPMG Annual",val:"₹8.2L"}] },
  ];
  return (
    <AppShell title="Sales Pipeline" subtitle="Corporate & Group leads">
      <div className="p-3 bg-white">
        <div className="grid grid-cols-4 gap-2">
          {cols.map((c,i)=>(
            <div key={i} className="bg-bg-2 rounded-lg p-2 border border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[9px] font-bold text-text-3 uppercase tracking-wide">{c.label}</p>
                <span className={cn("text-[9px] font-bold", c.cls)}>{c.count}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                {c.leads.map((l,j)=>(
                  <div key={j} className="bg-white rounded p-1.5 border border-border">
                    <p className="text-[9px] font-semibold text-text leading-tight">{l.co}</p>
                    <p className="text-[8px] text-text-4 mt-0.5">{l.val}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function EmailCampaignVisual() {
  return (
    <AppShell title="Email Campaign" subtitle="Monsoon Special · Sent 2 days ago">
      <div className="p-4 bg-white">
        <div className="grid grid-cols-4 gap-2 mb-4">
          {[
            { l:"Sent",    v:"1,240", c:"text-text"         },
            { l:"Opened",  v:"42%",   c:"text-blue"         },
            { l:"Clicked", v:"18%",   c:"text-navy"         },
            { l:"Revenue", v:"₹84K",  c:"text-mint-accent"  },
          ].map(s=>(
            <div key={s.l} className="bg-bg-2 rounded-lg p-2.5 border border-border text-center">
              <p className="text-[8px] text-text-4 uppercase tracking-wide">{s.l}</p>
              <p className={cn("text-[12px] font-bold mt-0.5", s.c)}>{s.v}</p>
            </div>
          ))}
        </div>
        <div className="bg-bg-2 rounded-lg border border-border p-3">
          <p className="text-[9px] font-semibold text-text-4 uppercase tracking-wide mb-2">Opens by day</p>
          <div className="flex items-end gap-1 h-10">
            {[20,85,92,68,45,32,28].map((h,i)=>(
              <div key={i} className="flex-1 rounded-t bg-blue" style={{height:`${h}%`, opacity: 0.4 + h/200}}/>
            ))}
          </div>
          <div className="flex justify-between mt-1">
            {["M","T","W","T","F","S","S"].map((d,i)=><span key={i} className="text-[8px] text-text-4">{d}</span>)}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function WhatsAppBroadcastVisual() {
  return (
    <AppShell title="WhatsApp Broadcast" subtitle="Loyalty Members · 184 recipients">
      <div className="p-4 bg-white">
        <div className="rounded-lg border border-border bg-bg-2 p-3 mb-3">
          <p className="text-[9px] font-bold text-text-4 uppercase tracking-wide mb-2">Segment</p>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gold/20 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 text-gold"/>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-text">Gold loyalty members</p>
              <p className="text-[9px] text-text-4">184 contacts</p>
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-[#ECE5DD] p-3 mb-3">
          <p className="text-[9px] font-bold text-text-4 mb-1.5">Message preview</p>
          <div className="bg-white rounded-xl rounded-bl-sm px-3 py-2 shadow-sm inline-block">
            <p className="text-[10px] text-[#111] leading-relaxed">Hi {"{name}"}! As a Gold member, enjoy 20% off your next stay. Use code GOLD20. Valid till Jun 30. 🎉</p>
            <p className="text-[8px] text-text-4 text-right mt-0.5">10:00 AM ✓✓</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { l:"Delivered", v:"181", c:"text-text"        },
            { l:"Read",      v:"142", c:"text-blue"        },
            { l:"Replied",   v:"23",  c:"text-mint-accent" },
          ].map(s=>(
            <div key={s.l} className="bg-bg-2 rounded-lg p-2 border border-border text-center">
              <p className="text-[8px] text-text-4 uppercase">{s.l}</p>
              <p className={cn("text-[13px] font-bold", s.c)}>{s.v}</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function AffiliateVisual() {
  const rows = [
    { name:"TravelWithRiya",  clicks:842, bookings:38, rev:"₹2.1L", pct:"10%", top:true  },
    { name:"HotelDealsBlog",  clicks:521, bookings:19, rev:"₹98K",  pct:"10%", top:false },
    { name:"CorpTravelIndia", clicks:314, bookings:24, rev:"₹1.4L", pct:"8%",  top:false },
    { name:"SunsetGetaways",  clicks:188, bookings:9,  rev:"₹44K",  pct:"10%", top:false },
  ];
  return (
    <AppShell title="Affiliate Program" subtitle="Partner performance · This month">
      <div className="p-4 bg-white">
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="grid grid-cols-[1fr_auto_auto_auto_auto] bg-bg-2 border-b border-border text-[8px] font-bold uppercase tracking-widest text-text-4 px-3 py-2 gap-3">
            <span>Partner</span><span>Clicks</span><span>Bkgs</span><span>Revenue</span><span>Rate</span>
          </div>
          {rows.map((r,i)=>(
            <div key={i} className={cn("grid grid-cols-[1fr_auto_auto_auto_auto] px-3 py-2.5 border-b border-border last:border-0 gap-3 items-center", r.top && "bg-blue/4")}>
              <div className="flex items-center gap-1.5">
                {r.top && <Star className="w-3 h-3 fill-gold text-gold shrink-0"/>}
                <span className="text-[10px] font-medium text-text truncate">{r.name}</span>
              </div>
              <span className="text-[10px] text-text-3">{r.clicks}</span>
              <span className="text-[10px] font-semibold text-text">{r.bookings}</span>
              <span className="text-[10px] font-bold text-navy">{r.rev}</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-bg-3 text-text-3 font-semibold">{r.pct}</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   ANALYTICS VISUALS
───────────────────────────────────────────────────────── */
function GMDashboardVisual() {
  return (
    <AppShell title="GM Dashboard" subtitle="Today · 11 Apr 2025">
      <div className="p-4 bg-white">
        <div className="grid grid-cols-4 gap-2 mb-4">
          {[
            { l:"Occupancy", v:"87%",    delta:"+12%", c:"text-blue"        },
            { l:"Check-ins", v:"14",     delta:"+3",   c:"text-text"        },
            { l:"Check-outs",v:"6",      delta:"—",    c:"text-text"        },
            { l:"Revenue",   v:"₹48.2K", delta:"+8%",  c:"text-mint-accent" },
          ].map(s=>(
            <div key={s.l} className="bg-bg-2 rounded-lg p-2.5 border border-border">
              <p className="text-[8px] text-text-4 uppercase tracking-wide">{s.l}</p>
              <p className={cn("text-[13px] font-bold mt-0.5", s.c)}>{s.v}</p>
              <p className="text-[8px] text-mint-accent mt-0.5">{s.delta} vs yesterday</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-[9px] font-bold text-text-4 uppercase tracking-widest">Attention needed</p>
          {[
            { text:"2 maintenance tickets open", urgent:true  },
            { text:"Night audit: tonight at 2:00 AM", urgent:false },
            { text:"3 VIP arrivals tomorrow",         urgent:false },
          ].map((item,i)=>(
            <div key={i} className={cn("flex items-center gap-2 p-2.5 rounded-lg border", item.urgent ? "bg-amber-50 border-amber-200" : "bg-bg-2 border-border")}>
              <div className={cn("w-1.5 h-1.5 rounded-full shrink-0", item.urgent ? "bg-amber-500" : "bg-text-4")}/>
              <p className="text-[10px] text-text-2">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function RevenueDashboardVisual() {
  return (
    <AppShell title="Revenue Dashboard" subtitle="MTD · Apr 2025">
      <div className="p-4 bg-white">
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { l:"ADR",    v:"₹5,800", delta:"+6% STLY",  c:"text-blue"  },
            { l:"RevPAR", v:"₹5,046", delta:"+18% STLY", c:"text-navy"  },
            { l:"Occ",    v:"87%",    delta:"+4% STLY",  c:"text-mint-accent" },
          ].map(s=>(
            <div key={s.l} className="bg-bg-2 rounded-lg p-2.5 border border-border text-center">
              <p className="text-[8px] text-text-4 uppercase tracking-wide">{s.l}</p>
              <p className={cn("text-[13px] font-bold mt-0.5", s.c)}>{s.v}</p>
              <p className="text-[8px] text-mint-accent">{s.delta}</p>
            </div>
          ))}
        </div>
        <div className="bg-bg-2 rounded-lg border border-border p-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[9px] font-semibold text-text-4 uppercase tracking-wide">Pickup pace</p>
            <span className="text-[8px] px-2 py-0.5 rounded-full bg-mint-accent/10 text-mint-accent font-bold">+18% vs STLY</span>
          </div>
          <div className="flex items-end gap-1 h-12">
            {[40,55,62,58,71,80,75,88,84,90,85,92,96,88].map((h,i)=>(
              <div key={i} className="flex-1 rounded-t bg-blue" style={{height:`${h}%`, opacity:0.4+h/200}}/>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function FinanceDashboardVisual() {
  const income = [
    { l:"Rooms Revenue",  v:"₹4.2L", bar:75 },
    { l:"F&B Revenue",    v:"₹1.1L", bar:20 },
    { l:"Spa & Wellness", v:"₹0.3L", bar:5  },
  ];
  return (
    <AppShell title="Finance Dashboard" subtitle="April 2025 · P&L">
      <div className="p-4 bg-white">
        <div className="rounded-lg border border-border overflow-hidden mb-3">
          <div className="px-3 py-2 bg-bg-2 border-b border-border">
            <p className="text-[9px] font-bold text-text-4 uppercase tracking-wide">Revenue Breakdown</p>
          </div>
          {income.map((r,i)=>(
            <div key={i} className="px-3 py-2.5 border-b border-border last:border-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-medium text-text">{r.l}</span>
                <span className="text-[11px] font-bold text-navy">{r.v}</span>
              </div>
              <div className="h-1.5 bg-bg-3 rounded-full overflow-hidden">
                <div className="h-full bg-blue rounded-full" style={{width:`${r.bar}%`}}/>
              </div>
            </div>
          ))}
          <div className="px-3 py-3 bg-navy flex items-center justify-between">
            <span className="text-xs font-bold text-white">Total Revenue</span>
            <span className="text-sm font-bold text-white">₹5.6L</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { l:"Expenses",   v:"₹1.8L", c:"text-text"        },
            { l:"Net Income", v:"₹3.8L", c:"text-mint-accent" },
          ].map(s=>(
            <div key={s.l} className="bg-bg-2 rounded-lg p-2.5 border border-border text-center">
              <p className="text-[8px] text-text-4 uppercase tracking-wide">{s.l}</p>
              <p className={cn("text-[14px] font-bold mt-0.5", s.c)}>{s.v}</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function OwnerPortalVisual() {
  const props = [
    { name:"The Riverside",  occ:"87%", revpar:"₹5,046", rev:"₹48.2K"  },
    { name:"City Suites",    occ:"79%", revpar:"₹3,950", rev:"₹31.6K"  },
    { name:"Blue Bay Resort",occ:"92%", revpar:"₹7,360", rev:"₹88.3K"  },
  ];
  return (
    <AppShell title="Owner Portal" subtitle="3 properties · Live">
      <div className="p-4 bg-white">
        <div className="rounded-lg border border-border overflow-hidden mb-3">
          <div className="grid grid-cols-[1fr_auto_auto_auto] bg-bg-2 border-b border-border text-[8px] font-bold uppercase tracking-widest text-text-4 px-3 py-2 gap-3">
            <span>Property</span><span>Occ</span><span>RevPAR</span><span>Today</span>
          </div>
          {props.map((p,i)=>(
            <div key={i} className="grid grid-cols-[1fr_auto_auto_auto] px-3 py-3 border-b border-border last:border-0 gap-3 items-center">
              <span className="text-[11px] font-semibold text-text">{p.name}</span>
              <span className="text-[11px] font-bold text-blue">{p.occ}</span>
              <span className="text-[10px] text-text-3">{p.revpar}</span>
              <span className="text-[10px] font-bold text-navy">{p.rev}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 p-2.5 bg-bg-2 rounded-lg border border-border">
          <Mail className="w-3.5 h-3.5 text-text-4 shrink-0"/>
          <p className="text-[10px] text-text-3">Weekly summary report · delivered every Monday</p>
        </div>
      </div>
    </AppShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   OPERATIONS VISUALS
───────────────────────────────────────────────────────── */
function HousekeepingGridVisual() {
  const floors = [
    [1,2,0,1,3,4],[1,0,1,1,2,1],[0,1,1,3,1,0],
  ];
  const legend = [
    { cls:"bg-mint-accent/20 border-mint-accent/40", l:"Clean"     },
    { cls:"bg-blue/15 border-blue/30",               l:"Occupied"  },
    { cls:"bg-amber-100 border-amber-300",            l:"Dirty"     },
    { cls:"bg-orange-100 border-orange-300",          l:"Inspecting"},
    { cls:"bg-bg-3 border-border",                   l:"OOO"       },
  ];
  const cellCls = (v) => [
    "bg-mint-accent/20 border border-mint-accent/40",
    "bg-blue/15 border border-blue/30",
    "bg-amber-100 border border-amber-300",
    "bg-orange-100 border border-orange-300",
    "bg-bg-3 border border-border",
  ][v];
  return (
    <AppShell title="Housekeeping" subtitle="All floors · 18 rooms">
      <div className="p-4 bg-white">
        {floors.map((row,fi)=>(
          <div key={fi} className="mb-3">
            <p className="text-[9px] font-bold text-text-4 uppercase tracking-wide mb-1.5">Floor {fi+1}</p>
            <div className="grid grid-cols-6 gap-1.5">
              {row.map((v,ri)=>(
                <div key={ri} className={cn("h-10 rounded-lg flex items-center justify-center", cellCls(v))}>
                  <span className="text-[9px] font-bold text-text-3">{(fi+1)*100 + ri+1}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="flex flex-wrap gap-2 mt-1 pt-3 border-t border-border">
          {legend.map(l=>(
            <div key={l.l} className="flex items-center gap-1">
              <div className={cn("w-3 h-3 rounded-sm border", l.cls)}/>
              <span className="text-[8px] text-text-4">{l.l}</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function MaintenanceVisual() {
  const tickets = [
    { desc:"AC not cooling · Room 204", dept:"HVAC",     status:"Open",        sla:"2h 15m", urgent:true  },
    { desc:"Tap leaking · Room 312",    dept:"Plumbing",  status:"In Progress", sla:"45m",    urgent:false },
    { desc:"TV remote missing · 108",   dept:"General",   status:"Resolved",    sla:"Done",   urgent:false },
    { desc:"WiFi down · Conference A",  dept:"IT",        status:"In Progress", sla:"1h 02m", urgent:true  },
  ];
  const statusCls = { "Open":"bg-red-50 text-red-500 border-red-200", "In Progress":"bg-amber-50 text-amber-700 border-amber-200", "Resolved":"bg-mint-accent/10 text-mint-accent border-mint-accent/20" };
  return (
    <AppShell title="Maintenance Tickets" subtitle="4 open · 2 in progress">
      <div className="p-4 bg-white">
        <div className="flex flex-col gap-2">
          {tickets.map((t,i)=>(
            <div key={i} className={cn("p-3 rounded-lg border", t.urgent ? "border-red-200 bg-red-50/40" : "border-border bg-bg-2")}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-semibold text-text leading-snug">{t.desc}</p>
                  <p className="text-[9px] text-text-4 mt-0.5">{t.dept} · SLA: {t.sla}</p>
                </div>
                <span className={cn("text-[8px] font-semibold px-2 py-0.5 rounded-full border shrink-0", statusCls[t.status])}>{t.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function InventoryVisual() {
  const items = [
    { name:"Bath Towels",   cat:"Linen",   qty:42,  reorder:20, ok:true  },
    { name:"Toiletry Kits", cat:"Amenity", qty:8,   reorder:20, ok:false },
    { name:"Bed Sheets",    cat:"Linen",   qty:56,  reorder:15, ok:true  },
    { name:"Coffee Pods",   cat:"F&B",     qty:14,  reorder:30, ok:false },
  ];
  return (
    <AppShell title="Inventory Ledger" subtitle="2 low stock alerts">
      <div className="p-4 bg-white">
        <div className="flex items-center gap-2 p-2.5 bg-amber-50 border border-amber-200 rounded-lg mb-3">
          <div className="w-3.5 h-3.5 rounded-full bg-amber-500 flex items-center justify-center shrink-0">
            <span className="text-[8px] font-bold text-white">!</span>
          </div>
          <p className="text-[10px] text-amber-700 font-medium">2 items below reorder level — purchase requests created</p>
        </div>
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="grid grid-cols-[1fr_auto_auto_auto] bg-bg-2 border-b border-border text-[8px] font-bold uppercase tracking-widest text-text-4 px-3 py-2 gap-3">
            <span>Item</span><span>Qty</span><span>Min</span><span>Status</span>
          </div>
          {items.map((item,i)=>(
            <div key={i} className={cn("grid grid-cols-[1fr_auto_auto_auto] px-3 py-2.5 border-b border-border last:border-0 gap-3 items-center", !item.ok && "bg-amber-50/40")}>
              <div>
                <p className="text-[10px] font-medium text-text">{item.name}</p>
                <p className="text-[8px] text-text-4">{item.cat}</p>
              </div>
              <span className={cn("text-[11px] font-bold", item.ok ? "text-text" : "text-amber-600")}>{item.qty}</span>
              <span className="text-[10px] text-text-4">{item.reorder}</span>
              <span className={cn("text-[8px] font-semibold px-1.5 py-0.5 rounded-full", item.ok ? "bg-mint-accent/10 text-mint-accent" : "bg-amber-100 text-amber-700")}>
                {item.ok ? "OK" : "Low"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function ExpenseVisual() {
  const cats = [
    { l:"Staff Costs",     v:"₹1.2L", pct:60, budget:"₹2.0L", over:false },
    { l:"Utilities",       v:"₹22K",  pct:85, budget:"₹26K",  over:true  },
    { l:"Maintenance",     v:"₹18K",  pct:45, budget:"₹40K",  over:false },
    { l:"OTA Commission",  v:"₹38K",  pct:52, budget:"₹73K",  over:false },
  ];
  return (
    <AppShell title="Expense Tracker" subtitle="April 2025">
      <div className="p-4 bg-white">
        <div className="flex flex-col gap-3 mb-4">
          {cats.map((c,i)=>(
            <div key={i}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-medium text-text">{c.l}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-text-4">{c.v} / {c.budget}</span>
                  {c.over && <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-600 font-semibold border border-amber-200">Over</span>}
                </div>
              </div>
              <div className="h-2 bg-bg-3 rounded-full overflow-hidden">
                <div className={cn("h-full rounded-full", c.over ? "bg-amber-400" : "bg-blue")} style={{width:`${c.pct}%`}}/>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 p-2.5 bg-bg-2 rounded-lg border border-border">
          <Receipt className="w-3.5 h-3.5 text-text-4 shrink-0"/>
          <p className="text-[10px] text-text-3">Upload receipt → auto-categorized</p>
          <div className="ml-auto h-5 px-2 rounded bg-blue text-white text-[9px] font-semibold flex items-center">Upload</div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   POS VISUALS
───────────────────────────────────────────────────────── */
function POSInterfaceVisual() {
  const tables = [
    [true,false,true],[false,true,true],
  ];
  return (
    <AppShell title="F&B POS" subtitle="The Riverside Restaurant">
      <div className="p-4 bg-white flex gap-3">
        <div className="flex-1">
          <p className="text-[9px] font-bold text-text-4 uppercase tracking-wide mb-2">Table Map</p>
          <div className="grid grid-cols-3 gap-2">
            {tables.flat().map((occ,i)=>(
              <div key={i} className={cn("h-12 rounded-lg border flex items-center justify-center", occ ? "bg-blue/10 border-blue/30" : "bg-bg-2 border-border")}>
                <div className="text-center">
                  <p className="text-[9px] font-bold text-text">T{i+1}</p>
                  <p className={cn("text-[8px]", occ ? "text-blue" : "text-text-4")}>{occ?"Occupied":"Free"}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="w-36 shrink-0">
          <p className="text-[9px] font-bold text-text-4 uppercase tracking-wide mb-2">Table 3 · Order</p>
          <div className="flex flex-col gap-1.5 mb-3">
            {[{ item:"Dal Makhani", qty:1, price:"₹320" }, { item:"Tandoori Chicken", qty:2, price:"₹740" }].map((o,i)=>(
              <div key={i} className="bg-bg-2 rounded p-1.5 border border-border">
                <p className="text-[9px] font-medium text-text">{o.item}</p>
                <div className="flex justify-between mt-0.5">
                  <span className="text-[8px] text-text-4">×{o.qty}</span>
                  <span className="text-[9px] font-bold text-text">{o.price}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between p-1.5 bg-navy rounded mb-2">
            <span className="text-[9px] text-white/70">Total</span>
            <span className="text-[10px] font-bold text-white">₹1,060</span>
          </div>
          <div className="grid grid-cols-2 gap-1">
            <div className="h-6 rounded bg-blue flex items-center justify-center text-[8px] font-bold text-white">Card</div>
            <div className="h-6 rounded bg-blue flex items-center justify-center text-[8px] font-bold text-white">Room</div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function KDSVisual() {
  const orders = [
    { table:"Table 4",    items:["Dal Makhani","Naan ×2"],     status:"Preparing", timer:"8 min",  cls:"bg-amber-50 border-amber-200"         },
    { table:"Table 7",    items:["Tandoori Chicken","Rice"],   status:"Ready",     timer:"Done",   cls:"bg-mint-accent/8 border-mint-accent/30" },
    { table:"Room Svc 2", items:["Club Sandwich","Cold Coffee"],status:"New",      timer:"Just in",cls:"bg-blue/6 border-blue/20"               },
  ];
  return (
    <AppShell title="Kitchen Display" subtitle="Main Kitchen · Live" statusLabel="Live" statusColor="bg-red-500/15 text-red-500">
      <div className="p-3 bg-[#1C2333]">
        <div className="grid grid-cols-3 gap-2">
          {orders.map((o,i)=>(
            <div key={i} className={cn("rounded-lg border p-3 bg-white", o.cls)}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] font-bold text-text">{o.table}</p>
                <span className="text-[8px] font-bold text-text-4">{o.timer}</span>
              </div>
              <div className="flex flex-col gap-1 mb-2">
                {o.items.map((item,j)=><p key={j} className="text-[10px] text-text-2">{item}</p>)}
              </div>
              <div className={cn("text-center text-[9px] font-bold py-1 rounded", o.status==="Ready" ? "bg-mint-accent text-white" : o.status==="New" ? "bg-blue text-white" : "bg-amber-400 text-white")}>
                {o.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function QRMenuVisual() {
  return (
    <AppShell title="QR Self-Ordering" subtitle="Table 4 · Scan to order">
      <div className="p-4 bg-white">
        <div className="flex items-center gap-2 p-2 bg-mint-accent/8 border border-mint-accent/20 rounded-lg mb-3">
          <Check className="w-3.5 h-3.5 text-mint-accent shrink-0"/>
          <p className="text-[10px] font-semibold text-mint-accent">QR scanned · Table 4 connected</p>
        </div>
        <div className="flex gap-2 mb-3 overflow-x-auto">
          {["Starters","Mains","Desserts","Drinks"].map((c,i)=>(
            <div key={i} className={cn("shrink-0 px-3 py-1.5 rounded-full text-[10px] font-semibold", i===0 ? "bg-blue text-white" : "bg-bg-2 border border-border text-text-3")}>{c}</div>
          ))}
        </div>
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="h-16 bg-bg-3 flex items-center justify-center">
            <span className="text-[9px] text-text-4">Paneer Tikka · photo</span>
          </div>
          <div className="p-3">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold text-text">Paneer Tikka</p>
                <p className="text-[9px] text-text-4 mt-0.5">Marinated cottage cheese, mint chutney</p>
              </div>
              <p className="text-[12px] font-bold text-navy shrink-0 ml-2">₹380</p>
            </div>
            <div className="h-8 rounded-lg bg-blue mt-3 flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">Add to Order</span>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   LOYALTY VISUALS
───────────────────────────────────────────────────────── */
function PromotionsVisual() {
  const offers = [
    { name:"Monsoon Magic",  disc:"20% off",    period:"Jun–Sep",   status:"Active",     count:"142 bkgs", cls:"border-blue/20 bg-blue/4"    },
    { name:"Early Bird",     disc:"15% off",    period:"30 days adv",status:"Active",    count:"89 bkgs",  cls:"border-navy/20 bg-navy/4"    },
    { name:"Weekend Flash",  disc:"₹999/night", period:"Fri–Sun",   status:"Scheduled",  count:"—",        cls:"border-border bg-bg-2"       },
  ];
  return (
    <AppShell title="Offers & Promotions" subtitle="2 active · 1 scheduled">
      <div className="p-4 bg-white flex flex-col gap-2">
        {offers.map((o,i)=>(
          <div key={i} className={cn("p-3 rounded-lg border", o.cls)}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-[11px] font-bold text-text">{o.name}</p>
                  <span className={cn("text-[8px] font-semibold px-1.5 py-0.5 rounded-full", o.status==="Active" ? "bg-mint-accent/10 text-mint-accent" : "bg-bg-3 text-text-4")}>{o.status}</span>
                </div>
                <p className="text-[10px] text-text-3">{o.disc} · {o.period}</p>
              </div>
              <p className="text-[9px] text-text-4 shrink-0">{o.count}</p>
            </div>
          </div>
        ))}
        <div className="h-8 rounded-lg bg-blue flex items-center justify-center mt-1">
          <span className="text-[10px] font-bold text-white">Create New Promotion</span>
        </div>
      </div>
    </AppShell>
  );
}

function CouponEngineVisual() {
  const codes = [
    { code:"LOYALTY15", disc:"15%",  used:"84/unlimited", exp:"30 Jun", rev:"₹62K" },
    { code:"CORP20",    disc:"20%",  used:"12/50",        exp:"31 Dec", rev:"₹1.1L"},
    { code:"SUMMER10",  disc:"10%",  used:"201/500",      exp:"30 Sep", rev:"₹44K" },
    { code:"EARLYBIRD", disc:"₹500", used:"38/100",       exp:"31 May", rev:"₹19K" },
  ];
  return (
    <AppShell title="Coupon Engine" subtitle="4 active codes">
      <div className="p-4 bg-white">
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="grid grid-cols-[auto_auto_1fr_auto_auto] bg-bg-2 border-b border-border text-[8px] font-bold uppercase tracking-widest text-text-4 px-3 py-2 gap-3">
            <span>Code</span><span>Disc</span><span>Used</span><span>Expiry</span><span>Revenue</span>
          </div>
          {codes.map((c,i)=>(
            <div key={i} className="grid grid-cols-[auto_auto_1fr_auto_auto] px-3 py-2.5 border-b border-border last:border-0 gap-3 items-center">
              <span className="text-[10px] font-mono font-bold text-blue">{c.code}</span>
              <span className="text-[10px] font-semibold text-text">{c.disc}</span>
              <span className="text-[10px] text-text-3">{c.used}</span>
              <span className="text-[9px] text-text-4">{c.exp}</span>
              <span className="text-[10px] font-bold text-navy">{c.rev}</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   AUTOMATION VISUALS
───────────────────────────────────────────────────────── */
function AutomationFlowVisual() {
  const steps = [
    { type:"trigger", label:"Booking Confirmed",                     cls:"bg-blue text-white"          },
    { type:"action",  label:"Send WhatsApp Confirmation",            cls:"bg-bg-2 border border-border" },
    { type:"wait",    label:"Wait: 2 days before check-in",          cls:"bg-gold-3/60 border border-gold/20 text-gold" },
    { type:"action",  label:"Send Pre-arrival Package + Upsell Offer",cls:"bg-bg-2 border border-border" },
  ];
  return (
    <AppShell title="Automation Flow" subtitle="Guest Journey · Pre-arrival">
      <div className="p-4 bg-white">
        <div className="flex flex-col gap-0">
          {steps.map((s,i)=>(
            <div key={i} className="flex flex-col items-center">
              <div className={cn("w-full rounded-lg px-4 py-3 flex items-center gap-3", s.cls)}>
                <div className={cn("text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded shrink-0",
                  s.type==="trigger" ? "bg-white/20 text-white" : s.type==="wait" ? "bg-gold/20 text-gold" : "bg-blue/10 text-blue"
                )}>{s.type}</div>
                <p className={cn("text-[11px] font-medium", s.type==="trigger" ? "text-white" : "text-text")}>{s.label}</p>
                {s.type==="trigger" && <div className="ml-auto w-2 h-2 rounded-full bg-white/60"/>}
              </div>
              {i < steps.length-1 && (
                <div className="w-px h-4 bg-border"/>
              )}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
          <p className="text-[10px] text-text-4">4 actions · Fully automated</p>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-mint-accent"/>
            <span className="text-[10px] font-semibold text-mint-accent">Active</span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function OpsTriggerVisual() {
  const triggers = [
    { event:"Checkout detected",       action:"Housekeeping task created",   room:"Room 304", done:true  },
    { event:"Room inspected ✓",        action:"Front desk notified",          room:"Room 201", done:true  },
    { event:"Minibar scanned",         action:"Charge posted to folio",       room:"Room 412", done:true  },
    { event:"Stock < reorder level",   action:"Purchase request created",     room:"Towels",   done:false },
  ];
  return (
    <AppShell title="Operational Automation" subtitle="4 triggers fired today">
      <div className="p-4 bg-white flex flex-col gap-2">
        {triggers.map((t,i)=>(
          <div key={i} className="p-3 rounded-lg border border-border bg-bg-2">
            <div className="flex items-start gap-2">
              <div className={cn("w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5", t.done ? "bg-mint-accent" : "bg-amber-400")}>
                {t.done ? <Check className="w-2.5 h-2.5 text-white" strokeWidth={3}/> : <div className="w-1.5 h-1.5 rounded-full bg-white"/>}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-semibold text-text">{t.event}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <ArrowRight className="w-2.5 h-2.5 text-text-4 shrink-0"/>
                  <p className="text-[10px] text-text-3">{t.action} · <span className="text-text-4">{t.room}</span></p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}

function RateAlertsVisual() {
  const alerts = [
    { icon:"⚠", text:"Rate parity violation: Booking.com ₹200 below your BAR", time:"10 min ago", urgent:true  },
    { icon:"↑", text:"Occupancy hit 80% → Rate increase rule triggered",         time:"32 min ago", urgent:false },
    { icon:"↓", text:"Competitor A dropped rates by ₹400 tonight",               time:"1h ago",     urgent:false },
  ];
  return (
    <AppShell title="Revenue Automation" subtitle="3 alerts today">
      <div className="p-4 bg-white flex flex-col gap-2">
        {alerts.map((a,i)=>(
          <div key={i} className={cn("p-3 rounded-lg border", a.urgent ? "bg-amber-50 border-amber-200" : "bg-bg-2 border-border")}>
            <div className="flex items-start gap-2.5">
              <span className="text-base leading-none mt-0.5">{a.icon}</span>
              <div className="flex-1">
                <p className="text-[10px] font-medium text-text leading-snug">{a.text}</p>
                <p className="text-[9px] text-text-4 mt-1">{a.time}</p>
              </div>
              <div className="h-6 px-2.5 rounded bg-blue text-white text-[9px] font-semibold flex items-center shrink-0">Action</div>
            </div>
          </div>
        ))}
        <div className="flex items-center gap-2 p-2.5 bg-bg-2 rounded-lg border border-border mt-1">
          <div className="w-2 h-2 rounded-full bg-mint-accent"/>
          <p className="text-[10px] text-text-3">Revenue automation active · 5 rules running</p>
        </div>
      </div>
    </AppShell>
  );
}

function ReportDigestVisual() {
  return (
    <AppShell title="Automated Reports" subtitle="Daily GM Digest · 7:00 AM">
      <div className="p-4 bg-white">
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="bg-navy px-4 py-3">
            <p className="text-[9px] text-white/50">StayStack Daily Digest</p>
            <p className="text-[12px] font-semibold text-white mt-0.5">Good morning, Rahul! Here's your daily briefing.</p>
            <p className="text-[9px] text-white/40 mt-0.5">Thursday, 11 Apr 2025 · Delivered at 7:00 AM</p>
          </div>
          <div className="p-3 grid grid-cols-4 gap-2 border-b border-border">
            {[
              { l:"Occupancy", v:"87%",   c:"text-blue"        },
              { l:"Revenue",   v:"₹48K",  c:"text-text"        },
              { l:"Arrivals",  v:"14",    c:"text-text"        },
              { l:"ADR",       v:"₹5,800",c:"text-mint-accent" },
            ].map(s=>(
              <div key={s.l} className="text-center">
                <p className="text-[8px] text-text-4 uppercase">{s.l}</p>
                <p className={cn("text-[11px] font-bold mt-0.5", s.c)}>{s.v}</p>
              </div>
            ))}
          </div>
          <div className="px-3 py-2.5">
            <p className="text-[9px] font-bold text-amber-600 mb-1.5">2 items need your attention</p>
            <p className="text-[10px] text-text-3">· 2 maintenance tickets overdue SLA</p>
            <p className="text-[10px] text-text-3 mt-0.5">· Rate parity violation on Booking.com</p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   CMS VISUALS
───────────────────────────────────────────────────────── */
function WebsiteBuilderVisual() {
  const sections = ["Hero Banner","Room Gallery","Amenities","Testimonials","Contact Form"];
  return (
    <AppShell title="Website Builder" subtitle="yourbrand.com · Live">
      <div className="flex h-[280px] bg-white">
        <div className="w-32 border-r border-border bg-bg-2 p-2 flex flex-col gap-1 shrink-0">
          <p className="text-[8px] font-bold text-text-4 uppercase tracking-widest px-1 py-1">Sections</p>
          {sections.map((s,i)=>(
            <div key={i} className={cn("px-2 py-1.5 rounded text-[10px] font-medium cursor-pointer", i===0 ? "bg-blue text-white" : "text-text-3 hover:bg-bg-3")}>{s}</div>
          ))}
          <div className="mt-auto p-2 bg-blue/10 border border-blue/20 rounded text-center">
            <p className="text-[9px] font-bold text-blue">+ Add Section</p>
          </div>
        </div>
        <div className="flex-1 p-3 overflow-hidden">
          <div className="rounded-lg border border-border overflow-hidden h-full flex flex-col">
            <div className="h-20 bg-navy flex items-center justify-center relative">
              <div className="text-center">
                <p className="text-[10px] font-bold text-white/60">Hero Banner</p>
                <p className="text-sm font-bold text-white">The Riverside Suites</p>
              </div>
              <div className="absolute top-1 right-1 bg-white/20 rounded px-1.5 py-0.5 text-[8px] text-white">Drag to reorder</div>
            </div>
            <div className="flex-1 bg-bg-2 p-2 flex flex-col gap-2">
              <div className="h-8 bg-bg-3 rounded border border-dashed border-border-2 flex items-center justify-center">
                <span className="text-[9px] text-text-4">Room Gallery block</span>
              </div>
              <div className="h-8 bg-bg-3 rounded border border-dashed border-border-2 flex items-center justify-center">
                <span className="text-[9px] text-text-4">Amenities block</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function BookingPortalVisual() {
  return (
    <AppShell title="booking.yourbrand.com" subtitle="White-label · Your brand only">
      <div className="p-4 bg-white">
        <div className="rounded-xl border border-border overflow-hidden">
          <div className="h-14 bg-navy flex items-center px-4 gap-3">
            <div className="w-28 h-6 bg-white/20 rounded"/>
            <div className="ml-auto flex gap-2">
              <div className="h-5 px-2.5 rounded-full bg-white/15 text-white text-[9px] font-medium flex items-center">Rooms</div>
              <div className="h-5 px-2.5 rounded-full bg-white/15 text-white text-[9px] font-medium flex items-center">Gallery</div>
              <div className="h-5 px-2.5 rounded-full bg-white/15 text-white text-[9px] font-medium flex items-center">Contact</div>
            </div>
          </div>
          <div className="p-4">
            <div className="text-center mb-3">
              <p className="text-sm font-bold text-text">Book Direct · Best Rate Guaranteed</p>
              <p className="text-[10px] text-text-3">No third-party fees. Instant confirmation.</p>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="border border-border rounded-lg p-2.5">
                <p className="text-[8px] text-text-4 uppercase">Check-in</p>
                <p className="text-[11px] font-bold text-text">14 Jun 2025</p>
              </div>
              <div className="border border-border rounded-lg p-2.5">
                <p className="text-[8px] text-text-4 uppercase">Check-out</p>
                <p className="text-[11px] font-bold text-text">17 Jun 2025</p>
              </div>
            </div>
            <div className="h-8 rounded-lg bg-blue flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">Check Availability</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-3 p-2 bg-mint-accent/8 border border-mint-accent/20 rounded-lg">
          <Check className="w-3.5 h-3.5 text-mint-accent shrink-0"/>
          <p className="text-[10px] text-mint-accent font-medium">Zero StayStack branding visible to guests</p>
        </div>
      </div>
    </AppShell>
  );
}

function LandingPageVisual() {
  return (
    <AppShell title="Campaign Landing Page" subtitle="Monsoon Special · Live">
      <div className="p-4 bg-white">
        <div className="rounded-xl border border-border overflow-hidden mb-3">
          <div className="bg-navy px-4 py-5 text-center">
            <p className="text-[9px] text-white/50 uppercase tracking-widest mb-1">Limited Period Offer</p>
            <p className="text-lg font-bold text-white">Monsoon Magic</p>
            <p className="text-[12px] font-bold text-gold">30% Off All Rooms</p>
            <p className="text-[9px] text-white/50 mt-1">Jun 15 – Sep 30, 2025</p>
          </div>
          <div className="p-3">
            <div className="flex flex-col gap-2 mb-3">
              <input className="w-full h-8 border border-border rounded-lg px-3 text-[10px] text-text-3 bg-bg-2 outline-none" readOnly placeholder="Your email address"/>
              <div className="h-8 rounded-lg bg-blue flex items-center justify-center">
                <span className="text-[10px] font-bold text-white">Claim This Offer</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 p-2.5 bg-bg-2 rounded-lg border border-border">
          <TrendingUp className="w-3.5 h-3.5 text-blue shrink-0"/>
          <p className="text-[10px] text-text-3">47 bookings from this page · ₹2.3L revenue</p>
        </div>
      </div>
    </AppShell>
  );
}

function MultiBrandSitesVisual() {
  const brands = [
    { name:"The Riverside Suites", type:"Boutique", domain:"theriverside.com",   pages:12 },
    { name:"StayEasy City",        type:"Budget",   domain:"stayeasycity.com",   pages:8  },
    { name:"BluePeak Resorts",     type:"Premium",  domain:"bluepeakresorts.com",pages:15 },
  ];
  return (
    <AppShell title="Multi-Brand Hosting" subtitle="3 brand websites · 1 backend">
      <div className="p-4 bg-white flex flex-col gap-2">
        {brands.map((b,i)=>(
          <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-border bg-bg-2">
            <div className="w-10 h-10 bg-bg-3 rounded-lg flex items-center justify-center shrink-0">
              <Globe className="w-4 h-4 text-text-4"/>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-semibold text-text">{b.name}</p>
              <p className="text-[9px] text-text-4">{b.domain}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[9px] font-semibold text-blue">{b.type}</p>
              <p className="text-[8px] text-text-4">{b.pages} pages</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-mint-accent shrink-0"/>
          </div>
        ))}
        <div className="flex items-center gap-2 p-2.5 bg-blue/6 border border-blue/15 rounded-lg mt-1">
          <Layers className="w-3.5 h-3.5 text-blue shrink-0"/>
          <p className="text-[10px] text-text-3">All managed from one dashboard · Independent SEO per brand</p>
        </div>
      </div>
    </AppShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   SECURITY VISUALS
───────────────────────────────────────────────────────── */
function EncryptionVisual() {
  const items = [
    { label:"End-to-End Encryption",     detail:"AES-256 at rest"          },
    { label:"TLS 1.3",                   detail:"All communications"       },
    { label:"PCI-DSS Compliant",         detail:"Payment handling"         },
    { label:"Zero plaintext storage",    detail:"Guest & payment data"     },
    { label:"GDPR-aware handling",       detail:"Guest data privacy"       },
  ];
  return (
    <AppShell title="Security Status" subtitle="All systems secure" statusLabel="Secure" statusColor="bg-mint-accent/15 text-mint-accent">
      <div className="p-4 bg-white">
        <div className="flex flex-col gap-2 mb-4">
          {items.map((item,i)=>(
            <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-bg-2 border border-border">
              <div className="w-6 h-6 rounded-full bg-mint-accent flex items-center justify-center shrink-0">
                <Shield className="w-3.5 h-3.5 text-white"/>
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-semibold text-text">{item.label}</p>
                <p className="text-[9px] text-text-4">{item.detail}</p>
              </div>
              <Check className="w-3.5 h-3.5 text-mint-accent shrink-0"/>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 p-2 bg-bg-2 rounded-lg border border-border text-[9px] text-text-4">
          <Lock className="w-3 h-3 text-text-4 shrink-0"/>
          Last security audit: 3 days ago · No issues found
        </div>
      </div>
    </AppShell>
  );
}

function RBACVisual() {
  const roles = ["GM","Front Office","Housekeeping","Finance","Owner"];
  const modules = ["PMS","Rates","Reports","Settings","Billing"];
  const matrix = [
    [true,true,true,true,true],
    [true,false,false,false,false],
    [false,false,false,false,false],
    [false,false,true,false,true],
    [false,false,true,false,false],
  ];
  return (
    <AppShell title="Role-Based Access" subtitle="5 roles configured">
      <div className="p-4 bg-white overflow-x-auto">
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="grid grid-cols-[80px_repeat(5,1fr)] bg-bg-2 border-b border-border text-[8px] font-bold uppercase tracking-widest text-text-4">
            <div className="p-2"/>
            {modules.map(m=><div key={m} className="p-2 text-center">{m}</div>)}
          </div>
          {roles.map((role,ri)=>(
            <div key={ri} className="grid grid-cols-[80px_repeat(5,1fr)] border-b border-border last:border-0">
              <div className="p-2.5 text-[10px] font-semibold text-text flex items-center">{role}</div>
              {modules.map((_,ci)=>(
                <div key={ci} className="p-2 flex items-center justify-center">
                  {matrix[ri][ci]
                    ? <div className="w-4 h-4 rounded-full bg-mint-accent flex items-center justify-center"><Check className="w-2.5 h-2.5 text-white" strokeWidth={3}/></div>
                    : <div className="w-4 h-4 rounded-full bg-bg-3 flex items-center justify-center"><X className="w-2.5 h-2.5 text-text-4" strokeWidth={2}/></div>
                  }
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function AuditLogVisual() {
  const logs = [
    { user:"Rahul M",  action:"Changed rate BAR → ₹6,200 (was ₹5,800)", time:"10:42 AM" },
    { user:"System",   action:"Night audit completed successfully",        time:"2:00 AM"  },
    { user:"Priya S",  action:"Checked in guest · Room 304",              time:"Yesterday"},
    { user:"Admin",    action:"Created new role: Revenue Manager",         time:"Mon"      },
  ];
  return (
    <AppShell title="Audit Trail" subtitle="All actions logged · Tamper-proof">
      <div className="p-4 bg-white">
        <div className="flex flex-col gap-2 mb-3">
          {logs.map((l,i)=>(
            <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-lg border border-border bg-bg-2">
              <div className="w-6 h-6 rounded-full bg-navy flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-[8px] font-bold text-white">{l.user.split(" ")[0][0]}{l.user.split(" ")[1]?.[0]||""}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-semibold text-text">{l.user}</span>
                  <span className="text-[9px] text-text-4">{l.time}</span>
                </div>
                <p className="text-[9px] text-text-3 mt-0.5">{l.action}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 p-2 bg-bg-2 rounded-lg border border-border">
          <Lock className="w-3 h-3 text-text-4 shrink-0"/>
          <p className="text-[9px] text-text-4">Logs are immutable and tamper-proof</p>
        </div>
      </div>
    </AppShell>
  );
}

function InfraVisual() {
  const items = [
    { label:"Uptime this month",     value:"99.97%",       status:"good"    },
    { label:"Last backup",           value:"2 hours ago",  status:"good"    },
    { label:"DB replication",        value:"Active",       status:"good"    },
    { label:"Disaster recovery",     value:"Tested 9 Apr", status:"good"    },
  ];
  const uptimeBars = [1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1];
  return (
    <AppShell title="Infrastructure" subtitle="99.9% Uptime SLA" statusLabel="All systems up" statusColor="bg-mint-accent/15 text-mint-accent">
      <div className="p-4 bg-white">
        <div className="grid grid-cols-2 gap-2 mb-4">
          {items.map((item,i)=>(
            <div key={i} className="p-3 rounded-lg border border-border bg-bg-2 flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-mint-accent flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3 text-white" strokeWidth={3}/>
              </div>
              <div>
                <p className="text-[9px] text-text-4">{item.label}</p>
                <p className="text-[11px] font-bold text-text">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-border bg-bg-2 p-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[9px] font-semibold text-text-4 uppercase tracking-wide">Uptime · Last 30 days</p>
            <span className="text-[9px] font-bold text-mint-accent">99.97%</span>
          </div>
          <div className="flex items-end gap-0.5 h-6">
            {uptimeBars.map((up,i)=>(
              <div key={i} className={cn("flex-1 rounded-t-sm", up ? "bg-mint-accent h-full" : "bg-red-400 h-[30%]")}/>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   CORPORATE PORTAL VISUALS
───────────────────────────────────────────────────────── */
function CorporatePortalVisual() {
  return (
    <AppShell title="Corporate Portal" subtitle="Infosys Ltd · City Ledger">
      <div className="p-4 bg-white">
        <div className="rounded-lg border border-border overflow-hidden mb-3">
          <div className="bg-bg-2 border-b border-border px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue/15 flex items-center justify-center shrink-0">
              <Building className="w-4 h-4 text-blue"/>
            </div>
            <div>
              <p className="text-[11px] font-bold text-text">Infosys Limited</p>
              <p className="text-[9px] text-text-4">GST: 29AABCI1234K1Z5 · 3 authorized bookers</p>
            </div>
            <div className="ml-auto">
              <span className="text-[9px] px-2 py-1 rounded-full bg-mint-accent/10 text-mint-accent font-semibold border border-mint-accent/20">Contracted</span>
            </div>
          </div>
          <div className="p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-text-3">Contracted rate (Corporate)</span>
              <span className="font-bold text-blue">₹4,500 / night <span className="text-[8px] text-mint-accent font-normal">Auto-applied ✓</span></span>
            </div>
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-text-3">Outstanding balance</span>
              <span className="font-bold text-navy">₹12,000</span>
            </div>
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-text-3">Credit limit</span>
              <span className="font-bold text-text">₹2,00,000</span>
            </div>
          </div>
        </div>
        <div className="h-8 rounded-lg bg-navy flex items-center justify-center">
          <span className="text-[10px] font-bold text-white">Book & Bill to Account</span>
        </div>
      </div>
    </AppShell>
  );
}

function AgentPortalVisual() {
  const bookings = [
    { ref:"BK-2841", nights:3, rev:"₹16,500", commission:"₹1,650" },
    { ref:"BK-2836", nights:2, rev:"₹11,000", commission:"₹1,100" },
    { ref:"BK-2819", nights:5, rev:"₹27,500", commission:"₹2,750" },
  ];
  return (
    <AppShell title="Travel Agent Portal" subtitle="Riya Travels · Commission Dashboard">
      <div className="p-4 bg-white">
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { l:"Bookings this month", v:"24",     c:"text-blue"   },
            { l:"Total commission",    v:"₹18,400", c:"text-navy"  },
            { l:"Commission rate",     v:"10%",     c:"text-text"  },
          ].map(s=>(
            <div key={s.l} className="bg-bg-2 rounded-lg p-2.5 border border-border text-center">
              <p className="text-[8px] text-text-4 uppercase leading-tight">{s.l}</p>
              <p className={cn("text-[12px] font-bold mt-1", s.c)}>{s.v}</p>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-border overflow-hidden mb-3">
          <div className="grid grid-cols-[auto_auto_auto_1fr] bg-bg-2 border-b border-border text-[8px] font-bold uppercase tracking-widest text-text-4 px-3 py-2 gap-3">
            <span>Ref</span><span>Nights</span><span>Revenue</span><span>Commission</span>
          </div>
          {bookings.map((b,i)=>(
            <div key={i} className="grid grid-cols-[auto_auto_auto_1fr] px-3 py-2.5 border-b border-border last:border-0 gap-3 items-center">
              <span className="text-[10px] font-mono text-text">{b.ref}</span>
              <span className="text-[10px] text-text-3">{b.nights}N</span>
              <span className="text-[10px] text-text-3">{b.rev}</span>
              <span className="text-[10px] font-bold text-mint-accent">{b.commission}</span>
            </div>
          ))}
        </div>
        <div className="h-7 rounded-lg border border-border bg-bg-2 flex items-center justify-center">
          <span className="text-[10px] font-medium text-text-3">Download Commission Statement</span>
        </div>
      </div>
    </AppShell>
  );
}

/* ── Keyed VISUALS registry ─────────────────────────────────── */
const VISUALS = {
  // PMS (existing)
  'booking-calendar': BookingCalendarVisual,
  'checkin-flow':     CheckInVisual,
  'folio':            FolioVisual,
  'ops-dashboard':    OpsVisual,
  // Channel Manager
  'ota-sync':         OTASyncVisual,
  'rate-plans':       RatePlansVisual,
  'channel-bars':     ChannelBarsVisual,
  'multi-brand-dist': MultiBrandDistVisual,
  // Booking Engine
  'booking-widget':   BookingWidgetVisual,
  'conversion':       ConversionVisual,
  'booking-funnel':   BookingFunnelVisual,
  // Revenue Management
  'dynamic-pricing':  DynamicPricingVisual,
  'competitor-rates': CompetitorRatesVisual,
  'group-quote':      GroupQuoteVisual,
  'revenue-dashboard':RevenueDashboardVisual,
  // Guest Experience
  'whatsapp':         WhatsAppVisual,
  'loyalty-card':     LoyaltyCardVisual,
  'upsell-offers':    UpsellOffersVisual,
  'review-feed':      ReviewFeedVisual,
  // CRM
  'lead-pipeline':    LeadPipelineVisual,
  'email-campaign':   EmailCampaignVisual,
  'whatsapp-broadcast':WhatsAppBroadcastVisual,
  'affiliate':        AffiliateVisual,
  // Analytics
  'gm-dashboard':     GMDashboardVisual,
  'finance-dashboard':FinanceDashboardVisual,
  'owner-portal':     OwnerPortalVisual,
  // Operations
  'housekeeping-grid':HousekeepingGridVisual,
  'maintenance':      MaintenanceVisual,
  'inventory':        InventoryVisual,
  'expense':          ExpenseVisual,
  // POS
  'pos-interface':    POSInterfaceVisual,
  'kds':              KDSVisual,
  'qr-menu':          QRMenuVisual,
  // Loyalty
  'promotions':       PromotionsVisual,
  'coupons':          CouponEngineVisual,
  // Automation
  'automation-flow':  AutomationFlowVisual,
  'ops-triggers':     OpsTriggerVisual,
  'rate-alerts':      RateAlertsVisual,
  'report-digest':    ReportDigestVisual,
  // CMS
  'website-builder':  WebsiteBuilderVisual,
  'booking-portal':   BookingPortalVisual,
  'landing-page':     LandingPageVisual,
  'multi-brand-sites':MultiBrandSitesVisual,
  // Security
  'encryption':       EncryptionVisual,
  'rbac':             RBACVisual,
  'audit-log':        AuditLogVisual,
  'infra':            InfraVisual,
  // Corporate Portals
  'corporate-portal': CorporatePortalVisual,
  'agent-portal':     AgentPortalVisual,
};

/* ─────────────────────────────────────────────────────────────
   FEATURE HERO
───────────────────────────────────────────────────────── */
/* Split title string — gradient on last clause/word */
function GradientTitle({ title, variant = "blue" }) {
  // Split at last comma, period-space, or em-dash to find the "impact" phrase
  const match = title.match(/^([\s\S]*?[,.])\s+(.+?)\.?\s*$/) || title.match(/^([\s\S]+\s)(\S+\.?)$/);
  if (match) {
    const after = match[2].replace(/\.$/, "");
    return (
      <>
        {match[1]}{" "}
        <GradientText variant={variant}>{after}.</GradientText>
      </>
    );
  }
  return <>{title}</>;
}

export function FeatureHero({ label, breadcrumb, title, subtitle, badge, screenshotType = "dashboard", variant = "blue" }) {
  const Screenshot = SCREENSHOTS[screenshotType] ?? DashboardShot;
  return (
    <section className="relative overflow-hidden bg-white bg-section-pattern py-20 md:py-28 border-b border-border">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(0,123,255,0.05) 0%, transparent 70%)"
      }} />
      <Container size="xl">
        <nav className="flex items-center gap-1.5 text-xs text-text-4 mb-10">
          <Link href="/platform" className="hover:text-text transition-colors">Platform</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-text-3">{breadcrumb}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <HeroReveal>
          <div className="flex flex-col gap-7">
            {badge && <div><Badge variant="gold" size="sm">{badge}</Badge></div>}
            <SectionLabel>{label}</SectionLabel>
            <h1 className="font-display text-display-lg font-bold text-text leading-tight tracking-tight">
              <GradientTitle title={title} variant={variant} />
            </h1>
            <p className="text-text-3 text-[1.05rem] leading-relaxed max-w-lg">{subtitle}</p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button variant="primary" href="/contact">
                Book a Demo <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="ghost" href="/platform">
                View All Features
              </Button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {[
                { label: "Real-time sync",  color: "text-mint-accent" },
                { label: "White-labeled",   color: "text-blue"        },
                { label: "Cloud-native",    color: "text-navy"        },
              ].map((t) => (
                <div key={t.label} className="flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-full border border-border bg-white text-text-3">
                  <div className={cn("w-1.5 h-1.5 rounded-full bg-current", t.color)} />
                  {t.label}
                </div>
              ))}
            </div>
          </div>
          </HeroReveal>

          <SlideIn from="right" delay={0.15}>
          <div className="relative mt-4 mb-8 sm:mb-10 lg:mt-0 lg:mb-0">
            <Screenshot />
            {/* Floating cards — clean white, no colored backgrounds */}
            <div className="absolute -bottom-5 left-2 sm:-left-6 bg-white rounded-xl px-4 py-3 shadow-lg border border-border w-40 sm:w-48">
              <p className="text-[9px] font-semibold text-text-4 uppercase tracking-wider">Night Audit</p>
              <p className="font-display text-base font-bold text-text mt-0.5">Auto-Scheduled</p>
              <p className="text-[10px] text-text-4 mt-0.5">Runs at 2 AM · No staff needed</p>
            </div>
            <div className="absolute -top-4 right-2 sm:-right-4 bg-white rounded-xl px-3 py-2.5 shadow-lg border border-border">
              <p className="text-[9px] font-semibold text-text-4 uppercase tracking-wider">Direct Bookings</p>
              <p className="font-display text-base font-bold text-blue">↑ 31%</p>
            </div>
          </div>
          </SlideIn>
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   PROBLEM / SOLUTION
   White cards, colored left border — industry-standard pattern
───────────────────────────────────────────────────────── */
export function ProblemSolution({
  oldWay, newWay,
  sectionLabel = "Before vs. After",
  heading = <>Why operators <GradientText variant="gold">make the switch.</GradientText></>,
  oldHeading = "5–7 tools",
  oldSub = "fragmented, expensive",
  newHeading = "1 platform",
  newSub = "everything included",
}) {
  return (
    <section className="py-16 md:py-20 border-b border-border bg-bg-2">
      <Container size="lg">
        <FadeUp className="text-center mb-10">
          <SectionLabel className="mb-3">{sectionLabel}</SectionLabel>
          <h2 className="font-display font-bold text-display-md text-text tracking-tight">
            {heading}
          </h2>
        </FadeUp>

        <FadeUp delay={0.05}>
        <div className="relative grid md:grid-cols-2 rounded-2xl overflow-hidden shadow-2xl shadow-navy/10">

          {/* VS pill — absolute center */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white border-2 border-border shadow-lg items-center justify-center">
            <span className="text-[9px] font-black text-text-3 tracking-widest">VS</span>
          </div>

          {/* Before — dark */}
          <div className="bg-[#0C1829] p-8 md:p-10 flex flex-col gap-0 relative overflow-hidden">
            {/* Subtle noise texture */}
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />

            {/* Header */}
            <div className="mb-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/25 mb-1">The old way</p>
              <div className="flex items-baseline gap-3">
                <p className="font-display font-black text-3xl text-white/80 leading-none">{oldHeading}</p>
                <p className="text-sm text-white/30">{oldSub}</p>
              </div>
              <div className="mt-3 h-px bg-linear-to-r from-white/10 to-transparent" />
            </div>

            <div className="flex flex-col gap-3.5">
              {oldWay.map((line, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <span className="w-5 h-5 rounded-full border border-pink/30 bg-pink/10 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-2.5 h-2.5 text-pink/70" strokeWidth={2.5} />
                  </span>
                  <p className="text-[13px] text-white/40 leading-relaxed">{line}</p>
                </div>
              ))}
            </div>
          </div>

          {/* After — clean light */}
          <div className="bg-white p-8 md:p-10 flex flex-col gap-0 relative overflow-hidden border-l border-border/50">
            {/* Top gradient bar */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-linear-to-r from-blue via-navy to-blue" />
            {/* Soft glow */}
            <div className="absolute top-0 right-0 w-56 h-56 pointer-events-none" style={{ background: "radial-gradient(circle, rgba(0,123,255,0.06) 0%, transparent 70%)" }} />

            {/* Header */}
            <div className="mb-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue mb-1">With StayStack</p>
              <div className="flex items-baseline gap-3">
                <p className="font-display font-black text-3xl text-text leading-none">{newHeading}</p>
                <p className="text-sm text-text-4">{newSub}</p>
              </div>
              <div className="mt-3 h-px bg-linear-to-r from-blue/20 to-transparent" />
            </div>

            <div className="flex flex-col gap-3.5">
              {newWay.map((line, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-mint-bg flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 text-mint-accent" strokeWidth={3} />
                  </span>
                  <p className="text-[13px] text-text-2 leading-relaxed">{line}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
        </FadeUp>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   FEATURE GROUPS — alternating rows with UI mockups
───────────────────────────────────────────────────────── */
export function FeatureGroups({ groups }) {
  const iconBgs = [
    "bg-blue-4/40 text-blue",
    "bg-pink-3/50 text-pink",
    "bg-mint-bg text-mint-accent",
    "bg-gold-3/60 text-gold",
  ];

  return (
    <section className="py-16 md:py-24 border-b border-border">
      <Container size="xl">
        <FadeUp>
        <div className="text-center mb-16">
          <SectionLabel className="mb-3">What's included</SectionLabel>
          <h2 className="font-display font-bold text-display-md text-text tracking-tight max-w-xl mx-auto">
            Every tool your team needs, <GradientText variant="blue">in one place</GradientText>
          </h2>
        </div>
        </FadeUp>

        <div className="space-y-20 md:space-y-28">
          {groups.map((g, i) => {
            const Visual   = (g.visual && VISUALS[g.visual]) || GROUP_VISUALS[i % GROUP_VISUALS.length];
            const isEven   = i % 2 === 0;
            const iconCls  = iconBgs[i % iconBgs.length];

            return (
              <div key={g.title} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Text */}
                <FadeUp>
                <div className={cn("flex flex-col gap-6", !isEven && "lg:order-2")}>
                  <div className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", iconCls.split(" ")[0])}>
                        <Icon name={g.icon} className={cn("w-5 h-5", iconCls.split(" ")[1])} />
                      </div>
                      <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-card border border-border flex items-center justify-center text-[10px] font-bold text-text-4 tabular-nums">
                        {i + 1}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-text text-2xl leading-snug tracking-tight">{g.title}</h3>
                      <p className="text-text-3 text-base leading-relaxed mt-2">{g.desc}</p>
                    </div>
                  </div>

                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {g.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-text-3">
                        <div className="w-4.5 h-4.5 rounded-full bg-mint flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 text-mint-accent" strokeWidth={3} />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                </FadeUp>

                {/* Visual */}
                <FadeUp delay={0.1}>
                <div className={cn("overflow-x-auto", !isEven && "lg:order-1")}>
                  <div className="min-w-80">
                    <Visual />
                  </div>
                </div>
                </FadeUp>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   HOW IT WORKS
───────────────────────────────────────────────────────── */
export function HowItWorks({ steps }) {
  return (
    <section className="py-16 md:py-24 bg-bg-2 border-y border-border">
      <Container size="lg">
        <FadeUp>
          <div className="text-center mb-10">
            <SectionLabel className="mb-3">How it works</SectionLabel>
            <h2 className="font-display font-bold text-display-md text-text tracking-tight">
              Up and running <GradientText variant="blue">in hours, not months.</GradientText>
            </h2>
          </div>
        </FadeUp>
        <WaveSteps steps={steps} />
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   FULL CHECKLIST — dark navy panel
───────────────────────────────────────────────────────── */
export function FullChecklist({ label = "Complete Feature List", items }) {
  return (
    <section className="py-16 md:py-24 border-b border-border">
      <Container size="lg">
        <FadeUp>
        <div className="rounded-2xl bg-navy overflow-hidden">
          <div className="px-8 md:px-12 py-8 border-b border-white/10 flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1">
              <p className="text-[10px] font-semibold text-white/40 uppercase tracking-widest mb-1">{label}</p>
              <h3 className="font-display font-bold text-xl text-white tracking-tight">
                Everything included — no hidden add-ons.
              </h3>
            </div>
            <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-2.5 border border-white/10 shrink-0">
              <Check className="w-4 h-4 text-mint-accent" />
              <span className="text-sm font-semibold text-white">{items.length} features</span>
            </div>
          </div>
          <div className="px-8 md:px-12 py-8 grid md:grid-cols-2 gap-x-12 gap-y-3">
            {items.map((f) => (
              <div key={f} className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-mint-accent flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                </div>
                <span className="text-sm text-white/70">{f}</span>
              </div>
            ))}
          </div>
        </div>
        </FadeUp>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   BENEFIT STATS — compact stat strip
───────────────────────────────────────────────────────── */
export function BenefitStats({ stats }) {
  const accentColors = ["text-blue", "text-mint-accent", "text-navy", "text-gold"];
  const iconBgs = ["bg-blue-4/40", "bg-mint-bg", "bg-navy/10", "bg-gold-3/60"];
  const defaultIcons = ["Cloud", "RefreshCw", "Zap", "Shield"];
  return (
    <section className="py-10 md:py-14 bg-bg-2 border-y border-border">
      <Container size="lg">
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <StaggerItem key={s.label}>
            <div className="flex items-center gap-4 bg-white rounded-xl border border-border px-5 py-4 h-full">
              <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center shrink-0", iconBgs[i % iconBgs.length])}>
                <Icon name={s.icon || defaultIcons[i % defaultIcons.length]} className={cn("w-5 h-5", accentColors[i % accentColors.length])} />
              </div>
              <div>
                <p className={cn("font-display font-bold text-lg leading-tight", accentColors[i % accentColors.length])}>{s.value}</p>
                <p className="text-sm font-semibold text-text leading-snug">{s.label}</p>
                {s.sub && <p className="text-[11px] text-text-4 leading-snug mt-0.5">{s.sub}</p>}
              </div>
            </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   INTEGRATION CONTEXT
───────────────────────────────────────────────────────── */
export function IntegrationContext() {
  return null;
}

/* ─────────────────────────────────────────────────────────────
   RELATED FEATURES
───────────────────────────────────────────────────────── */
export function RelatedFeatures({ features }) {
  const iconBgs = ["bg-blue-4/40 text-blue", "bg-navy/10 text-navy", "bg-blue-4/40 text-blue"];
  return (
    <section className="py-16 md:py-20 border-b border-border">
      <Container size="lg">
        <FadeUp><SectionLabel className="mb-8">Explore more modules</SectionLabel></FadeUp>
        <StaggerContainer className="grid md:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const ic = iconBgs[i % iconBgs.length];
            return (
              <StaggerItem key={f.href}>
              <Link href={f.href} className="group block h-full">
                <div className="p-7 rounded-xl bg-white border border-border flex flex-col gap-5 h-full transition-all group-hover:-translate-y-1 group-hover:shadow-md group-hover:border-border-2">
                  <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center shrink-0", ic.split(" ")[0])}>
                    <Icon name={f.icon} className={cn("w-5 h-5", ic.split(" ")[1])} />
                  </div>
                  <div className="flex-1">
                    <p className="font-display font-bold text-text text-lg leading-snug">{f.name}</p>
                    <p className="text-text-3 text-sm leading-relaxed mt-1.5">{f.desc}</p>
                  </div>
                  <span className="text-sm font-semibold text-blue flex items-center gap-1.5">
                    Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   OUTCOME METRICS
───────────────────────────────────────────────────────── */
export function OutcomeMetrics({ metrics }) {
  const numColors = ["text-blue", "text-navy", "text-blue", "text-navy"];
  return (
    <section className="py-16 md:py-24 bg-white border-b border-border">
      <Container size="lg">
        <FadeUp>
        <div className="mb-12">
          <SectionLabel className="mb-2">Operator Outcomes</SectionLabel>
          <h2 className="font-display font-bold text-display-md text-text tracking-tight">
            Real results. <GradientText variant="gold">Real hotels.</GradientText>
          </h2>
        </div>
        </FadeUp>
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {metrics.map((m, i) => (
            <StaggerItem key={i}>
            <div className="p-7 rounded-xl bg-white border border-border flex flex-col gap-4 hover:shadow-sm hover:border-border-2 transition-all h-full">
              <p className={cn("font-display font-bold text-display-md leading-none", numColors[i % numColors.length])}>
                {m.metric}
              </p>
              <div>
                <p className="font-semibold text-text text-sm leading-snug">{m.label}</p>
                <p className="text-text-4 text-[11px] mt-2 leading-relaxed">{m.attribution}</p>
              </div>
            </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   FEATURE TESTIMONIAL — carousel slider
───────────────────────────────────────────────────────── */
const DEFAULT_TESTIMONIALS = [
  {
    quote: "We cut check-in time from 12 minutes to under 3. The folio reconciliation alone saved our front office 2 hours every single night.",
    name: "Rahul Mehra",
    role: "General Manager",
    company: "The Riverside Suites, Rishikesh",
  },
  {
    quote: "StayStack replaced six different systems. The night audit used to take two staff members 90 minutes. Now it runs automatically while we sleep.",
    name: "Priya Sharma",
    role: "Revenue Manager",
    company: "Skyline Serviced Residences",
  },
  {
    quote: "From the moment we went live, our OTA commission dropped by 28% in the first 60 days. The direct booking engine just works.",
    name: "Arjun Mehta",
    role: "Director of Operations",
    company: "Meridian Hotels Group",
  },
];

export function FeatureTestimonial({ quote, name, role, company, testimonials }) {
  const [active, setActive] = React.useState(0);

  const slides = testimonials?.length
    ? testimonials
    : quote
      ? [{ quote, name, role, company }]
      : DEFAULT_TESTIMONIALS;

  const prev = () => setActive((a) => (a - 1 + slides.length) % slides.length);
  const next = () => setActive((a) => (a + 1) % slides.length);

  React.useEffect(() => {
    if (slides.length <= 1) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [slides.length]);

  const current = slides[active];
  const initials = current.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <section className="py-16 md:py-20 bg-bg-2 border-b border-border">
      <Container size="md">
        <FadeUp>
          <div className="relative rounded-xl bg-white border border-border overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="p-10 md:p-14"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-text text-xl md:text-2xl font-display leading-relaxed font-medium max-w-2xl">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-border">
                  <div className="w-11 h-11 rounded-full bg-navy flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-white">{initials}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-text text-sm">{current.name}</p>
                    <p className="text-xs text-text-3">{current.role} · {current.company}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            {slides.length > 1 && (
              <div className="flex items-center justify-between px-10 md:px-14 pb-8">
                {/* Dots */}
                <div className="flex gap-2">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActive(i)}
                      className={cn(
                        "h-1.5 rounded-full transition-all",
                        i === active ? "bg-blue w-6" : "bg-border w-2 hover:bg-text-4",
                      )}
                    />
                  ))}
                </div>
                {/* Arrow buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={prev}
                    className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-text-3 hover:text-text hover:border-border-2 transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                  </button>
                  <button
                    onClick={next}
                    className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-text-3 hover:text-text hover:border-border-2 transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   MID-PAGE CTA — neutral strip
───────────────────────────────────────────────────────── */
export function MidPageCTA() {
  return null;
}

/* ─────────────────────────────────────────────────────────────
   ROI CALLOUT
───────────────────────────────────────────────────────── */
export function ROICallout({
  title = "Calculate your potential ROI",
  desc  = "See how much you could save in OTA commissions, staff time, and operational overhead with StayStack.",
  metrics = [
    { label: "OTA savings",      value: "₹4–6L/mo",  note: "typical, 30–80 room property" },
    { label: "Staff time saved", value: "~2 hrs/day", note: "front office + reconciliation" },
    { label: "RevPAR lift",      value: "Up to 31%",  note: "first quarter after switching" },
  ],
}) {
  return (
    <section className="py-10 md:py-14 border-b border-border">
      <Container size="md">
        <FadeUp>
        <div className="rounded-xl border border-border bg-white overflow-hidden">
          <div className="px-7 py-5 border-b border-border bg-bg-2 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-semibold text-text text-sm">{title}</p>
              <p className="text-text-3 text-xs mt-0.5 leading-relaxed">{desc}</p>
            </div>
          </div>
          <div className="p-7 grid sm:grid-cols-3 gap-4">
            {metrics.map((m, i) => {
              const numColors = ["text-blue", "text-navy", "text-blue"];
              return (
                <div key={m.label} className="bg-bg-2 rounded-xl p-4 border border-border">
                  <p className="text-[10px] text-text-4 uppercase tracking-wide mb-1">{m.label}</p>
                  <p className={cn("font-display font-bold text-xl", numColors[i])}>{m.value}</p>
                  <p className="text-[10px] text-text-4 mt-1 leading-snug">{m.note}</p>
                </div>
              );
            })}
          </div>
          <div className="px-7 pb-7">
            <Button variant="navy" href="/contact">
              Talk to us about your numbers <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
        </FadeUp>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   FEATURE CTA — dark navy
───────────────────────────────────────────────────────── */
export function FeatureCTA({ title, subtitle }) {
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
        <FadeUp>
          <div className="relative text-center flex flex-col items-center gap-7">
            <h2 className="font-display font-bold text-display-md text-white tracking-tight leading-tight max-w-2xl">
              {title ?? "Ready to see it in action?"}
            </h2>
            {subtitle && (
              <p className="text-white/55 text-[15px] max-w-md leading-relaxed">{subtitle}</p>
            )}
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/contact" size="lg" className="bg-white text-navy hover:bg-white/90 shadow-lg font-bold">
                Book a Demo <ArrowRight className="w-4 h-4" />
              </Button>
              <Link
                href="/platform"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold text-white/80 hover:text-white border border-white/20 hover:border-white/40 rounded-xl transition-all"
              >
                Explore Full Platform
              </Link>
            </div>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
