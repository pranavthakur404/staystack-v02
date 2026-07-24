import {
  FeatureHero, ProblemSolution, FeatureGroups, FullChecklist,
  RelatedFeatures, FeatureCTA,
  OutcomeMetrics, FeatureTestimonial,
} from "@/components/sections/FeaturePageLayout";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";
import { Mail, Key, Bell, Receipt, MessageSquare, Check } from "lucide-react";
import FAQAccordion from "@/components/sections/FAQAccordion";

export const metadata = {
  title: "Guest Experience",
  description:
    "Digitized hotel guest experience — WhatsApp check-in, digital room keys, in-stay service requests, automated post-stay review collection, and personalized communication.",
  keywords: [
    "hotel guest experience software",
    "hotel WhatsApp check-in",
    "hotel digital check-in",
    "hotel contactless experience",
    "hotel guest communication software",
    "hotel guest portal India",
    "hotel review management software",
    "hotel self check-in software",
  ],
  alternates: { canonical: "/platform/guest-experience" },
  openGraph: {
    title: "Guest Experience | StayStack",
    description:
      "Digitized hotel guest experience — WhatsApp check-in, digital room keys, in-stay service requests, and automated post-stay review collection.",
    url: "https://staystack.in/platform/guest-experience",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guest Experience | StayStack",
    description:
      "WhatsApp check-in, digital room keys, in-stay service requests, and automated post-stay review collection.",
  },
};

const STAGE_ICONS = { Mail, Key, Bell, Receipt, MessageSquare };

const journey = [
  { stage: "Pre-Arrival", icon: "Mail", items: ["Automated booking confirmation (WhatsApp + Email + SMS)", "Pre-arrival information packet", "Digital pre-registration (ID, preferences)", "Upsell offers (room upgrade, early check-in, add-ons)", "Payment link for outstanding balance"] },
  { stage: "Arrival", icon: "Key", items: ["Digital check-in (mobile or kiosk)", "ID upload & eSignature", "Room readiness notification", "Digital key issuance (roadmap)", "Welcome message via WhatsApp"] },
  { stage: "In-Stay", icon: "Bell", items: ["In-stay service requests (ticketed, SLA-tracked)", "Housekeeping schedule preference", "Room service & F&B ordering (QR menu)", "WhatsApp concierge (automated + manual)", "Cross-sell: spa, dining, experiences"] },
  { stage: "Checkout", icon: "Receipt", items: ["Smart checkout (automated invoice, digital folio)", "Express checkout (WhatsApp-initiated)", "Post-stay feedback form", "Review solicitation (Google/TripAdvisor)", "Loyalty points posting"] },
  { stage: "Post-Stay", icon: "MessageSquare", items: ["Thank you message & loyalty update", "Personalised re-engagement offer", "Birthday/anniversary triggers", "Newsletter segments"] },
];

const featureGroups = [
  { icon: "MessageSquare", visual: "whatsapp", title: "WhatsApp Automation", desc: "Communicate with guests on the channel they prefer.", features: ["Booking confirmations", "Pre-arrival instructions & payment links", "Upsell offers at right moments", "Service request updates", "Post-stay review requests"] },
  { icon: "Award", visual: "loyalty-card", title: "Loyalty Program", desc: "Turn one-time guests into repeat customers.", features: ["Points earn per ₹ spent", "Tier levels (Bronze, Silver, Gold, Platinum)", "Member-only rates in booking engine", "Experiential rewards (upgrades, F&B credits, late checkout)", "Points redemption portal"] },
  { icon: "TrendingUp", visual: "upsell-offers", title: "Upselling Engine", desc: "More revenue from every booking.", features: ["Pre-arrival upgrade offers", "At-booking add-ons (breakfast, parking, transfers)", "In-stay cross-sell via WhatsApp / guest portal", "Revenue impact analytics"] },
  { icon: "Star", visual: "review-feed", title: "Review Management", desc: "Build your online reputation systematically.", features: ["Collect reviews across Google, TripAdvisor, OTA platforms", "Sentiment analysis dashboard", "Respond to reviews from one interface", "AI-drafted review responses (roadmap)"] },
];

const checklist = [
  "Automated booking confirmation (WhatsApp + Email)",
  "Pre-arrival information packet",
  "Digital pre-registration (ID, preferences)",
  "Pre-arrival upsell offers",
  "Payment link for outstanding balance",
  "Digital check-in (mobile)",
  "ID upload & eSignature",
  "Room readiness notification",
  "Welcome WhatsApp message",
  "In-stay service requests (SLA-tracked)",
  "QR menu & F&B ordering",
  "WhatsApp concierge",
  "In-stay cross-sell",
  "Smart checkout (auto invoice)",
  "Express checkout via WhatsApp",
  "Post-stay feedback form",
  "Google / TripAdvisor review request",
  "Loyalty points posting",
  "Re-engagement campaigns",
  "Birthday/anniversary triggers",
  "Loyalty tier management",
  "Member-only booking rates",
  "Points redemption portal",
];

const related = [
  { icon: "Award", name: "Loyalty & Upselling", desc: "Full loyalty and promotions engine.", href: "/platform/loyalty" },
  { icon: "Target", name: "CRM & Marketing", desc: "Campaigns and guest re-engagement.", href: "/platform/crm" },
  { icon: "Zap", name: "Automation Engine", desc: "Trigger communications automatically.", href: "/platform/automation" },
];

const outcomes = [
  { metric: "22%",   label: "Increase in guest satisfaction scores", attribution: "City hotel, 60 rooms" },
  { metric: "Zero",  label: "Missed service requests",               attribution: "Full-service hotel, Bangalore" },
  { metric: "Auto",  label: "Review requests sent post-checkout",    attribution: "Boutique hotel, Rishikesh" },
  { metric: "Higher",label: "RevPAR from pre-arrival upsells",       attribution: "Beach resort, Goa" },
];

const testimonial = {
  quote: "Guest satisfaction scores went up 22% after we automated the pre-arrival sequence. Guests arrive knowing everything — no calls, no confusion.",
  name: "Arun Krishnan",
  role: "Hotel Director",
  company: "Serene Residencies, Bangalore",
};

const faqItems = [
  {
    question: "Does WhatsApp messaging require guests to download anything?",
    answer:
      "No. WhatsApp is already installed on most guests' phones. Communication happens directly in the WhatsApp app they already use — no new app download, no account creation. The guest receives a message and responds naturally.",
  },
  {
    question: "How does the digital check-in process work?",
    answer:
      "StayStack sends the guest a WhatsApp message 24–36 hours before arrival with a check-in link. The guest clicks the link (mobile web, no app required), confirms their details, and uploads their ID. At arrival, the front desk receives a pre-checked-in guest with ID already captured — front desk time drops to under 2 minutes.",
  },
  {
    question: "Can I customize what gets sent at each stage of the guest journey?",
    answer:
      "Yes. Every automated message — booking confirmation, pre-arrival check-in link, room-ready notification, in-stay service follow-ups, post-checkout review request — is fully customizable in content, timing, and trigger conditions. Different sequences can apply to different guest segments.",
  },
  {
    question: "How are in-stay service requests tracked?",
    answer:
      "Guests send service requests via WhatsApp (\"extra pillows\" or \"maintenance in room 302\"). Requests appear in the operations dashboard with SLA timers. Staff mark them complete; the guest receives a confirmation. All requests are logged with response times for performance review.",
  },
  {
    question: "What happens with review requests after checkout?",
    answer:
      "A post-checkout WhatsApp message goes out at a configurable time after checkout (typically 2–6 hours). It includes a direct link to Google Reviews or your preferred review platform. Average review collection rates with automated WhatsApp prompts are 3–5x higher than email-based collection.",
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

export default function GuestExperiencePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FeatureHero
        label="Guest Experience"
        breadcrumb="Guest Experience"
        title="Every touchpoint, digitized and personalized."
        subtitle="From the moment they book to long after they check out — StayStack automates and personalizes the entire guest journey."
        screenshotType="guest"
        variant="pink"
      />
      <ProblemSolution
        sectionLabel="The Guest Journey Shift"
        heading={<>Why hotels <GradientText variant="gold">stop leaving guests guessing.</GradientText></>}
        oldHeading="Manual touchpoints"
        oldSub="inconsistent, easy to miss"
        newHeading="Automated journey"
        newSub="every stage, on time"
        oldWay={["Manual confirmation emails. Guests call to ask about check-in. No upsell system.", "Reviews collected randomly. No loyalty program. WhatsApp groups for guest requests.", "Post-stay is dead — no follow-up, no re-engagement, no way to build repeat business."]}
        newWay={["Every guest communication is automated, personalized, and timed perfectly via WhatsApp and email.", "Digital check-in, QR menus, and SLA-tracked service requests replace every manual touchpoint.", "Loyalty programs, review requests, and re-engagement campaigns run on autopilot after checkout."]}
      />

      {/* Journey Timeline */}
      <section className="py-16 md:py-24 bg-bg-2 border-y border-border">
        <Container size="lg">
          <SectionLabel className="mb-8 text-center">Guest Journey</SectionLabel>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {journey.map((j) => {
              const StageIcon = STAGE_ICONS[j.icon];
              return (
                <div key={j.stage} className="flex flex-col gap-3 p-4 rounded-2xl bg-card border border-border">
                  <div className="flex items-center gap-2">
                    {StageIcon && <StageIcon className="w-4 h-4 text-blue shrink-0" />}
                    <p className="font-semibold text-text text-sm">{j.stage}</p>
                  </div>
                  <ul className="flex flex-col gap-1.5">
                    {j.items.map((item) => (
                      <li key={item} className="text-[11px] text-text-3 leading-snug flex items-start gap-1.5">
                        <Check className="w-3 h-3 text-mint-accent mt-0.5 shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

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
                Common questions about Guest Experience
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA title="Delight every guest. Automatically." subtitle="Book a demo and see the full 5-stage guest journey — from booking confirmation to post-stay re-engagement." />
    </>
  );
}
