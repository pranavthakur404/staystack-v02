import { SolutionsHero, Challenges, SolutionFeatures, DayInLife, RelevantFeatureCards, RelatedSegments, SolutionsCTA } from "@/components/sections/SolutionsPageLayout";
import FAQAccordion from "@/components/sections/FAQAccordion";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";

export const metadata = {
  title: "Solutions for Resorts & B&Bs",
  description:
    "Hotel software for resorts and B&Bs — package pricing, F&B POS with room charge posting, activity upselling, and QR self-ordering for an experience-first property.",
  keywords: [
    "resort management software India",
    "hotel software for resorts",
    "B&B management software India",
    "resort PMS India",
    "resort F&B POS",
    "resort package pricing software",
    "resort activity upselling software",
    "boutique hotel software India",
  ],
  alternates: { canonical: "/solutions/resorts" },
  openGraph: {
    title: "Hotel Software for Resorts & B&Bs | StayStack",
    description:
      "Package pricing, F&B POS with room charge posting, activity upselling, and QR self-ordering — built for experience-first properties.",
    url: "https://staystack.in/solutions/resorts",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Software for Resorts & B&Bs | StayStack",
    description:
      "Package pricing, F&B POS, activity upselling, and QR self-ordering — built for experience-first properties.",
  },
};

const faqItems = [
  {
    question: "Can I sell packages (room + breakfast + spa) directly through my website?",
    answer:
      "Yes. StayStack's booking engine supports package rate plans — you can bundle room, breakfast, spa credits, activities, and transfers into a single bookable package. Packages can be restricted to direct booking only, giving guests a compelling reason to book on your website rather than through an OTA.",
  },
  {
    question: "How does F&B POS integrate with the PMS?",
    answer:
      "F&B charges from the restaurant, bar, and room service post directly to the guest folio automatically. When a guest checks out, the folio includes all F&B charges with no manual reconciliation by front desk or F&B staff. Charges that arrive after checkout can be posted to the guest's card on file.",
  },
  {
    question: "How does QR ordering work in the restaurant or poolside?",
    answer:
      "Guests scan a QR code at their table or poolside, view the digital menu on their phone, and place orders directly. Orders appear on the POS kitchen display immediately. Charges are posted to the room folio automatically. No app download is required — it works in any mobile browser.",
  },
  {
    question: "Can I send pre-arrival upsell offers through WhatsApp?",
    answer:
      "Yes. The automation engine sends pre-arrival WhatsApp messages 24–48 hours before check-in with links for spa bookings, activity reservations, dining pre-orders, or room upgrades. Conversion rates for pre-arrival upsells via WhatsApp at resorts typically range from 8–15%.",
  },
  {
    question: "Do you support seasonal pricing and activity-based add-ons?",
    answer:
      "Yes. Seasonal rate plans with different minimum stays, advance purchase restrictions, and package components are fully supported. Activity add-ons can be attached to any rate plan or offered as standalone upsells through the loyalty and upselling module at any point in the guest journey.",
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

export default function ResortsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SolutionsHero segment="Resorts & B&Bs" title={<>An experience-first property needs <GradientText variant="blue">an experience-first platform.</GradientText></>} subtitle="StayStack handles the operational complexity of resorts — package pricing, F&B POS, activity upselling, and guest experience — so you can focus on creating memorable stays." pills={["Package pricing", "F&B POS", "Experiential upselling"]} />
      <Challenges items={["Package pricing (room + breakfast + activities) is too rigid in standard PMS software", "F&B charges from the restaurant and room service need to post to the folio automatically", "No way to upsell spa, activities, or dining experiences pre-arrival or during the stay", "Guest communication is manual — no automated WhatsApp, no loyalty, no review collection"]} />
      <SolutionFeatures features={["Package builder: room + breakfast + spa + activities in one rate plan", "F&B POS with room charge integration — zero manual folio reconciliation", "Pre-arrival upsell offers for spa, dining, and experiences via WhatsApp", "Loyalty program with experiential rewards (spa credits, late checkout, dining vouchers)", "WhatsApp concierge for in-stay service requests and F&B ordering", "QR self-ordering in the restaurant and pool bar"]} />
      <DayInLife role="Resort Operations Manager" steps={[
        { time: "8am", action: "Dashboard shows today's occupancy, F&B revenue last night, and pending maintenance tickets." },
        { time: "9am", action: "Pre-arrival WhatsApp goes out to tomorrow's arrivals — includes spa upgrade offer and activity booking link." },
        { time: "11am", action: "Restaurant opens — guests scan QR at poolside tables, order food, track status on their phone." },
        { time: "2pm", action: "F&B charges auto-post to guest folios throughout the day — no manual entry at checkout." },
        { time: "7pm", action: "Post-checkout review request sent to 12 guests who checked out — 5 click through to Google." },
      ]} />
      <RelevantFeatureCards features={[
        { icon: "🍽", name: "F&B POS", desc: "Multi-outlet POS with room charge integration.", href: "/platform/pos" },
        { icon: "🏆", name: "Loyalty & Upselling", desc: "Experiential rewards and pre-arrival upsell.", href: "/platform/loyalty" },
        { icon: "🛎", name: "Guest Experience", desc: "WhatsApp concierge and digital check-in.", href: "/platform/guest-experience" },
        { icon: "💡", name: "Revenue Management", desc: "Package pricing and seasonal rate strategy.", href: "/platform/revenue-management" },
        { icon: "🌐", name: "Booking Engine", desc: "Package-based direct bookings on your website.", href: "/platform/booking-engine" },
        { icon: "⚡", name: "Automation Engine", desc: "Pre-arrival and in-stay communications on autopilot.", href: "/platform/automation" },
      ]} />
      <section className="py-16 md:py-24 border-t border-white/6">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col gap-3 mb-10">
              <SectionLabel>Frequently Asked Questions</SectionLabel>
              <h2 className="font-display font-bold text-display-md text-text tracking-tight">
                Questions about StayStack for resorts and B&Bs
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <RelatedSegments segments={[
        { icon: "🏩", name: "Independent Hotels", href: "/solutions/independent-hotels" },
        { icon: "🏨", name: "Hotel Groups", href: "/solutions/hotel-groups" },
      ]} />

      <SolutionsCTA title="Deliver exceptional experiences. Effortlessly." subtitle="Book a demo to see how StayStack handles the full complexity of resort operations — from package pricing to poolside QR ordering." />
    </>
  );
}
