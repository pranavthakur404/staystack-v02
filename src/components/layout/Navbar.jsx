"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown, Menu, X, ArrowRight,
  Building2, Wrench, UtensilsCrossed, Zap,
  Signal, Target, TrendingUp, Globe,
  Bell, Users, Award, Briefcase, BarChart3, Layers, Shield,
  Building, Store, TreePine, Network, Link2,
  Hotel, LayoutGrid,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

/* ── Icon registry ───────────────────────────────────────── */
const ICONS = {
  Building2, Wrench, UtensilsCrossed, Zap,
  Signal, Target, TrendingUp, Globe,
  Bell, Users, Award, Briefcase, BarChart3, Layers, Shield,
  Building, Store, TreePine, Network, Link2,
  Hotel, LayoutGrid,
};

/* ── Mega menu data ──────────────────────────────────────── */
const PLATFORM_MENU = {
  type: "platform",
  promo: [
    {
      title: "Platform Overview",
      description: "Explore the operating system for modern hotels.",
      href: "/platform",
    },
    {
      title: "Multi-Brand Strategy",
      description: "One property → multiple brands. Industry-first.",
      href: "/platform/multi-brand",
      badge: "Industry-First",
    },
  ],
  columns: [
    {
      title: "Property Management (PMS)",
      subtitle: "Full reservation lifecycle & front desk.",
      groups: [
        {
          label: "Operations",
          items: [
            { label: "PMS & Front Office",   href: "/platform/pms",        icon: "Building2" },
            { label: "Housekeeping & Ops",   href: "/platform/operations",  icon: "Wrench" },
            { label: "F&B POS",              href: "/platform/pos",         icon: "UtensilsCrossed" },
            { label: "Automation Engine",    href: "/platform/automation",  icon: "Zap" },
          ],
        },
        {
          label: "Guest",
          items: [
            { label: "Guest Experience",   href: "/platform/guest-experience", icon: "Bell" },
            { label: "Loyalty & Upselling", href: "/platform/loyalty",         icon: "Award" },
          ],
        },
      ],
    },
    {
      title: "Distribution & Revenue",
      subtitle: "Maximise direct bookings & RevPAR.",
      groups: [
        {
          items: [
            { label: "Channel Manager",        href: "/platform/channel-manager",   icon: "Signal" },
            { label: "Booking Engine",          href: "/platform/booking-engine",    icon: "Target" },
            { label: "Revenue Management",      href: "/platform/revenue-management",icon: "TrendingUp" },
            { label: "CMS & Digital Presence",  href: "/platform/cms",               icon: "Globe" },
          ],
        },
      ],
    },
    {
      title: "Growth & Intelligence",
      subtitle: "Scale smarter with data and automation.",
      groups: [
        {
          items: [
            { label: "CRM & Marketing",      href: "/platform/crm",              icon: "Users" },
            { label: "Corporate Portals",    href: "/platform/corporate-portals", icon: "Briefcase" },
            { label: "Analytics & BI",       href: "/platform/analytics",        icon: "BarChart3" },
            { label: "Multi-Brand Strategy", href: "/platform/multi-brand",      icon: "Layers", badge: "Industry-First" },
            { label: "Security & Compliance",href: "/platform/security",         icon: "Shield" },
          ],
        },
      ],
    },
  ],
};

const SOLUTIONS_MENU = {
  type: "solutions",
  columns: [
    {
      title: "By Property Type",
      icon: Building2,
      items: [
        { label: "Hotels",                  href: "/solutions/independent-hotels", icon: "Building2" },
        { label: "Hotel Groups",            href: "/solutions/hotel-groups",       icon: "LayoutGrid" },
        { label: "Serviced Apartments",     href: "/solutions/serviced-apartments",icon: "Building" },
        { label: "Resorts & B&Bs",          href: "/solutions/resorts",            icon: "TreePine" },
        { label: "Franchise Chains",        href: "/solutions/franchise",          icon: "Link2" },
        { label: "Hospitality Mgmt Co.",    href: "/solutions/hmc",                icon: "Network" },
      ],
    },
    {
      title: "By Goal",
      icon: TrendingUp,
      items: [
        { label: "Reduce OTA dependency",     href: "/solutions/independent-hotels" },
        { label: "Scale without penalties",   href: "/solutions/hotel-groups" },
        { label: "Launch branded portal",     href: "/platform/cms" },
        { label: "Automate operations",       href: "/platform/automation" },
        { label: "Grow direct revenue",       href: "/platform/revenue-management" },
      ],
    },
  ],
  highlightCard: {
    tag: "Industry-First",
    stat: "1 property",
    subtitle: "3× revenue segments",
    description: "Multi-Brand Strategy",
    href: "/platform/multi-brand",
  },
};

const RESOURCES_MENU = {
  type: "resources",
  columns: [
    {
      title: "Learn",
      items: [
        { label: "Blog", href: "/blog", desc: "Product updates, hospitality insights, and best practices." },
        { label: "Why StayStack", href: "/why-staystack", desc: "How we're different from legacy PMS platforms." },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "Pricing", href: "/pricing", desc: "One plan. Every module. No per-property fees." },
        { label: "Contact", href: "/contact", desc: "Talk to the team — sales, support, or partnerships." },
      ],
    },
  ],
};

const MENUS = {
  Platform: PLATFORM_MENU,
  Solutions: SOLUTIONS_MENU,
  Resources: RESOURCES_MENU,
};

const NAV_ITEMS = [
  { label: "Platform",      type: "mega" },
  { label: "Solutions",     type: "mega" },
  { label: "Pricing",       href: "/pricing" },
  { label: "Why StayStack", href: "/why-staystack" },
  // { label: "Dashboard",     href: "/dashboard" },
  { label: "Contact",       href: "/contact" },
  { label: "Resources",     type: "mega" },
];

/* ── Platform promo cards ────────────────────────────────── */
function PlatformOverviewCard({ onClose }) {
  return (
    <Link href="/platform" onClick={onClose} className="group block">
      <div
        className="overflow-hidden rounded-xl relative mb-3 flex flex-col"
        style={{ background: "linear-gradient(160deg, #EBF4FF 0%, #DAEEFF 100%)", height: 200 }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,123,255,0.12) 0%, transparent 70%)" }} />
        <div className="relative flex-1 px-3 pb-0 flex items-end overflow-hidden">
          <img
            src="/Hero Section Dashboard.svg"
            alt="StayStack Dashboard"
            className="w-full rounded-t-lg"
            style={{
              boxShadow: "0 -4px 24px rgba(18,62,134,0.14), 0 0 0 1px rgba(18,62,134,0.06)",
              transform: "translateY(4px)",
            }}
          />
        </div>
      </div>
      <h3 className="text-[14px] font-semibold text-text group-hover:text-blue transition-colors leading-snug">
        Platform Overview
      </h3>
      <p className="mt-0.5 text-[12px] text-text-3 leading-relaxed">Explore the OS for modern hotels.</p>
    </Link>
  );
}

function MultiBrandCard({ onClose }) {
  return (
    <Link href="/platform/multi-brand" onClick={onClose} className="group block">
      <div className="overflow-hidden rounded-xl bg-linear-to-br from-navy via-navy to-navy-3 aspect-video relative flex flex-col justify-between p-5">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.15) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.15) 1px,transparent 1px)", backgroundSize: "28px 28px" }} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 80% at 15% 50%, rgba(0,123,255,0.35) 0%, transparent 70%)" }} />
        <span className="relative text-[9px] font-bold uppercase tracking-[0.15em] text-white/40">Industry-First</span>
        <div className="relative">
          <p className="text-[2rem] font-black text-white leading-none">1 Property</p>
          <p className="text-[12px] font-bold text-blue-3 mt-1">→ 3× Revenue Brands</p>
        </div>
      </div>
    </Link>
  );
}

/* ── Column link item ────────────────────────────────────── */
function ColumnItem({ item, minimal = false, onClose }) {
  const Icon = item.icon ? ICONS[item.icon] : null;
  return (
    <Link
      href={item.href}
      onClick={onClose}
      className="group inline-flex items-center gap-2 text-[14px] font-medium text-text-2 hover:text-text transition-colors"
    >
      {Icon && !minimal && (
        <div className="w-6 h-6 rounded-md bg-bg-2 group-hover:bg-blue-4/40 flex items-center justify-center shrink-0 transition-colors">
          <Icon className="w-3.5 h-3.5 text-text-3 group-hover:text-blue transition-colors" />
        </div>
      )}
      <span>{item.label}</span>
      {item.badge && (
        <span className="text-[8px] font-bold px-1.5 py-0.5 bg-gold-3 text-gold rounded-full whitespace-nowrap shrink-0">
          {item.badge}
        </span>
      )}
      <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-150" />
    </Link>
  );
}

/* ── Mega menu panels ────────────────────────────────────── */
function PlatformPanel({ menu, onClose }) {
  return (
    <div className="mx-auto grid max-w-7xl px-6 xl:px-8 grid-cols-[300px_1fr_1fr_1fr]">
      <div className="border-r border-border px-0 pr-8 py-8">
        <PlatformOverviewCard onClose={onClose} />
      </div>
      {menu.columns.map((col, ci) => {
        const isLast = ci === menu.columns.length - 1;
        return (
          <div key={ci} className={cn("px-8 py-8 flex flex-col", !isLast && "border-r border-border")}>
            <h3 className="text-[13px] font-bold text-text mb-1 leading-snug">{col.title}</h3>
            <p className="text-[12px] text-text-3 mb-5">{col.subtitle}</p>
            <div className="space-y-5 flex-1">
              {col.groups.map((group, gi) => (
                <div key={gi}>
                  {group.label && (
                    <p className="text-[10px] font-bold uppercase tracking-widest text-text-4 mb-3">{group.label}</p>
                  )}
                  <ul className="space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <ColumnItem item={item} onClose={onClose} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {isLast && (
              <div className="mt-5">
                <MultiBrandCard onClose={onClose} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function SolutionsPanel({ menu, onClose }) {
  return (
    <div className="mx-auto grid max-w-7xl px-6 xl:px-8 grid-cols-[1fr_1fr_360px]">
      {menu.columns.map((col, ci) => (
        <div key={ci} className={cn("px-0 py-10", ci === 0 ? "pr-10 border-r border-border" : "px-10 border-r border-border")}>
          <p className="text-[10px] font-bold uppercase tracking-widest text-text-4 mb-5">{col.title}</p>
          <ul className="space-y-3">
            {col.items.map((item) => (
              <li key={item.label}>
                <ColumnItem item={item} minimal onClose={onClose} />
              </li>
            ))}
          </ul>
          {ci === 0 && (
            <Link
              href="/solutions"
              onClick={onClose}
              className="inline-flex items-center gap-1 mt-5 text-[13px] font-semibold text-blue hover:text-blue/70 transition-colors"
            >
              View all solutions <ArrowRight size={13} />
            </Link>
          )}
        </div>
      ))}
      <div className="py-8 pl-10">
        <Link
          href={menu.highlightCard.href}
          onClick={onClose}
          className="block rounded-2xl bg-linear-to-br from-navy to-navy-3 p-8 h-full group"
        >
          <span className="inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white/70">
            {menu.highlightCard.tag}
          </span>
          <p className="mt-8 text-5xl font-black text-white leading-none">{menu.highlightCard.stat}</p>
          <p className="mt-3 text-xl font-black uppercase leading-tight text-white/80">
            {menu.highlightCard.subtitle}
          </p>
          <p className="mt-6 text-sm font-semibold text-blue-3 group-hover:text-white transition-colors">
            {menu.highlightCard.description} →
          </p>
        </Link>
      </div>
    </div>
  );
}

function ResourcesPanel({ menu, onClose }) {
  return (
    <div className="mx-auto grid max-w-7xl px-6 xl:px-8 grid-cols-[260px_1fr_1fr]">
      <div className="border-r border-border pr-8 py-8">
        <Link href="/why-staystack" onClick={onClose} className="group block h-full">
          <div className="rounded-2xl bg-linear-to-br from-navy via-navy to-navy-3 p-6 h-full flex flex-col justify-between min-h-45">
            <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/40">Why StayStack</span>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <p className="text-3xl font-black text-white leading-none">5–7×</p>
                <p className="text-[11px] font-semibold text-blue-3">Tools replaced</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[{ v: "100+", l: "OTAs" }, { v: "∞", l: "Properties" }, { v: "Day 1", l: "Go-live" }, { v: "Zero", l: "Hidden costs" }].map((s) => (
                  <div key={s.l} className="bg-white/8 rounded-lg px-2 py-1.5">
                    <p className="text-[13px] font-bold text-white leading-none">{s.v}</p>
                    <p className="text-[9px] text-white/40 mt-0.5">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-[11px] text-blue-3 group-hover:text-white transition-colors font-semibold mt-2">
              See why operators switch →
            </p>
          </div>
        </Link>
      </div>
      {menu.columns.map((col, ci) => (
        <div key={ci} className={cn("py-8", ci === 0 ? "px-8 border-r border-border" : "px-8")}>
          <p className="text-[10px] font-bold uppercase tracking-widest text-text-4 mb-5">{col.title}</p>
          <ul className="space-y-3">
            {col.items.map((item) => (
              <li key={item.label}>
                <ColumnItem item={item} minimal onClose={onClose} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function MegaMenuPanel({ menu, onClose }) {
  if (menu.type === "platform") return <PlatformPanel menu={menu} onClose={onClose} />;
  if (menu.type === "solutions") return <SolutionsPanel menu={menu} onClose={onClose} />;
  if (menu.type === "resources") return <ResourcesPanel menu={menu} onClose={onClose} />;
  return null;
}

/* ── Logo ────────────────────────────────────────────────── */
function Logo({ onClick }) {
  return (
    <Link href="/" onClick={onClick} className="flex items-center shrink-0">
      <img src="/stayStack-transparent.fe144ec2.png" alt="StayStack" className="h-8 w-auto" />
    </Link>
  );
}

/* ── Navbar ───────────────────────────────────────────────── */
export default function Navbar() {
  const [openMenu, setOpenMenu]         = useState(null);
  const [scrolled, setScrolled]         = useState(false);
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [mobileSubMenu, setMobileSubMenu] = useState(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") { setOpenMenu(null); setMobileOpen(false); setMobileSubMenu(null); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const openMega = (name) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(name);
  };
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 100);
  };
  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSubMenu(null);
  };

  const currentMenu = openMenu ? MENUS[openMenu] : null;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-[68px] flex items-center transition-all duration-300",
          scrolled
            ? "bg-white/97 backdrop-blur-lg shadow-sm border-b border-border"
            : "bg-bg/90 backdrop-blur-md border-b border-border/50"
        )}
      >
        <div className="mx-auto px-4 sm:px-6 lg:px-8 w-full max-w-7xl flex items-center gap-8">
          <Logo onClick={closeAll} />

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8 flex-1">
            {NAV_ITEMS.map((item) => {
              const isMega = item.type === "mega";
              const isOpen = openMenu === item.label;

              if (isMega) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => openMega(item.label)}
                    onMouseLeave={closeMega}
                  >
                    <button
                      type="button"
                      className={cn(
                        "flex items-center gap-1 text-[14px] font-medium transition-colors",
                        isOpen ? "text-text" : "text-text-2 hover:text-text"
                      )}
                      aria-expanded={isOpen}
                    >
                      {item.label}
                      <ChevronDown size={14} className={cn("transition-transform duration-200", isOpen && "rotate-180")} />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeAll}
                  className="text-[14px] font-medium text-text-2 hover:text-text transition-colors"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center ml-auto">
            <Link href="#" className="text-[14px] font-medium text-text-2 hover:text-text transition-colors mr-5">
              Login
            </Link>
            <div className="w-px h-4 bg-border mr-5" />
            <Button variant="primary" size="sm" href="/contact" onClick={closeAll}>
              Book a Demo
            </Button>
          </div>

          <button
            className="lg:hidden ml-auto p-2 text-text-2 rounded-lg hover:bg-bg-2 transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Desktop mega panel — animated */}
      <AnimatePresence>
        {openMenu && currentMenu && (
          <motion.div
            key={openMenu}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="fixed top-[68px] left-0 right-0 z-40 border-t border-b border-border bg-white shadow-[0_24px_60px_rgba(18,62,134,0.07)] hidden lg:block"
            onMouseEnter={() => openMega(openMenu)}
            onMouseLeave={closeMega}
          >
            <MegaMenuPanel menu={currentMenu} onClose={closeAll} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu — animated drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[59] bg-black/30 lg:hidden"
              onClick={closeAll}
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="fixed top-0 right-0 bottom-0 z-[60] w-full max-w-sm bg-bg flex flex-col overflow-y-auto lg:hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 h-[68px] border-b border-border shrink-0">
                <Logo onClick={closeAll} />
                <button
                  onClick={closeAll}
                  className="p-2 text-text-2 rounded-lg hover:bg-bg-2 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col p-4 flex-1">
                {NAV_ITEMS.map((item) => {
                  const isMega = item.type === "mega";
                  const isOpen = mobileSubMenu === item.label;
                  const menu = isMega ? MENUS[item.label] : null;

                  return (
                    <div key={item.label}>
                      {isMega ? (
                        <button
                          type="button"
                          className="flex items-center justify-between w-full px-3 py-3 text-[15px] font-medium text-text-2 hover:text-text rounded-xl hover:bg-bg-2 transition-colors text-left"
                          onClick={() => setMobileSubMenu(isOpen ? null : item.label)}
                        >
                          <span>{item.label}</span>
                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="inline-flex"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </motion.span>
                        </button>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={closeAll}
                          className="flex items-center w-full px-3 py-3 text-[15px] font-medium text-text-2 hover:text-text rounded-xl hover:bg-bg-2 transition-colors"
                        >
                          {item.label}
                        </Link>
                      )}

                      {/* Mobile sub items — animated accordion */}
                      <AnimatePresence initial={false}>
                        {isMega && isOpen && menu && (
                          <motion.div
                            key="submenu"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: [0.21, 0.47, 0.32, 0.98] }}
                            className="overflow-hidden"
                          >
                            <div className="pl-3 mt-1 mb-2 flex flex-col gap-0.5">
                              {menu.columns?.flatMap((col) =>
                                (col.groups ?? []).flatMap((g) => g.items ?? []).concat(col.items ?? [])
                              ).map((subItem) => {
                                const Icon = subItem.icon ? ICONS[subItem.icon] : null;
                                return (
                                  <Link
                                    key={subItem.href + subItem.label}
                                    href={subItem.href}
                                    onClick={closeAll}
                                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-text-2 hover:bg-bg-2 hover:text-text transition-colors"
                                  >
                                    {Icon ? (
                                      <div className="w-7 h-7 rounded-lg bg-bg-2 flex items-center justify-center shrink-0">
                                        <Icon className="w-3.5 h-3.5 text-text-3" />
                                      </div>
                                    ) : (
                                      <div className="w-7 h-7 shrink-0" />
                                    )}
                                    {subItem.label}
                                    {subItem.badge && (
                                      <span className="text-[8px] font-bold px-1.5 py-0.5 bg-gold-3 text-gold rounded-full ml-1">
                                        {subItem.badge}
                                      </span>
                                    )}
                                  </Link>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </nav>

              <div className="p-4 pb-8 border-t border-border">
                <Button variant="primary" href="/contact" onClick={closeAll} className="w-full justify-center">
                  Book a Demo
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
