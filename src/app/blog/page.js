import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import GradientText from "@/components/ui/GradientText";
import SectionHeader from "@/components/sections/SectionHeader";
import Link from "next/link";
import { FadeUp, StaggerContainer, StaggerItem, HeroReveal } from "@/components/ui/Animate";

export const metadata = {
  title: "Blog & Resources",
  description:
    "Hospitality insights, guides, and product updates from the StayStack team — covering PMS, channel management, revenue strategy, and guest experience.",
  keywords: [
    "hotel management blog",
    "hospitality technology insights",
    "hotel revenue management guide",
    "hotel channel manager tips",
    "StayStack blog",
    "hospitality operator resources",
    "hotel software guides India",
  ],
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog & Resources | StayStack",
    description:
      "Hospitality insights, guides, and product updates from the StayStack team — covering PMS, channel management, revenue strategy, and guest experience.",
    url: "https://staystack.in/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Resources | StayStack",
    description:
      "Hospitality insights, guides, and product updates from the StayStack team — covering PMS, channel management, revenue strategy, and guest experience.",
  },
};

const posts = [
  { slug: "multi-brand-strategy-guide", title: "What is Multi-Brand Strategy in Hospitality — and Why It Matters", category: "Product", date: "April 2026", excerpt: "A deep dive into how running one property under multiple brand identities can unlock new revenue segments without duplicating operations." },
  { slug: "reduce-ota-dependency", title: "5 Ways to Reduce OTA Dependency and Grow Direct Bookings", category: "Strategy", date: "March 2026", excerpt: "From building a loyalty program to launching a commission-free booking engine — practical steps for hospitality operators." },
  { slug: "hotel-tech-stack-audit", title: "Is Your Hotel Tech Stack Costing You More Than It Should?", category: "Operations", date: "March 2026", excerpt: "A quick audit framework to identify duplicate tools, hidden costs, and integration gaps in your current hospitality technology setup." },
  { slug: "rms-vs-manual-pricing", title: "Revenue Management System vs. Manual Pricing: Which Is Right for Your Hotel?", category: "Revenue", date: "February 2026", excerpt: "When is a manual pricing strategy sufficient, and when does an RMS pay for itself? We break down the math." },
  { slug: "digital-checkin-guest-experience", title: "Digital Check-In: What Guests Actually Want (and What Hotels Get Wrong)", category: "Guest Experience", date: "February 2026", excerpt: "Research-backed insights on what makes a digital check-in experience feel seamless vs. clinical — and how to build the right flow." },
  { slug: "channel-manager-myths", title: "6 Common Myths About Hotel Channel Managers — Debunked", category: "Distribution", date: "January 2026", excerpt: "From overbooking fears to rate parity confusion, we address the most common misconceptions hospitality operators have about channel managers." },
];

const categoryColors = {
  Product: "blue",
  Strategy: "pink",
  Operations: "muted",
  Revenue: "gold",
  "Guest Experience": "green",
  Distribution: "purple",
};

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-bg via-bg to-bg-2 bg-section-pattern pt-16 pb-8 md:pt-24 md:pb-12">
        <div className="absolute inset-0 bg-glow-blue pointer-events-none" />
        <Container size="md">
          <div className="flex flex-col items-center text-center gap-5">
            <HeroReveal><Badge variant="blue">Blog & Resources</Badge></HeroReveal>
            <HeroReveal>
            <h1 className="font-display text-display-lg font-bold text-text leading-tight tracking-tight">
              Insights for <GradientText variant="blue">modern hospitality operators.</GradientText>
            </h1>
            </HeroReveal>
            <HeroReveal>
            <p className="text-text-3 text-[1.05rem] leading-relaxed max-w-xl">
              Guides, strategies, and product updates from the StayStack team.
            </p>
            </HeroReveal>
          </div>
        </Container>
      </section>

      {/* Posts */}
      <section className="pt-8 pb-16 md:pt-12 md:pb-24">
        <Container size="lg">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <StaggerItem key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block h-full">
                <Card hover className="p-6 h-full flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <Badge variant={categoryColors[post.category] || "muted"} size="sm">{post.category}</Badge>
                    <span className="text-[11px] text-text-4">{post.date}</span>
                  </div>
                  <h2 className="font-semibold text-text text-[15px] leading-snug group-hover:text-blue transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-text-3 text-xs leading-relaxed flex-1">{post.excerpt}</p>
                  <span className="text-xs font-semibold text-blue mt-auto">Read more →</span>
                </Card>
              </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 md:py-20 bg-bg-2 border-t border-border">
        <Container size="sm">
          <FadeUp>
          <div className="text-center flex flex-col items-center gap-6">
            <SectionHeader label="Stay Updated" title={<>Get hospitality insights <GradientText variant="pink">in your inbox.</GradientText></>} bold className="mb-0" maxWidth="max-w-md" />
            <div className="flex gap-3 w-full max-w-sm">
              <input type="email" placeholder="your@email.com" className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-card text-text text-sm placeholder:text-text-4 focus:outline-none focus:border-blue-3 transition-all" />
              <Button variant="primary" type="button">Subscribe</Button>
            </div>
            <p className="text-xs text-text-4">No spam. Unsubscribe any time.</p>
          </div>
          </FadeUp>
        </Container>
      </section>
    </>
  );
}
