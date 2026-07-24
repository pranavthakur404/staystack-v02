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
  title: "Sales, CRM & Marketing",
  description:
    "Hotel CRM with lead pipeline, email campaigns, WhatsApp marketing, and affiliate management — fill rooms directly without OTA commissions.",
  keywords: [
    "hotel CRM software India",
    "hotel sales management",
    "hotel email marketing",
    "hotel WhatsApp marketing",
    "hotel lead management software",
    "hotel direct booking CRM",
    "hotel marketing automation",
    "hotel affiliate management",
  ],
  alternates: { canonical: "/platform/crm" },
  openGraph: {
    title: "Sales, CRM & Marketing | StayStack",
    description:
      "Hotel CRM with lead pipeline, email campaigns, WhatsApp marketing, and affiliate management — fill rooms directly without OTA commissions.",
    url: "https://staystack.in/platform/crm",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sales, CRM & Marketing | StayStack",
    description:
      "Hotel CRM — lead pipeline, email campaigns, WhatsApp marketing, and affiliates to fill rooms without OTA commissions.",
  },
};

const featureGroups = [
  { icon: "Target", visual: "lead-pipeline", title: "Lead & CRM", desc: "Manage your entire sales pipeline in one view.", features: ["Multi-source lead capture (web form, WhatsApp, email, walk-in)", "Lead pipeline with stage tracking", "Assignment & follow-up reminders", "Quotation builder (send via PDF/Email/WhatsApp)", "Convert quotation → confirmed booking", "AI-based lead scoring (roadmap)"] },
  { icon: "Mail", visual: "email-campaign", title: "Email Marketing", desc: "Campaigns that drive direct bookings.", features: ["Campaign builder (drag-and-drop templates)", "Pre-arrival campaigns", "Post-stay thank-you + review request", "Seasonal & promotional campaigns", "Birthday / anniversary automation", "Open rate, click-through, revenue-attributed tracking"] },
  { icon: "MessageSquare", visual: "whatsapp-broadcast", title: "WhatsApp Marketing", desc: "Reach guests where they actually respond.", features: ["WhatsApp broadcast campaigns (promotional)", "Segmented messaging (loyalty tier, booking source, nationality)", "Template-based automation", "Two-way conversation inbox"] },
  { icon: "Link2", visual: "affiliate", title: "Affiliate Program", desc: "Build a partner-driven direct booking network.", features: ["Generate unique affiliate links & coupon codes", "Performance tracking per affiliate", "Automated payout tracking", "Influencer, partner, or B2B referral programs"] },
];

const checklist = [
  "Multi-source lead capture",
  "Lead pipeline with stage tracking",
  "Assignment & follow-up reminders",
  "Quotation builder (PDF/Email/WhatsApp)",
  "Convert quotation → booking",
  "Complete guest profiles & stay history",
  "Guest segmentation",
  "Preference notes & repeat stay insights",
  "Email campaign builder",
  "WhatsApp broadcast campaigns",
  "Segmented messaging",
  "Birthday/anniversary triggers",
  "Open rate & revenue-attributed tracking",
  "Two-way WhatsApp conversation inbox",
  "Affiliate link & coupon generation",
  "Affiliate performance tracking",
  "Campaign landing pages",
  "Conversion tracking & ROI dashboard",
  "Reputation management (Google, TripAdvisor)",
  "Unified review inbox",
  "Sentiment analysis",
  "Corporate rate agreements",
  "B2B pipeline tracking",
];

const related = [
  { icon: "Bell", name: "Guest Experience", desc: "WhatsApp automation for every guest touchpoint.", href: "/platform/guest-experience" },
  { icon: "Award", name: "Loyalty & Upselling", desc: "Loyalty tiers and member-only rates.", href: "/platform/loyalty" },
  { icon: "Globe", name: "CMS & Digital Presence", desc: "Campaign landing pages and affiliate links.", href: "/platform/cms" },
];

const outcomes = [
  { metric: "27%",     label: "Increase in direct booking share",    attribution: "Serviced apartments, one season" },
  { metric: "0%",      label: "OTA commission on campaign bookings", attribution: "WhatsApp campaign to past guests" },
  { metric: "Revenue", label: "Attributed tracking per campaign",    attribution: "All email & WhatsApp sends" },
  { metric: "Auto",    label: "Follow-up on every lead",             attribution: "Sales team, 3 properties" },
];

const testimonial = {
  quote: "Our direct booking share grew by 27 percentage points in one season. The WhatsApp campaign tool is incredibly effective when tied to real booking data.",
  name: "Anita Gupta",
  role: "Sales & Marketing Head",
  company: "Metro Serviced Apartments, Delhi",
};

const faqItems = [
  {
    question: "How does the CRM build guest profiles?",
    answer:
      "Guest profiles are created automatically on booking and enriched at every touchpoint — check-in, F&B purchase, service request, review. Profiles include stay history, preferences, communication history, spend per visit, and loyalty points. When the same guest books again through any channel, their existing profile updates automatically.",
  },
  {
    question: "Can I segment guests for targeted marketing campaigns?",
    answer:
      "Yes. Guests can be segmented by stay frequency, total spend, room type preference, booking source, location, or any combination. Segments are used to send targeted WhatsApp or email campaigns with relevant offers — return stay discounts, seasonal packages, or exclusive member rates.",
  },
  {
    question: "Does it support travel agent and affiliate commission management?",
    answer:
      "Yes. The CRM includes agent and affiliate management — each agent gets a unique tracking link or commission code. Commission is calculated automatically per booking based on the agent's configured rate. Agents can log into a partner portal to view their booking pipeline and commission summary.",
  },
  {
    question: "Can I track leads and pre-booking inquiries?",
    answer:
      "Yes. The lead pipeline captures inquiry calls, website form submissions, and group inquiries before they convert to a booking. Each lead is assigned to a sales team member, followed up with a quote, and tracked through to conversion with pipeline visibility.",
  },
  {
    question: "What is the difference between the CRM and the loyalty module?",
    answer:
      "The CRM handles the sales and marketing side — lead tracking, campaigns, agent management, and guest communication workflows. The loyalty module handles the guest-facing rewards side — points accumulation, tier management, redemptions, and personalized offers. Both modules share the same guest profile database.",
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

export default function CRMPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FeatureHero
        label="Sales & Marketing"
        breadcrumb="CRM & Marketing"
        title="Fill your rooms. Without OTAs."
        subtitle="An integrated CRM, campaign platform, and affiliate engine that drives direct bookings and builds guest relationships."
        screenshotType="guest"
        variant="pink"
      />
      <ProblemSolution
        sectionLabel="The Sales Shift"
        heading={<>Why sales teams <GradientText variant="gold">ditch the spreadsheets.</GradientText></>}
        oldHeading="Spreadsheets & Mailchimp"
        oldSub="disconnected, unattributed"
        newHeading="Built-in CRM"
        newSub="connected, revenue-tracked"
        oldWay={["Leads managed in spreadsheets. No pipeline tracking, no follow-up reminders.", "Email campaigns sent from Mailchimp with no connection to booking data. No revenue attribution.", "No affiliate program. No WhatsApp marketing. Reputation management is completely manual."]}
        newWay={["Every lead is captured, assigned, and tracked in a pipeline — with follow-up reminders so nothing falls through.", "Email and WhatsApp campaigns are segmented by guest behavior and tracked to actual revenue generated.", "Built-in affiliate program, WhatsApp broadcasts, and review management — all from one dashboard."]}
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
                Common questions about Sales, CRM & Marketing
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA
        title="Drive direct bookings at zero commission."
        subtitle="See how StayStack's CRM, WhatsApp marketing, and affiliate engine work together to reduce OTA dependency."
      />
    </>
  );
}
