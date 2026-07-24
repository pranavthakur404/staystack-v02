export const platformModules = [
  {
    icon: "Building2",
    name: "PMS & Front Office",
    desc: "Full reservation lifecycle, room allocation, check-in/out, folios",
    tags: ["Reservations", "Folios", "Night Audit"],
    href: "/platform/pms",
  },
  {
    icon: "Signal",
    name: "Channel Manager",
    desc: "Real-time sync with 100+ OTAs. Rate parity, overbooking prevention, bulk updates.",
    tags: ["OTA Sync", "Rate Parity", "Multi-Brand"],
    href: "/platform/channel-manager",
  },
  {
    icon: "TrendingUp",
    name: "Revenue Management",
    desc: "AI-powered dynamic pricing, competitor rate intelligence, demand forecasting built-in.",
    tags: ["AI Pricing", "Forecasting", "RevPAR"],
    href: "/platform/revenue-management",
  },
  {
    icon: "Globe",
    name: "CMS & Digital Presence",
    desc: "Drag-and-drop website builder, booking portals, landing pages — live in minutes.",
    tags: ["Website Builder", "SEO", "Day-1 Live"],
    href: "/platform/cms",
  },
  {
    icon: "Users",
    name: "Sales & Marketing CRM",
    desc: "Lead pipeline, WhatsApp campaigns, affiliate tools, and campaign ROI.",
    tags: ["CRM", "WhatsApp Bot", "Affiliates"],
    href: "/platform/crm",
  },
  {
    icon: "Bell",
    name: "Guest Experience",
    desc: "Digital check-in, loyalty, personalised upsells, and automated guest communication.",
    tags: ["Digital Check-in", "Loyalty", "Upsell"],
    href: "/platform/guest-experience",
  },
  {
    icon: "Wrench",
    name: "Operations & Back Office",
    desc: "Housekeeping, maintenance tickets, inventory, expense management.",
    tags: ["Housekeeping", "Maintenance", "Inventory"],
    href: "/platform/operations",
  },
  {
    icon: "UtensilsCrossed",
    name: "F&B POS",
    desc: "Multi-outlet POS, digital menus, table management, QR self-ordering.",
    tags: ["Multi-Outlet", "QR Ordering", "KDS"],
    href: "/platform/pos",
  },
  {
    icon: "BarChart3",
    name: "Analytics & BI",
    desc: "Cross-property dashboards for owners, GMs, and finance teams.",
    tags: ["Owner Portal", "P&L", "BI Dashboards"],
    href: "/platform/analytics",
  },
];

export const comparisonRows = [
  { feature: "Property Management (PMS)", traditional: true, staystack: true },
  { feature: "Channel Manager", traditional: "~", staystack: true },
  { feature: "Revenue Management (RMS)", traditional: false, staystack: true },
  { feature: "Website & Booking Engine (CMS)", traditional: false, staystack: true },
  { feature: "Multi-Brand Strategy Model", traditional: false, staystack: true, highlight: true },
  { feature: "Corporate & Agent Portals", traditional: false, staystack: true },
  { feature: "Affiliate & Campaign Marketing", traditional: false, staystack: true },
  { feature: "F&B POS", traditional: "~", staystack: true },
  { feature: "AI-Powered Pricing & Forecasting", traditional: false, staystack: true },
  { feature: "WhatsApp Automation", traditional: false, staystack: true },
  { feature: "Owner Portal & BI Dashboards", traditional: false, staystack: true },
  { feature: "Unlimited Properties/Rooms/Users", traditional: false, staystack: true },
  { feature: "Complete White-Labeling", traditional: false, staystack: true },
  { feature: "End-to-End Encryption", traditional: false, staystack: true },
];

export const exclusiveFeatures = [
  "Multi-Brand Strategy Engine",
  "Built-in Website + Booking Engine + Landing Page CMS",
  "Owner Portal with Multi-Property Analytics",
  "Unified Automation Engine (all departments)",
  "Internal Ticketing System with SLA timers",
  "Digital Check-In + KYC + Feedback Workflow",
  "Corporate Portal & Allotment System",
  "AI Formula-Based Multi-Pricing Engine",
  "Full Loyalty & Membership Engine",
  "100% Complete White-Labeling",
  "Integrated Landing Page Builder for Marketing",
  "End-to-End Encryption (industry-first)",
  "AI Revenue Tools Embedded Natively",
  "Brand-Level Custom Themes & Identity Controls",
  "Preventive Maintenance + Inventory + Expenses in One Suite",
  "Unified Guest Portal with Payments, Loyalty & Service Requests",
];

export const differentiators = [
  {
    number: "01",
    title: "Unified All-in-One Cloud",
    desc: "PMS, CRS, CRM, CMS, RMS, Channel Manager, Loyalty, Task Management, BI in one login",
  },
  {
    number: "02",
    title: "Multi-Brand Strategy",
    desc: "The only platform: one property → multiple brands with zero duplication",
  },
  {
    number: "03",
    title: "100% Complete White-Labeling",
    desc: "Booking engine, portals, check-in forms, communications, all under your brand",
  },
  {
    number: "04",
    title: "Intelligent Automation",
    desc: "Automated check-ins, housekeeping triggers, escalations, payment reminders",
  },
  {
    number: "05",
    title: "AI-Driven Revenue",
    desc: "Built-in RMS with competitor rate insights, forecasting, surge pricing automation",
  },
  {
    number: "06",
    title: "Corporate & B2B Ecosystem",
    desc: "Corporate accounts, contracted pricing, credit billing, self-serve portals",
  },
  {
    number: "07",
    title: "End-to-End Guest Journey",
    desc: "Pre-arrival → arrival → in-stay → checkout, fully digitized",
  },
  {
    number: "08",
    title: "Owner-Level Transparency",
    desc: "Multi-property dashboards for revenue, costs, maintenance, benchmarking",
  },
  {
    number: "09",
    title: "Instant Digital Presence",
    desc: "Launch branded portals, websites, and landing pages in minutes",
  },
  {
    number: "10",
    title: "Enterprise Security",
    desc: "Industry-first end-to-end encryption, 2FA, RBAC, SSO, audit logs",
  },
];

export const propertyTypes = [
  { icon: "Building2", name: "Hotels", desc: "Independent & chains", href: "/solutions/independent-hotels" },
  { icon: "Building", name: "Serviced Apartments", desc: "Short & long stay", href: "/solutions/serviced-apartments" },
  { icon: "LayoutGrid", name: "Hotel Groups", desc: "Multi-property portfolios", href: "/solutions/hotel-groups" },
  { icon: "Network", name: "HMC", desc: "Hospitality Management Companies", href: "/solutions/hmc" },
  { icon: "Link2", name: "Franchise Chains", desc: "Brand standard enforcement", href: "/solutions/franchise" },
];
