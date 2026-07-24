import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";
import { FadeUp, SlideIn, StaggerContainer, StaggerItem, HeroReveal } from "@/components/ui/Animate";
import { ArrowRight, Mail, Phone } from "lucide-react";

export const metadata = {
  title: "About StayStack",
  description:
    "StayStack is built by Encrobytes Technologies Pvt. Ltd. — a team who believes hospitality technology needs to be rethought. One platform replacing 5–7 disconnected tools.",
  keywords: [
    "about StayStack",
    "Encrobytes Technologies",
    "hospitality software company India",
    "hotel tech startup India",
    "StayStack team",
    "hotel management software company",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About StayStack | The Hospitality Growth Platform",
    description:
      "StayStack is built by Encrobytes Technologies Pvt. Ltd. — a team who believes hospitality technology needs to be rethought. One platform replacing 5–7 disconnected tools.",
    url: "https://staystack.in/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About StayStack | The Hospitality Growth Platform",
    description:
      "StayStack is built by Encrobytes Technologies Pvt. Ltd. — a team who believes hospitality technology needs to be rethought.",
  },
};

const values = [
  { icon: "🏗", title: "Build for operators, not investors", body: "Every feature in StayStack exists because a real hospitality operator needed it. We build from the operations up, not from a pitch deck down." },
  { icon: "🔗", title: "Integration over addition", body: "We believe the best hospitality platform isn't the one with the most features — it's the one where every feature talks to every other feature. Unified is better than connected." },
  { icon: "📈", title: "Growth is a right, not a privilege", body: "Hotels shouldn't be penalized for growing. We built unlimited properties, rooms, and users into the foundation — not as an enterprise upsell." },
  { icon: "🔒", title: "Security is non-negotiable", body: "Guest data is sensitive. We built end-to-end encryption into StayStack before any other hospitality platform. Not because it was asked for — because it was right." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-bg via-bg to-bg-2 bg-section-pattern py-20 md:py-28">
        <div className="absolute inset-0 bg-glow-blue pointer-events-none" />
        <Container size="md">
          <div className="flex flex-col items-center text-center gap-6">
            <HeroReveal>
              <Badge variant="blue">About</Badge>
            </HeroReveal>
            <HeroReveal className="delay-75">
              <h1 className="font-display text-display-lg font-bold text-text leading-tight tracking-tight">
                Built by builders who love <GradientText variant="blue">hospitality</GradientText>.
              </h1>
            </HeroReveal>
            <HeroReveal className="delay-150">
              <p className="text-text-3 text-[1.05rem] leading-relaxed max-w-2xl">
                StayStack is a product of Encrobytes Technologies Pvt. Ltd. — a team of engineers and product thinkers who believe hospitality technology has been overdue for a rethink. We started with a question: why does running a hotel still require 7 separate subscriptions?
              </p>
            </HeroReveal>
          </div>
        </Container>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24">
        <Container size="md">
          <FadeUp>
            <SectionLabel className="mb-6">Our Story</SectionLabel>
            <div className="space-y-5 text-text-2 text-[15px] leading-relaxed">
              <p>
                Encrobytes Technologies was founded with a conviction that software should make businesses simpler, not more complex. When we looked at the hospitality industry, we found the opposite: operators were managing 5–7 disconnected tools, spending hours on manual reconciliation, and paying commissions to OTAs because their booking engine was a third-party redirect.
              </p>
              <p>
                StayStack began as a question: what would a hospitality platform look like if it was designed from scratch today — with modern architecture, a unified data layer, and a genuine understanding of how hotels and apartment operators actually work?
              </p>
              <p>
                The answer is what you see here. A platform that replaces 5–7 tools with one, that introduces capabilities no other platform offers (starting with the Multi-Brand Strategy Model), and that grows with operators without penalizing them for success.
              </p>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-bg-2 border-y border-border">
        <Container size="lg">
          <FadeUp>
            <SectionLabel className="mb-8">What We Believe</SectionLabel>
          </FadeUp>
          <StaggerContainer className="grid md:grid-cols-2 gap-5">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <Card className="p-6 flex flex-col gap-3 h-full">
                  <span className="text-2xl">{v.icon}</span>
                  <p className="font-semibold text-text text-[16px]">{v.title}</p>
                  <p className="text-text-3 text-sm leading-relaxed">{v.body}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* Contact */}
      <section className="py-16 md:py-24">
        <Container size="sm">
          <FadeUp className="text-center flex flex-col items-center gap-5">
            <SectionLabel>Get in Touch</SectionLabel>
            <h2 className="font-display text-display-sm font-semibold text-text"><GradientText variant="blue">Talk to us.</GradientText></h2>
            <p className="text-text-3 text-sm leading-relaxed max-w-sm">
              Whether you&apos;re evaluating StayStack for your property or just want to learn more — we&apos;d love to hear from you.
            </p>
            <div className="flex flex-col items-center gap-2 text-sm text-text-3">
              <a href="mailto:ping@encrobytes.com" className="flex items-center gap-2 hover:text-text transition-colors">
                <Mail className="w-4 h-4" /> ping@encrobytes.com
              </a>
              <a href="tel:+919717990390" className="flex items-center gap-2 hover:text-text transition-colors">
                <Phone className="w-4 h-4" /> +91 97179 90390
              </a>
            </div>
            <Button variant="primary" href="/contact" size="lg">
              Book a Demo <ArrowRight className="w-4 h-4" />
            </Button>
          </FadeUp>
        </Container>
      </section>
    </>
  );
}
