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
  title: "Loyalty, Upselling & Promotions",
  description:
    "Hotel loyalty program with points, tiers, and rewards — plus pre-arrival upselling, upgrade offers, and coupon engine to turn every stay into more revenue.",
  keywords: [
    "hotel loyalty program software",
    "hotel guest retention software",
    "hotel upselling software",
    "hotel points program",
    "hotel rewards program India",
    "hotel upgrade offers software",
    "hotel repeat guest software",
  ],
  alternates: { canonical: "/platform/loyalty" },
  openGraph: {
    title: "Loyalty, Upselling & Promotions | StayStack",
    description:
      "Hotel loyalty program with points, tiers, and rewards — plus pre-arrival upselling and upgrade offers to turn every stay into more revenue.",
    url: "https://staystack.in/platform/loyalty",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Loyalty, Upselling & Promotions | StayStack",
    description:
      "Hotel loyalty program with points, tiers, and rewards — plus upselling and upgrade offers.",
  },
};

const featureGroups = [
  { icon: "Award", visual: "loyalty-card", title: "Loyalty Program", desc: "A fully configurable points and tiers engine.", features: ["Points earn per ₹ spent (configurable)", "Tier levels with custom names", "Member-only rates in booking engine", "Auto-tier upgrades on threshold", "Points redemption (nights, F&B, services)", "Experiential rewards (room upgrade token, late checkout pass, F&B credit)", "Birthday/anniversary bonus points"] },
  { icon: "TrendingUp", visual: "upsell-offers", title: "Upselling Engine", desc: "More revenue from every booking, automatically.", features: ["Pre-arrival upgrade offers (with availability check)", "At-booking upsell (breakfast, parking, airport transfer)", "In-stay cross-sell via WhatsApp & guest portal", "Post-checkout upsell for return stays", "Revenue impact dashboard (additional revenue per booking)"] },
  { icon: "Gift", visual: "promotions", title: "Offers & Promotions", desc: "Dynamic promotions that fill rooms and drive revenue.", features: ["Seasonal offers (published to booking engine automatically)", "Event-based pricing rules", "Early bird & last-minute discounts", "Long-stay discounts", "Occupancy-based flash sales", "Room-type or brand-specific offers"] },
  { icon: "Ticket", visual: "coupons", title: "Coupon Engine", desc: "Public and private coupons with full tracking.", features: ["Public, private, corporate-specific coupons", "Usage limits, expiry dates, minimum stay conditions", "One-time use vs. multi-use codes", "Affiliate-linked coupons", "Conversion & revenue impact tracking"] },
];

const checklist = [
  "Configurable points earn rate",
  "Custom tier levels and names",
  "Auto tier upgrades",
  "Member-only booking rates",
  "Points redemption portal",
  "Room upgrade tokens",
  "Late checkout passes",
  "F&B credit rewards",
  "Birthday/anniversary bonus points",
  "Pre-arrival upgrade offers",
  "At-booking add-on upsell",
  "In-stay cross-sell via WhatsApp",
  "Post-checkout return stay offers",
  "Revenue impact tracking",
  "Seasonal offer publishing",
  "Early bird discounts",
  "Last-minute flash sales",
  "Long-stay discounts",
  "Occupancy-based dynamic offers",
  "Public & private coupons",
  "Affiliate-linked coupons",
  "Usage limits & expiry controls",
];

const related = [
  { icon: "Bell", name: "Guest Experience", desc: "Full guest journey with WhatsApp automation.", href: "/platform/guest-experience" },
  { icon: "Globe", name: "Booking Engine", desc: "Member-only rates in the direct booking flow.", href: "/platform/booking-engine" },
  { icon: "Target", name: "CRM & Marketing", desc: "Loyalty segments for targeted campaigns.", href: "/platform/crm" },
];

const outcomes = [
  { metric: "41%",    label: "Bookings from loyalty members",   attribution: "Mid-scale hotel, 6 months" },
  { metric: "₹1,200", label: "Additional revenue per upsell",   attribution: "City hotel, 60 rooms" },
  { metric: "Auto",   label: "Tier upgrades and point posting",  attribution: "All loyalty members" },
  { metric: "Higher", label: "Repeat guest rate",               attribution: "Properties with loyalty program" },
];

const testimonial = {
  quote: "Loyalty members now represent 41% of our bookings. The upsell automation alone generates ₹800–1,200 of additional revenue per reservation.",
  name: "Karan Singh",
  role: "Revenue Manager",
  company: "The Gateway Collection",
};

const faqItems = [
  {
    question: "Does the loyalty program work for guests who initially book through OTAs?",
    answer:
      "Yes. Guests who book through OTAs can enroll in the loyalty program during check-in. Points are awarded on stay value regardless of booking source. This converts OTA-acquired guests into direct bookers on future stays — they enroll during their stay, then book direct next time to earn points.",
  },
  {
    question: "Can I control what upsell offers guests see and when?",
    answer:
      "Yes. Upsell campaigns can be configured by guest segment (first-time vs. returning, leisure vs. corporate), stay dates, room type booked, and timing (pre-arrival 48 hours before, day of arrival, mid-stay). You define what's offered, at what price, and to whom.",
  },
  {
    question: "What types of rewards can I offer?",
    answer:
      "Points can be redeemed for room upgrades, complimentary nights, F&B credits, spa vouchers, early check-in, late checkout, or any custom reward you configure. Rewards are fully defined in the system — you're not limited to a fixed catalogue.",
  },
  {
    question: "Is there a guest-facing loyalty portal?",
    answer:
      "Yes. Guests access their loyalty account via a mobile-web link — no app download required. They can see their points balance, tier status, redemption options, and stay history. The portal is white-labeled with your brand identity, not StayStack's.",
  },
  {
    question: "Can promotions be run with discount codes?",
    answer:
      "Yes. The promotion engine supports discount codes, early bird offers, last-minute deals, and package promotions. Codes can be distributed via email campaigns, WhatsApp, or affiliate links and redeemed directly in the booking engine — with expiry dates and usage limits configurable per promotion.",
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

export default function LoyaltyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FeatureHero
        label="Revenue Growth"
        breadcrumb="Loyalty & Upselling"
        title="More revenue from every booking."
        subtitle="A complete loyalty, upselling, and promotions engine that turns guests into repeat customers and every stay into more revenue."
        glow="pink"
        screenshotType="guest"
        variant="gold"
      />
      <ProblemSolution
        sectionLabel="The Loyalty Shift"
        heading={<>Why hotels <GradientText variant="gold">stop losing guests to OTAs.</GradientText></>}
        oldHeading="No loyalty program"
        oldSub="no reason to book direct"
        newHeading="Points & tiers"
        newSub="built-in, automated"
        oldWay={["No loyalty program. Guests book on OTAs because the hotel offers no incentive for direct booking.", "Upsell happens only when the front desk remembers to ask — inconsistent and rarely tracked.", "Promotions published manually to each OTA. No seasonal offer automation. No coupon tracking."]}
        newWay={["A fully configurable loyalty program with points, tiers, member-only rates, and experiential rewards.", "Pre-arrival upgrade offers, checkout upsells, and in-stay cross-sells — all automated and tracked.", "Seasonal offers publish to the booking engine automatically. Every coupon's conversion is tracked."]}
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
                Common questions about Loyalty, Upselling & Promotions
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA
        title="Every stay is a revenue opportunity."
        subtitle="See how StayStack's loyalty and upselling engine maximizes revenue from every guest — automatically."
      />
    </>
  );
}
