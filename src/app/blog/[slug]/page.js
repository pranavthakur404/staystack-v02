import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export async function generateStaticParams() {
  return [
    { slug: "multi-brand-strategy-guide" },
    { slug: "reduce-ota-dependency" },
    { slug: "hotel-tech-stack-audit" },
    { slug: "rms-vs-manual-pricing" },
    { slug: "digital-checkin-guest-experience" },
    { slug: "channel-manager-myths" },
  ];
}

const postMeta = {
  "multi-brand-strategy-guide": {
    title: "What is Multi-Brand Strategy in Hospitality — and Why It Matters",
    description:
      "A deep dive into how running one property under multiple brand identities can unlock new revenue segments without duplicating operations.",
    keywords: ["multi-brand strategy hotel", "hotel brand management", "hospitality revenue strategy", "StayStack multi-brand"],
    category: "Strategy",
    readTime: "5 min read",
    date: "April 2026",
  },
  "reduce-ota-dependency": {
    title: "5 Ways to Reduce OTA Dependency and Grow Direct Bookings",
    description:
      "From building a loyalty program to launching a commission-free booking engine — practical steps for hospitality operators to grow direct revenue.",
    keywords: ["reduce OTA dependency", "hotel direct bookings", "commission-free bookings", "hotel loyalty program", "hotel booking strategy"],
    category: "Revenue",
    readTime: "6 min read",
    date: "April 2026",
  },
  "hotel-tech-stack-audit": {
    title: "Is Your Hotel Tech Stack Costing You More Than It Should?",
    description:
      "A quick audit framework to identify duplicate tools, hidden costs, and integration gaps in your current hospitality technology setup.",
    keywords: ["hotel tech stack audit", "hotel software costs", "hospitality technology review", "hotel PMS comparison"],
    category: "Operations",
    readTime: "7 min read",
    date: "May 2026",
  },
  "rms-vs-manual-pricing": {
    title: "Revenue Management System vs. Manual Pricing: Which Is Right for Your Hotel?",
    description:
      "When is a manual pricing strategy sufficient, and when does an RMS pay for itself? We break down the math for hotel operators.",
    keywords: ["revenue management system", "hotel dynamic pricing", "manual hotel pricing", "RMS vs manual", "hotel pricing strategy"],
    category: "Revenue",
    readTime: "6 min read",
    date: "May 2026",
  },
  "digital-checkin-guest-experience": {
    title: "Digital Check-In: What Guests Actually Want (and What Hotels Get Wrong)",
    description:
      "Research-backed insights on what makes a digital check-in experience feel seamless vs. clinical — and how to build the right flow.",
    keywords: ["digital check-in hotel", "hotel guest experience", "contactless check-in", "hotel self check-in", "WhatsApp hotel check-in"],
    category: "Guest Experience",
    readTime: "5 min read",
    date: "May 2026",
  },
  "channel-manager-myths": {
    title: "6 Common Myths About Hotel Channel Managers — Debunked",
    description:
      "From overbooking fears to rate parity confusion, we address the most common misconceptions hospitality operators have about channel managers.",
    keywords: ["hotel channel manager myths", "OTA channel manager", "hotel overbooking prevention", "rate parity hotel", "channel manager guide"],
    category: "Technology",
    readTime: "6 min read",
    date: "June 2026",
  },
};

const postContent = {
  "multi-brand-strategy-guide": {
    intro:
      "Most hospitality operators think of their property as having one identity — one PMS, one website, one OTA listing. But the most profitable operators in India are increasingly running multiple brand identities on the same physical asset. This is multi-brand strategy, and it changes the economics of a property significantly.",
    sections: [
      {
        heading: "The Core Idea",
        paragraphs: [
          "Multi-brand strategy means operating the same inventory — your rooms, your building — under two or more distinct brand identities, each targeting a different guest segment with different pricing, positioning, and distribution.",
          "The simplest version: a property with 80 rooms creating a \"premium\" brand for leisure travelers at ₹4,500/night and a \"business value\" brand at ₹2,800/night for corporate and OTA travelers. Same rooms, same housekeeping team, same kitchen — but two completely separate revenue levers.",
        ],
      },
      {
        heading: "Who Uses Multi-Brand Strategy",
        paragraphs: [
          "This model is increasingly common across several operator types in India:",
        ],
        list: [
          "Hotel groups with mixed inventory — a 3-star and a 5-star in the same group benefit from separate brand websites, separate OTA positioning, and separate guest profiles rather than sharing one identity that confuses both segments.",
          "Serviced apartment operators — buildings running as short-stay rentals and long-stay corporate apartments do better with separate brands, separate OTA listings, and separate booking engines for each use case.",
          "HMCs managing properties for different owners — white-labeling each managed property under its own brand while keeping one operational backend gives owners the brand control they expect without duplication.",
          "Resorts with experiential tiers — a main resort brand and a budget eco-camp brand, managed from the same system but positioned to completely different guests.",
        ],
      },
      {
        heading: "What You Need to Make It Work",
        paragraphs: [
          "A standard PMS was designed for one property = one brand. Multi-brand requires infrastructure that most single-brand systems don't support:",
        ],
        list: [
          "Separate OTA listings per brand — your premium brand on Booking.com shouldn't share reviews, pricing history, or positioning with the budget brand.",
          "Separate booking engines and websites — guests should land on a brand experience that matches their expectations, not a generic hotel page.",
          "Shared inventory management — two brands cannot sell from separate systems or overbooking becomes inevitable.",
          "Unified reporting — cross-brand revenue, occupancy, and profitability need to be visible in one dashboard, not in separate spreadsheets per brand.",
        ],
      },
      {
        heading: "The Operational Reality",
        paragraphs: [
          "The biggest misconception is that multi-brand means double the work. Done right, it's the opposite: one team, one operations backend, one housekeeping system, but multiple revenue channels, multiple guest segments, and significantly higher ADR flexibility.",
          "Operators who run multi-brand often report better overall occupancy because they can offer different price points without cannibalizing each other — instead of discounting the same product, they're addressing a different buyer at a price that makes sense for that segment.",
        ],
      },
      {
        heading: "Is It Right for Your Property?",
        paragraphs: ["Multi-brand works best when:"],
        list: [
          "Your property has 30+ rooms (more inventory to meaningfully differentiate)",
          "You're losing bookings to OTAs at price points you'd prefer not to promote under your main brand",
          "You serve both leisure and corporate guests but have no way to separate the experience or pricing",
          "You manage multiple properties for different owners and need per-owner brand control",
        ],
        callout:
          "If you're currently offering different rates on different OTAs in an attempt to target different segments — that's multi-brand strategy without the infrastructure. Getting the infrastructure right is what makes it scalable.",
      },
    ],
    cta: { text: "See how StayStack's Multi-Brand Strategy Model works", href: "/platform/multi-brand", label: "Multi-Brand Platform" },
    related: [
      { title: "Solutions for Serviced Apartments", href: "/solutions/serviced-apartments" },
      { title: "Solutions for Hotel Groups", href: "/solutions/hotel-groups" },
      { title: "Solutions for HMCs", href: "/solutions/hmc" },
    ],
  },

  "reduce-ota-dependency": {
    intro:
      "Paying 15–22% commission on every booking adds up fast. A 40-room hotel doing ₹80L a year through OTAs might be paying ₹12–17L in commissions alone — money that could fund a marketing budget, a renovation, or additional staff. Here's how to start shifting that balance.",
    sections: [
      {
        heading: "1. Launch a Commission-Free Booking Engine",
        paragraphs: [
          "The most direct path to better margins is capturing bookings on your own website. A booking engine integrated with your PMS allows guests to book without any OTA commission involved. The best booking engines show real-time availability, support add-ons and upgrades, and have a single-page checkout that competes with OTA user experience.",
          "Key metric to track: your direct booking rate — the percentage of total bookings coming through your own website. Industry leaders in India get 25–35% direct; most independent hotels are below 10%. Closing even half that gap makes a significant margin difference.",
        ],
      },
      {
        heading: "2. Offer a Direct Booking Incentive",
        paragraphs: [
          "Rate parity clauses vary by OTA contract, but you can legally offer non-rate perks for direct bookings: free breakfast, room upgrade, early check-in, late checkout, or loyalty points. Make this incentive prominent on your website's booking flow — something like \"Book direct: includes complimentary breakfast\" converts significantly better than a plain rate comparison.",
        ],
      },
      {
        heading: "3. Build a Loyalty Program — Even a Simple One",
        paragraphs: [
          "Repeat guests book direct at far higher rates than first-time OTA customers — they've already experienced your property and don't need to rely on OTA reviews to make the decision. A loyalty program doesn't need a complex points-and-tiers system to work. Even a simple \"stay twice, receive a complimentary room upgrade\" program builds a habit of booking direct.",
          "Capture guest email and mobile at every touchpoint (check-in, F&B, Wi-Fi login) and build the repeat visit funnel with post-checkout offers and birthday/anniversary communications.",
        ],
      },
      {
        heading: "4. Develop Corporate and Travel Agent Channels",
        paragraphs: [
          "B2B channels — companies booking rooms for traveling employees, travel management companies, travel agents — often book direct or through negotiated rates that exist entirely outside OTAs. If you have a corporate portal that lets companies book at contracted rates with monthly invoicing, you don't need an OTA for that guest segment at all.",
          "Corporate accounts also tend to produce more predictable, lower-churn revenue than leisure OTA bookings. A hotel with 20–30% corporate volume through direct channels has a meaningfully more resilient revenue base.",
        ],
      },
      {
        heading: "5. Use CRM to Convert OTA Guests to Direct Bookers",
        paragraphs: [
          "Every guest who books through an OTA is a potential direct booking customer on their next visit — if you capture their details during the stay. During the stay, collect email, mobile, and stay preferences. Post-checkout, send a \"stay again\" offer with a direct booking perk.",
          "A basic CRM with automated post-stay workflows can turn 10–15% of OTA guests into direct bookers on their next visit. Over time, this compounds: your OTA-acquired guests gradually move into your direct channel, and your acquisition cost per repeat guest drops to near zero.",
        ],
        callout:
          "These five channels compound. A loyalty member converted from an OTA booking refers colleagues and family. Corporate clients who book through your portal often also book leisure stays direct. The longer you work this, the lower your effective OTA commission rate becomes.",
      },
    ],
    cta: { text: "See how StayStack's Booking Engine + CRM works", href: "/platform/booking-engine", label: "Booking Engine" },
    related: [
      { title: "Loyalty, Upselling & Promotions", href: "/platform/loyalty" },
      { title: "Sales, CRM & Marketing", href: "/platform/crm" },
      { title: "Corporate & Agent Portals", href: "/platform/corporate-portals" },
    ],
  },

  "hotel-tech-stack-audit": {
    intro:
      "The average independent hotel in India uses 4–6 software tools. The average hotel group uses 8–12. Almost none of them are fully integrated. Here's a practical framework to audit what you have, calculate what it actually costs, and decide what to do about it.",
    sections: [
      {
        heading: "Step 1 — List Everything You Pay For",
        paragraphs: [
          "Start by making a complete inventory: PMS, channel manager, booking engine, CRM, revenue management tool, housekeeping app, F&B POS, loyalty platform, review manager, email marketing tool, WhatsApp tool, accounting software. Include every monthly and annual fee.",
          "Don't forget tools your team uses for free tiers that actually have usage-based costs — WhatsApp Business API, payment gateway transaction fees, SMS providers.",
        ],
      },
      {
        heading: "Step 2 — Calculate the True Monthly Cost",
        paragraphs: [
          "For each tool: subscription fee + per-transaction fees + integration costs + annual maintenance divided by 12. Then add labor: count the hours your team spends on manual data entry between systems that don't integrate — this is typically 5–15 hours/week across a property team. Multiply by an hourly labor cost.",
          "For a 60-room hotel, this total often lands between ₹40,000–₹85,000/month when fully accounted — significantly higher than the subscription fees alone suggest.",
        ],
      },
      {
        heading: "Step 3 — Identify Overlaps",
        paragraphs: ["Common duplications that most hotel tech audits reveal:"],
        list: [
          "PMS with basic reporting + a separate BI tool (paying twice for analytics)",
          "Channel manager with basic rate management + a separate revenue management tool",
          "CRM with email functionality + a separate email marketing tool",
          "POS with basic inventory tracking + a separate F&B inventory management tool",
        ],
        paragraphs2: [
          "Each overlap is a subscription you're paying for partial utility. Worse, overlapping tools often produce conflicting data — which creates its own cost in confusion and decision quality.",
        ],
      },
      {
        heading: "Step 4 — Identify Critical Gaps",
        paragraphs: [
          "The gaps cost more than the overlaps. Common missing capabilities in hotels that look fully tooled up:",
        ],
        list: [
          "No pre-arrival automated communication — guests arrive with no information sent",
          "No guest profile that persists across visits — every stay starts from scratch",
          "No direct booking engine — all bookings go through OTAs, paying commission every time",
          "No cross-property view for groups managing multiple properties",
          "No automated upselling at any stage of the guest journey",
        ],
      },
      {
        heading: "Red Flags in Your Current Stack",
        paragraphs: [
          "These are signs your technology stack is costing you more than you realize:",
        ],
        list: [
          "Your team manually copies reservation data between systems",
          "Different tools show different availability numbers (a recipe for overbooking)",
          "None of your tools share a single login or unified user management",
          "You've had an overbooking in the last 12 months",
          "Your guest database is split across 3+ systems with no unified profile",
          "Training a new staff member on \"the systems\" takes more than a week",
        ],
        callout:
          "If three or more of these are true, your tech stack is a cost center, not an asset. The fix isn't usually adding another tool — it's consolidating.",
      },
      {
        heading: "What to Do With the Audit Results",
        paragraphs: [
          "Score each tool on two dimensions: (1) how many of your actual workflows depend on it, and (2) how well it integrates with everything else you use. Tools that score low on both are candidates for replacement.",
          "Then compare the total cost of your current stack — subscriptions + labor + integration overhead — against the cost of a unified platform that covers the critical capabilities. The comparison is almost never as close as it looks when you only count software fees.",
        ],
      },
    ],
    cta: { text: "See what StayStack replaces", href: "/platform", label: "Platform Overview" },
    related: [
      { title: "PMS & Front Office", href: "/platform/pms" },
      { title: "Analytics & Business Intelligence", href: "/platform/analytics" },
      { title: "Why StayStack", href: "/why-staystack" },
    ],
  },

  "rms-vs-manual-pricing": {
    intro:
      "Picking rates by gut feel — or by copying competitors — is how most independent hotels in India price today. A revenue management system (RMS) automates this using demand signals, competitor data, and historical booking patterns. Here's when each approach makes sense, and how to calculate the break-even.",
    sections: [
      {
        heading: "What Manual Pricing Actually Looks Like",
        paragraphs: [
          "Most \"manual pricing\" in independent hotels is a combination of: a base rate set when the hotel opened, adjusted seasonally; occasional competitor rate checks on one or two OTAs; gut feel adjustments for known events and holidays; and rate changes that happen once a week or less.",
          "This works reasonably well for simple properties with consistent, predictable demand — a 20-room budget hotel near a railway station with a stable corporate base, for example. If demand is consistent and you have 2–3 room types, manual pricing may be entirely sufficient.",
        ],
      },
      {
        heading: "When Manual Pricing Hits Its Limits",
        paragraphs: ["Manual pricing breaks down when:"],
        list: [
          "You have multiple room types with different demand curves that move independently",
          "Your market has irregular demand events — conferences, festivals, IPL matches, school holidays — that aren't predictable by feel",
          "You're managing multiple properties and can't monitor and adjust rates for all of them simultaneously",
          "Competitors are using dynamic pricing and consistently winning OTA visibility despite having a lower-quality product",
        ],
      },
      {
        heading: "What an RMS Does Differently",
        paragraphs: [
          "A revenue management system monitors demand signals — booking pace, competitor rate changes, search volume trends, event calendars — continuously. It recommends or automatically applies rate adjustments based on projected occupancy for future dates.",
          "More specifically, an RMS shows you where you're losing and gaining share by tracking pick-up patterns: how many rooms sold for each future date compared to historical pace. If you're behind pace on a date that historically sold well, that's an early signal — manual pricing rarely catches these patterns until it's too late to act on them.",
        ],
      },
      {
        heading: "The Math — When Does an RMS Pay For Itself?",
        paragraphs: [
          "Consider a 60-room property with average occupancy of 72% and ADR of ₹3,200:",
        ],
        list: [
          "Monthly rooms revenue: ~₹41.5L",
          "A realistic 4% RevPAR improvement from better rate decisions: ~₹1.7L/month additional revenue",
          "Mid-tier RMS subscription cost in India: ₹15,000–₹35,000/month",
        ],
        paragraphs2: [
          "At a 4% RevPAR lift — which RMS providers cite as a conservative baseline for hotels coming from manual pricing — the system pays for itself and generates net upside. The key variable is how much pricing opportunity you're currently leaving on the table. Manual pricing, by definition, can't measure what it's missing.",
        ],
        callout:
          "The RMS ROI question isn't just about rate optimization. It's about how many hours per week your revenue manager or GM spends on manual rate research — time that could be redirected to upselling, corporate account development, or guest experience.",
      },
      {
        heading: "Which Approach Is Right for Your Hotel?",
        list: [
          "Under 30 rooms with simple, consistent demand → refined manual pricing with a rate intelligence tool (not a full RMS) is likely sufficient",
          "30–80 rooms with seasonal variation or event market → a basic RMS or at minimum automated rate intelligence pays for itself quickly",
          "80+ rooms, hotel groups, or multi-property operators → a full RMS with cross-property reporting is almost certainly generating positive ROI already; the question is which one",
        ],
      },
    ],
    cta: { text: "See how StayStack's Revenue Management module works", href: "/platform/revenue-management", label: "Revenue Management" },
    related: [
      { title: "Channel Manager", href: "/platform/channel-manager" },
      { title: "Analytics & Business Intelligence", href: "/platform/analytics" },
      { title: "5 Ways to Reduce OTA Dependency", href: "/blog/reduce-ota-dependency" },
    ],
  },

  "digital-checkin-guest-experience": {
    intro:
      "Digital check-in promised to eliminate front desk queues and create a smoother arrival experience. Most implementations deliver neither — they just move the friction from the lobby to the guest's phone. Here's what guests actually want, and the mistakes most hotels make when they try to implement it.",
    sections: [
      {
        heading: "What Guests Actually Want",
        paragraphs: ["Research across hotel markets consistently shows the same priorities:"],
        list: [
          "Speed — The primary driver is not having to wait. A digital check-in flow that takes 8 screens and 6 minutes isn't faster than a 3-minute human check-in. Guests will abandon it.",
          "No app download — Guests overwhelmingly reject flows that require installing a new app. WhatsApp or a mobile web link is acceptable; a new app is not.",
          "Clear communication before arrival — Guests want a pre-arrival message that tells them what to expect. A surprise digital check-in flow at the door creates anxiety, not convenience.",
          "A visible human fallback — Knowing a staff member is immediately available if something goes wrong makes digital check-in feel safe. Without it, guests often skip the digital flow to avoid the risk.",
        ],
      },
      {
        heading: "What Hotels Get Wrong",
        paragraphs: [
          "1. Too many steps. Collect only what you need: ID, name confirmation, and payment. Save upgrade offers and preference surveys for a separate, dedicated moment — not inside the check-in flow.",
        ],
        list: [
          "Starting too late — a check-in link sent at 2pm on arrival day is too late for a guest who lands at noon. Send the pre-arrival message 24–36 hours before check-in.",
          "No PMS integration — if digital check-in data doesn't flow automatically into the PMS, staff re-enter it manually. This defeats the entire purpose.",
          "No room-ready notification — guests who complete digital check-in need to be told when the room is actually ready. Without this, they arrive and wait anyway.",
          "Treating it as optional — properties that make digital check-in \"available\" but don't actively prompt guests toward it see 5–10% adoption. Those that send a proactive WhatsApp with a clear call to action see 50–70% adoption.",
        ],
      },
      {
        heading: "The Right Architecture",
        paragraphs: ["A well-designed digital check-in flow has four steps:"],
        list: [
          "Pre-arrival WhatsApp (24–36 hours before): \"Your room at [Hotel Name] is almost ready. Complete your check-in in 2 minutes to skip the queue at arrival.\" Include the link.",
          "Mobile-web check-in (not an app): Name confirmation, ID upload, room preference. Under 3 minutes, works on any smartphone browser.",
          "Room-ready notification via WhatsApp: \"Your room 312 is ready. Show this message at reception to collect your key card.\" Gives the guest something to look forward to.",
          "Optional digital key for properties with smart locks — this adds genuine convenience for tech-comfortable guests.",
        ],
      },
      {
        heading: "The Downstream Benefits",
        paragraphs: [
          "Properties with high digital check-in adoption consistently report measurable operational improvements:",
        ],
        list: [
          "40–60% reduction in front desk wait time during peak arrival windows (3pm–7pm)",
          "Higher upsell conversion rates when upsell offers are presented at the right moment — separate from the check-in flow, not embedded in it",
          "Cleaner guest data capture — every digital check-in produces a verified guest profile with mobile, email, and stay preferences automatically added to the CRM",
        ],
        callout:
          "The properties that do digital check-in well don't think of it as a tech feature — they think of it as a communication design problem. Get the message timing, the link destination, and the room-ready notification right, and the technology handles itself.",
      },
    ],
    cta: { text: "See how StayStack's Guest Experience module handles digital check-in", href: "/platform/guest-experience", label: "Guest Experience" },
    related: [
      { title: "Automation Engine", href: "/platform/automation" },
      { title: "Sales, CRM & Marketing", href: "/platform/crm" },
      { title: "Solutions for Resorts & B&Bs", href: "/solutions/resorts" },
    ],
  },

  "channel-manager-myths": {
    intro:
      "Channel managers are one of the most misunderstood tools in hospitality. Misconceptions about overbooking, complexity, and rate parity keep many independent hotels from adopting one — and paying the cost in manual errors, OTA dependency, and lost hours. Let's address the most persistent myths.",
    sections: [
      {
        heading: "Myth 1: \"Channel managers cause overbooking\"",
        paragraphs: [
          "Reality: Channel managers prevent overbooking. The myth persists because early two-way sync tools sometimes had lag issues in the 2010s. Modern channel managers update availability across all connected OTAs in real-time within seconds of a booking.",
          "A hotel manually managing 5+ OTA extranets — or using one-way push — is dramatically more likely to overbook than one using a properly configured channel manager with two-way sync. Manual management relies on a staff member noticing a booking and updating every other extranet before another booking comes in. That window is where overbooking happens.",
        ],
      },
      {
        heading: "Myth 2: \"Rate parity means I can't compete on direct bookings\"",
        paragraphs: [
          "Reality: Rate parity clauses prevent you from showing a lower public rate on your website than on OTAs — they don't prevent you from offering non-rate perks for direct bookings. You can legally offer free breakfast, a room upgrade, flexible cancellation, early check-in, or loyalty points to direct bookers without violating parity.",
          "Rate parity is about keeping OTAs honest to each other. It doesn't prevent you from having a meaningful direct booking advantage — it just requires that advantage to be value-based rather than rate-based.",
        ],
      },
      {
        heading: "Myth 3: \"Setting it up is too complex\"",
        paragraphs: [
          "Setup for a modern channel manager takes 1–2 days for a simple property and 3–5 days for one with multiple room types and rate plans. Most providers include an onboarding specialist who handles OTA connections and initial configuration.",
          "The initial effort pays back in the first month of not manually updating rates across 5+ OTA extranets — a task that typically consumes 8–15 hours per week for a medium-sized hotel.",
        ],
      },
      {
        heading: "Myth 4: \"Only large hotels need a channel manager\"",
        paragraphs: [
          "Reality: Small hotels — 15 to 40 rooms — often benefit more than large ones because they have less staff bandwidth for manual OTA management. If you're listed on three or more OTAs, you need a channel manager.",
          "The break-even math is straightforward: if a channel manager subscription costs ₹8,000/month and saves 10 hours of manual OTA management per week, it's paid for with 2.5 hours of saved time at typical staff costs. The remaining 7.5 hours saved per week can be redirected to direct booking development and guest experience.",
        ],
      },
      {
        heading: "Myth 5: \"Using a channel manager makes me more dependent on OTAs\"",
        paragraphs: [
          "Reality: A channel manager makes you a better OTA distributor — but it also makes running a direct booking channel viable. With OTA availability managed automatically, you have bandwidth to invest in your booking engine, loyalty program, and corporate account development.",
          "The hotels most dependent on OTAs are often those without channel managers — because manual OTA management consumes all available bandwidth, leaving nothing for direct channel building.",
        ],
      },
      {
        heading: "Myth 6: \"Listing on more OTAs will hurt my direct bookings\"",
        paragraphs: [
          "Research consistently shows the opposite — a \"billboard effect\" where OTA visibility drives brand awareness that results in direct bookings on repeat stays. Guests often discover a property on an OTA and book direct for their next visit because they've now experienced the product.",
          "Being visible on more OTAs expands your total addressable audience. The goal isn't to minimize OTA presence — it's to capture repeat guests into your direct channel so the lifetime value of an OTA-acquired guest increases well beyond the first commission-paying booking.",
        ],
        callout:
          "Channel managers aren't a source of complexity — they're the solution to the complexity of manually managing multi-OTA distribution. The hotels that avoid them typically spend 8–15 hours a week on manual tasks that a channel manager handles automatically.",
      },
    ],
    cta: { text: "See how StayStack's Channel Manager works", href: "/platform/channel-manager", label: "Channel Manager" },
    related: [
      { title: "5 Ways to Reduce OTA Dependency", href: "/blog/reduce-ota-dependency" },
      { title: "Revenue Management", href: "/platform/revenue-management" },
      { title: "Booking Engine", href: "/platform/booking-engine" },
    ],
  },
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const meta = postMeta[slug];
  if (!meta) {
    return {
      title: "Blog Post",
      description: "Insights and guides from the StayStack team.",
      alternates: { canonical: `/blog/${slug}` },
    };
  }
  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: `${meta.title} | StayStack Blog`,
      description: meta.description,
      url: `https://staystack.in/blog/${slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

function ArticleSection({ section }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-display text-[22px] font-semibold text-text leading-snug">
        {section.heading}
      </h2>
      {section.paragraphs?.map((p, i) => (
        <p key={i} className="text-text-2 text-[15px] leading-relaxed">{p}</p>
      ))}
      {section.list && (
        <ul className="flex flex-col gap-2 pl-1">
          {section.list.map((item, i) => (
            <li key={i} className="flex gap-3 text-text-2 text-[15px] leading-relaxed">
              <span className="text-blue-400 mt-1 shrink-0">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {section.paragraphs2?.map((p, i) => (
        <p key={i} className="text-text-2 text-[15px] leading-relaxed">{p}</p>
      ))}
      {section.callout && (
        <blockquote className="border-l-2 border-blue-500/40 pl-4 py-1 my-2">
          <p className="text-text-3 text-[14px] leading-relaxed italic">{section.callout}</p>
        </blockquote>
      )}
    </div>
  );
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const meta = postMeta[slug];
  const content = postContent[slug];

  if (!meta || !content) {
    return (
      <section className="py-16 md:py-24">
        <Container size="sm">
          <nav className="flex items-center gap-1.5 text-xs text-text-4 mb-8">
            <Link href="/blog" className="hover:text-text transition-colors">Blog</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-text-3 capitalize">{slug?.replace(/-/g, " ")}</span>
          </nav>
          <div className="flex flex-col gap-6">
            <Badge variant="blue" size="sm">Coming Soon</Badge>
            <h1 className="font-display text-display-sm font-semibold text-text leading-tight capitalize">
              {slug?.replace(/-/g, " ")}
            </h1>
            <p className="text-text-3 text-[15px] leading-relaxed">
              This article is being finalized. Explore StayStack&apos;s full platform or book a demo to speak with our team.
            </p>
            <div className="flex gap-3 pt-4">
              <Button variant="primary" href="/contact">Book a Demo</Button>
              <Button variant="ghost" href="/blog">Back to Blog</Button>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24">
      <Container size="sm">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-text-4 mb-10">
          <Link href="/blog" className="hover:text-text transition-colors">Blog</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-text-3">{meta.category}</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col gap-5 mb-12 pb-10 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <Badge variant="blue" size="sm">{meta.category}</Badge>
            <span className="text-text-4 text-xs">{meta.readTime}</span>
            <span className="text-text-4 text-xs">·</span>
            <span className="text-text-4 text-xs">{meta.date}</span>
          </div>
          <h1 className="font-display text-display-sm font-semibold text-text leading-tight">
            {meta.title}
          </h1>
          <p className="text-text-3 text-[16px] leading-relaxed">{content.intro}</p>
          <p className="text-text-4 text-sm">By the StayStack Team</p>
        </div>

        {/* Article body */}
        <div className="flex flex-col gap-10 mb-16">
          {content.sections.map((section, i) => (
            <ArticleSection key={i} section={section} />
          ))}
        </div>

        {/* CTA box */}
        <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-8 flex flex-col gap-4 mb-16">
          <p className="text-text-3 text-sm uppercase tracking-widest font-medium">Next Step</p>
          <p className="text-text font-semibold text-[17px]">{content.cta.text}</p>
          <div className="flex gap-3">
            <Button variant="primary" href={content.cta.href}>{content.cta.label}</Button>
            <Button variant="ghost" href="/contact">Book a Demo</Button>
          </div>
        </div>

        {/* Related links */}
        {content.related && (
          <div className="flex flex-col gap-4">
            <p className="text-text-4 text-sm uppercase tracking-widest font-medium">Related</p>
            <div className="flex flex-col gap-2">
              {content.related.map((link, i) => (
                <Link
                  key={i}
                  href={link.href}
                  className="flex items-center gap-2 text-text-3 text-[14px] hover:text-text transition-colors group"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-blue-400 group-hover:translate-x-0.5 transition-transform" />
                  {link.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
