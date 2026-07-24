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
  title: "F&B Point of Sale",
  description:
    "Multi-outlet hotel F&B POS — restaurant, room service, bar, and pool — all posting directly to the guest folio with QR ordering and kitchen display integration.",
  keywords: [
    "hotel F&B POS software",
    "hotel restaurant POS India",
    "hotel point of sale system",
    "hotel room charge POS",
    "restaurant POS hotel integration",
    "hotel food and beverage POS",
    "hotel multi-outlet POS",
  ],
  alternates: { canonical: "/platform/pos" },
  openGraph: {
    title: "F&B Point of Sale | StayStack",
    description:
      "Multi-outlet hotel F&B POS — restaurant, room service, bar, and pool — all posting directly to the guest folio with QR ordering.",
    url: "https://staystack.in/platform/pos",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "F&B Point of Sale | StayStack",
    description:
      "Multi-outlet hotel F&B POS — restaurant, room service, bar, and pool — all posting directly to the guest folio.",
  },
};

const featureGroups = [
  { icon: "UtensilsCrossed", visual: "pos-interface", title: "Core POS", desc: "A full-featured POS for every F&B outlet.", features: ["Touch-screen / tablet POS", "Multiple outlet support (restaurant, bar, pool bar, room service, café)", "Table management with floor map", "Digital menus with dynamic pricing", "Order modifiers, combos, set menus", "Split bill (by item, by person, by cover)", "Multiple payment methods (cash, card, UPI, room charge)", "Dine-in, walk-in, takeaway, advance reservation"] },
  { icon: "Monitor", visual: "kds", title: "Kitchen Display System", desc: "Real-time orders routed to the right station.", features: ["Kitchen Display System (KDS)", "Real-time order tracking (ordered → preparing → ready)", "Order routing to specific kitchen stations", "Allergen & prep notes display"] },
  { icon: "Smartphone", visual: "qr-menu", title: "QR Self-Ordering", desc: "Guests order from their phone, without staff.", features: ["Guests scan table QR → browse digital menu → order", "QR payment processing", "Order status tracking on guest's phone", "Real-time menu availability and item updates"] },
  { icon: "Building2", visual: "folio", title: "Room Charge Integration", desc: "Every F&B charge posted directly to the guest folio.", features: ["Post F&B charges directly to guest folio", "Minibar charges from operations module", "Room service auto-billing", "Zero manual reconciliation"] },
];

const checklist = [
  "Multi-outlet support",
  "Touch-screen / tablet POS",
  "Table management with floor map",
  "Digital menus with dynamic pricing",
  "Order modifiers, combos, set menus",
  "Split bill (item / person / cover)",
  "Cash, card, UPI, room charge",
  "Dine-in, takeaway, advance reservation",
  "Kitchen Display System (KDS)",
  "Order routing to kitchen stations",
  "Allergen & prep notes",
  "QR self-ordering",
  "QR payment processing",
  "Room charge integration",
  "Minibar auto-charge",
  "Room service auto-billing",
  "Auto-deduct ingredients on sale",
  "Recipe-level food costing",
  "Wastage tracking",
  "F&B cost % alerts",
  "Top-selling items report",
  "Revenue by outlet",
  "Average cover value",
  "Hourly & daily trend reports",
];

const related = [
  { icon: "Building2", name: "PMS & Front Office", desc: "Room charges post directly from POS.", href: "/platform/pms" },
  { icon: "Sparkles", name: "Operations", desc: "Minibar charges auto-posted to folios.", href: "/platform/operations" },
  { icon: "BarChart3", name: "Analytics & BI", desc: "F&B revenue and cost dashboards.", href: "/platform/analytics" },
];

const outcomes = [
  { metric: "Zero",        label: "Missed F&B charges on folios",  attribution: "Full-service resort, Goa" },
  { metric: "Auto",        label: "Every charge posted to folio",   attribution: "Multi-outlet hotel, Mumbai" },
  { metric: "Real-time",   label: "Food cost visibility per dish",  attribution: "Hotel restaurant, Pune" },
  { metric: "QR",          label: "Self-ordering for in-stay guests",attribution: "Beach resort, 120 rooms" },
];

const testimonial = {
  quote: "We stopped losing F&B revenue to missed postings. Every room service charge hits the folio automatically. Our F&B cost is down because we finally have recipe-level visibility.",
  name: "Jeetesh Patel",
  role: "F&B Director",
  company: "The Lakewood Inn, Pune",
};

const faqItems = [
  {
    question: "Can the POS post charges directly to the guest room folio?",
    answer:
      "Yes. Room charge posting is built in. When a guest at the restaurant or bar says \"charge to room 312,\" the POS sends the charge directly to the guest folio in the PMS. At checkout, all F&B charges appear on the folio automatically — no manual entry, no end-of-day reconciliation.",
  },
  {
    question: "Does it support multiple outlets — restaurant, bar, room service?",
    answer:
      "Yes. StayStack's F&B POS supports unlimited outlets, each with its own menu, pricing, tax configuration, and kitchen display system. A resort can run the main restaurant, pool bar, room service, and banquet from one POS backend with completely separate configurations.",
  },
  {
    question: "How does QR ordering work for guests?",
    answer:
      "Guests scan a QR code at their table or poolside, view the menu on their mobile browser — no app download required — and place orders directly. Orders appear on the kitchen display immediately. Charges are posted to the room folio or processed by card, the guest's choice.",
  },
  {
    question: "Is the menu easy to update?",
    answer:
      "Yes. The menu manager lets you add, edit, or remove items, categories, and modifiers in real-time. Changes go live immediately across all outlets and the QR ordering system. Seasonal menus and daily specials can be scheduled to activate and deactivate automatically.",
  },
  {
    question: "Does it handle F&B GST separately from room charges?",
    answer:
      "Yes. F&B has configurable GST rates (typically 5% or 18% depending on the establishment type). These apply automatically to F&B charges on the folio, separate from room rate GST. The checkout invoice shows itemized GST breakdowns for room charges and F&B correctly.",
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

export default function POSPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FeatureHero
        label="Food & Beverage"
        breadcrumb="F&B POS"
        title="From table to folio in one tap."
        subtitle="A fully integrated F&B POS that posts charges directly to the guest folio — no manual reconciliation, no lost charges."
        screenshotType="content"
        variant="gold"
      />
      <ProblemSolution
        oldWay={["F&B charges manually added to the folio at checkout. Missed charges are common.", "No recipe costing — no idea if the restaurant is profitable. Wastage goes untracked.", "Kitchen staff rely on paper tickets or shouted orders. Order errors are frequent."]}
        newWay={["Every F&B charge posts to the guest folio in real-time. Checkout is always accurate.", "Recipe-level costing shows cost per dish, F&B margin, and wastage — in real-time.", "KDS routes orders to the right station instantly. Guests can even self-order via QR."]}
      />
      <FeatureGroups groups={featureGroups} />
      <FullChecklist items={checklist} />
      <OutcomeMetrics metrics={outcomes} />
      <FeatureTestimonial {...testimonial} />
      <RelatedFeatures features={related} />

      <section className="py-16 md:py-24 border-t border-white/6">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col gap-3 mb-10">
              <SectionLabel>Frequently Asked Questions</SectionLabel>
              <h2 className="font-display font-bold text-display-md text-text tracking-tight">
                Common questions about the F&amp;B POS
              </h2>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      <FeatureCTA
        title="Run a profitable F&B operation."
        subtitle="See how StayStack's POS integrates with your PMS, kitchen, and guest folio — zero missed charges, zero reconciliation."
      />
    </>
  );
}
