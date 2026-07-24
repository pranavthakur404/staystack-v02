import {
  FeatureHero, ProblemSolution, FeatureGroups, FullChecklist,
  RelatedFeatures, FeatureCTA,
  OutcomeMetrics, FeatureTestimonial,
} from "@/components/sections/FeaturePageLayout";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";
import FAQAccordion from "@/components/sections/FAQAccordion";

export const metadata = {
  title: "CMS & Digital Presence",
  description:
    "Launch hotel websites, booking portals, and landing pages without code or agencies. SEO-optimized, mobile-first, and white-labeled — live in minutes.",
  keywords: [
    "hotel website builder India",
    "hotel CMS software",
    "hotel website without agency",
    "white-label hotel website",
    "hotel landing page builder",
    "hotel digital presence software",
    "hotel website SEO",
  ],
  alternates: { canonical: "/platform/cms" },
  openGraph: {
    title: "CMS & Digital Presence | StayStack",
    description:
      "Launch hotel websites, booking portals, and landing pages without code or agencies. SEO-optimized, mobile-first, and white-labeled — live in minutes.",
    url: "https://staystack.in/platform/cms",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CMS & Digital Presence | StayStack",
    description:
      "Launch hotel websites, booking portals, and landing pages without code or agencies. SEO-optimized and mobile-first.",
  },
};

const featureGroups = [
  {
    icon: "Globe",
    visual: "website-builder",
    title: "Hotel Website Builder",
    desc: "A full hotel website, live in minutes.",
    features: [
      "Drag-and-drop editor",
      "SEO-ready templates",
      "Real-time sync with PMS (live availability + rates)",
      "Custom domain support (yourbrand.com)",
      "Mobile-responsive out of the box",
      "Blog and content publishing",
      "Multi-language support",
      "Property image galleries",
    ],
  },
  {
    icon: "Target",
    visual: "booking-portal",
    title: "Booking Portal",
    desc: "White-labeled, on your domain. No StayStack branding.",
    features: [
      "booking.yourbrand.com or yourbrand.com/book",
      "Full branding (logo, colors, fonts)",
      "Zero StayStack branding visible",
      "Integrated with booking engine",
    ],
  },
  {
    icon: "Megaphone",
    visual: "landing-page",
    title: "Landing Pages",
    desc: "Campaign-specific microsites that convert.",
    features: [
      "Campaign-specific microsites",
      "Lead capture forms (auto-sent to CRM)",
      "Seasonal offers, events, packages",
      "Conversion tracking & ROI dashboard",
      "Affiliate landing pages",
    ],
  },
  {
    icon: "Link2",
    visual: "multi-brand-sites",
    title: "Multi-Brand Hosting",
    desc: "One backend, many brand websites.",
    features: [
      "Separate website per brand",
      "All managed from one backend",
      "Independent SEO per brand",
      "Different visual identity per brand",
    ],
  },
];

const checklist = [
  "Drag-and-drop website builder",
  "SEO-ready templates",
  "Live availability & rates from PMS",
  "Custom domain (yourbrand.com)",
  "Mobile-responsive design",
  "Blog & content publishing",
  "Multi-language support",
  "Image galleries & media library",
  "White-labeled booking portal",
  "Zero StayStack branding visible",
  "Campaign landing pages",
  "Lead capture forms → CRM",
  "Conversion tracking & ROI dashboard",
  "Affiliate landing pages",
  "Multi-brand website hosting",
  "Independent SEO per brand",
  "Guest portal (bookings, invoices, loyalty)",
  "Corporate portal (contracted rates, billing)",
  "Agent portal (commission rates, inventory)",
  "Owner portal (revenue, occupancy dashboards)",
];

const related = [
  { icon: "Globe", name: "Booking Engine", desc: "The engine that powers your direct bookings.", href: "/platform/booking-engine" },
  { icon: "Layers", name: "Multi-Brand Strategy", desc: "A separate website per brand, one backend.", href: "/platform/multi-brand" },
  { icon: "Target", name: "CRM & Marketing", desc: "Drive traffic to your website with campaigns.", href: "/platform/crm" },
];

const outcomes = [
  { metric: "3",     label: "Brand websites launched in one afternoon", attribution: "Multi-property group, Goa" },
  { metric: "Day 1", label: "Full digital presence live",              attribution: "Franchise chain rollout" },
  { metric: "Zero",  label: "Agency or developer needed",              attribution: "Independent hotel operators" },
  { metric: "100%",  label: "White-labeled — your brand everywhere",   attribution: "All StayStack properties" },
];

const testimonial = {
  quote: "We launched 3 brand websites in one afternoon. No agencies, no developers, no waiting. Our GM couldn't believe it.",
  name: "Sanaya Irani",
  role: "Marketing Director",
  company: "Ocean Pearl Resorts, Goa",
};

const faqItems = [
  {
    question: "Do I need technical knowledge to build and manage the hotel website?",
    answer:
      "No. The CMS uses a visual editor with pre-built hospitality-specific sections — hero, rooms gallery, amenities, reviews, location map, and booking call-to-action. You drag, drop, and edit text with no code or agency required.",
  },
  {
    question: "Can I have separate websites for different brands of the same property?",
    answer:
      "Yes. Multi-brand properties get one fully independent website per brand, each with its own domain, design theme, and booking engine. All websites are managed from one CMS backend — you're not maintaining separate systems or separate logins.",
  },
  {
    question: "Are StayStack websites SEO-optimized?",
    answer:
      "Yes. Websites built on StayStack are server-side rendered with meta tags, structured data, sitemap generation, canonical URLs, and clean URL structures built in. Each room type and package page has its own SEO-optimized URL for search engine visibility.",
  },
  {
    question: "Can I connect my own domain?",
    answer:
      "Yes. You can connect any domain you own. StayStack handles SSL certificate provisioning automatically. If you don't have a domain yet, we'll guide you through choosing and connecting one during onboarding.",
  },
  {
    question: "How does the website connect with the booking engine and OTA listings?",
    answer:
      "The booking engine is embedded directly on your website — guests never leave your site to complete a booking. Availability displayed on the website comes from the same live inventory pool used by all your OTA channels, so there's no risk of overbooking through the direct channel.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function CMSPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FeatureHero
        label="Digital Presence"
        breadcrumb="CMS & Digital Presence"
        title="Your digital presence, live in minutes."
        subtitle="A built-in CMS that lets you launch hotel websites, booking portals, campaign landing pages, and brand microsites — without code, without agencies, without delay."
        screenshotType="content"
      />
      <ProblemSolution
        sectionLabel="The Website Shift"
        heading={<>Why hotels <GradientText variant="gold">stop waiting on agencies.</GradientText></>}
        oldHeading="Agency tickets"
        oldSub="slow, expensive"
        newHeading="Self-serve CMS"
        newSub="live in minutes"
        oldWay={[
          "Getting a hotel website live takes weeks of back-and-forth with a web agency. Every update requires a ticket.",
          "Booking portals are third-party links that redirect guests away from your brand.",
          "Multi-brand properties need separate agencies managing separate websites. Costs multiply, quality suffers.",
        ]}
        newWay={[
          "Drag-and-drop your hotel website live in minutes. Update content yourself, anytime, no developer needed.",
          "Your booking portal lives on your domain (yourbrand.com/book) — no redirects, no third-party branding.",
          "Manage unlimited brand websites from one backend. Each with its own domain, SEO, and visual identity.",
        ]}
      />
      <FeatureGroups groups={featureGroups} />
      <FullChecklist items={checklist} />
      <OutcomeMetrics metrics={outcomes} />
      <FeatureTestimonial {...testimonial} />
      <RelatedFeatures features={related} />

      <section className="py-16 md:py-24 border-t border-border">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col gap-3 mb-10">
              <SectionLabel>Frequently Asked Questions</SectionLabel>
              <h2 className="font-display font-bold text-display-md text-text tracking-tight">
                Common questions about CMS & Digital Presence
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA
        title="Go live today."
        subtitle="No more waiting weeks for your agency to update your website. StayStack puts your digital presence in your hands."
      />
    </>
  );
}
