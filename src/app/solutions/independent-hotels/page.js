import { SolutionsHero, Challenges, SolutionFeatures, DayInLife, RelevantFeatureCards, RelatedSegments, SolutionsCTA } from "@/components/sections/SolutionsPageLayout";
import FAQAccordion from "@/components/sections/FAQAccordion";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";

export const metadata = {
  title: "Solutions for Independent Hotels",
  description:
    "Everything a standalone hotel needs — PMS, channel manager, commission-free booking engine, and revenue management in one subscription. No per-room or per-user charges.",
  keywords: [
    "hotel software for independent hotels India",
    "standalone hotel management software",
    "boutique hotel PMS India",
    "small hotel software India",
    "independent hotel channel manager",
    "hotel direct booking software",
    "hotel software no per-user fee",
  ],
  alternates: { canonical: "/solutions/independent-hotels" },
  openGraph: {
    title: "Hotel Software for Independent Hotels | StayStack",
    description:
      "Everything a standalone hotel needs — PMS, channel manager, commission-free booking engine, and revenue management in one subscription.",
    url: "https://staystack.in/solutions/independent-hotels",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Software for Independent Hotels | StayStack",
    description:
      "PMS, channel manager, commission-free booking engine, and revenue management in one subscription — no per-room or per-user charges.",
  },
};

const faqItems = [
  {
    question: "Does StayStack charge per room or per user?",
    answer:
      "No. StayStack uses a flat-rate subscription model — you pay one price regardless of how many rooms, users, or bookings you have. Adding a new front desk staff member or increasing your room inventory doesn't change your monthly bill.",
  },
  {
    question: "Can I set up StayStack on my own, or do I need IT support?",
    answer:
      "StayStack is designed to be set up without IT support. Most independent hotels go live within 2–3 days. Our onboarding team guides you through connecting your OTAs, configuring room types and rate plans, and launching your booking engine and website.",
  },
  {
    question: "Will my existing OTA listings be affected when I connect the channel manager?",
    answer:
      "No. Your existing OTA listings remain exactly as they are. The channel manager connects to your existing listings and begins syncing availability and rates in real-time. Guests continue booking on OTAs as normal — the difference is that changes made in StayStack push automatically instead of requiring manual extranet updates.",
  },
  {
    question: "Can I keep using Booking.com and MakeMyTrip while also growing direct bookings?",
    answer:
      "Yes, and most operators do. The channel manager keeps your OTA listings active while the booking engine and loyalty program gradually shift more bookings to direct. OTA dependency typically reduces over 6–12 months as you build your direct guest base and loyalty program.",
  },
  {
    question: "What happens if there's an overbooking?",
    answer:
      "StayStack's two-way sync updates availability across all connected OTAs within seconds of a booking. Platform-caused overbooking is extremely rare. For any operational overbooking, the PMS flags it immediately and provides the guest management tools to resolve the situation quickly.",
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

export default function IndependentHotelsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SolutionsHero segment="Independent Hotels" title={<>One subscription. <GradientText variant="blue">Every tool a standalone hotel needs.</GradientText></>} subtitle="StayStack gives independent hotels a complete hospitality platform — without enterprise-level complexity or per-module pricing." pills={["All-in-one", "Day 1 live", "No growth penalties"]} />
      <Challenges items={["Separate PMS, channel manager, booking engine, and revenue tools — each with its own subscription", "OTA dependency is growing. Direct bookings are declining. Commission costs are rising every year.", "Website updates require an agency. Booking engine is a third-party redirect. No loyalty program.", "Growth penalized — adding rooms or staff means paying more per-user or per-property."]} />
      <SolutionFeatures features={["Full PMS + Channel Manager + Booking Engine + RMS in one subscription", "Branded booking engine on your domain — commission-free from Day 1", "Website builder included — go live without an agency", "WhatsApp automation for the full guest journey", "Loyalty program to build direct booking habit", "Unlimited users, rooms, and future growth at no extra cost"]} />
      <DayInLife role="Independent Hotel GM" steps={[
        { time: "8am", action: "Check today's dashboard — occupancy, revenue, check-ins, check-outs. All in one screen." },
        { time: "9am", action: "Revenue management suggests increasing weekend rate — one click to apply across all channels." },
        { time: "11am", action: "Guest books directly on the hotel website — no OTA commission, full guest data captured." },
        { time: "2pm", action: "WhatsApp pre-arrival message goes out automatically to tomorrow's arrivals with check-in link." },
        { time: "5pm", action: "Post-checkout review request sent automatically. Three new Google reviews by evening." },
      ]} />
      <RelevantFeatureCards features={[
        { icon: "🏨", name: "PMS & Front Office", desc: "Full reservation and folio management.", href: "/platform/pms" },
        { icon: "🌐", name: "Booking Engine", desc: "Commission-free bookings on your domain.", href: "/platform/booking-engine" },
        { icon: "📡", name: "Channel Manager", desc: "OTA sync without manual updates.", href: "/platform/channel-manager" },
        { icon: "💡", name: "Revenue Management", desc: "AI pricing without a separate RMS.", href: "/platform/revenue-management" },
        { icon: "🛎", name: "Guest Experience", desc: "WhatsApp automation and loyalty.", href: "/platform/guest-experience" },
        { icon: "🌐", name: "CMS & Digital Presence", desc: "Your website, live in minutes.", href: "/platform/cms" },
      ]} />
      <section className="py-16 md:py-24 border-t border-white/6">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col gap-3 mb-10">
              <SectionLabel>Frequently Asked Questions</SectionLabel>
              <h2 className="font-display font-bold text-display-md text-text tracking-tight">
                Questions about StayStack for independent hotels
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <RelatedSegments segments={[
        { icon: "🏡", name: "Resorts & B&Bs", href: "/solutions/resorts" },
        { icon: "🏩", name: "Hotel Groups", href: "/solutions/hotel-groups" },
      ]} />

      <SolutionsCTA title="Replace your entire stack with one platform." subtitle="Independent hotels shouldn't need 5 separate subscriptions. StayStack gives you everything — at one price." />
    </>
  );
}
