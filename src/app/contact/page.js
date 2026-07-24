"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SectionLabel from "@/components/ui/SectionLabel";
import { FadeUp, SlideIn, HeroReveal } from "@/components/ui/Animate";
import { Mail, Phone, MapPin, CheckCircle2, ArrowRight, BarChart3, Signal, Globe, Bell, TrendingUp, Layers } from "lucide-react";
import GradientText from "@/components/ui/GradientText";

const EASE = [0.21, 0.47, 0.32, 0.98];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", propertyType: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = "w-full px-4 py-2.5 rounded-xl border border-border bg-card text-text text-sm placeholder:text-text-4 focus:outline-none focus:border-blue-3 focus:ring-2 focus:ring-blue-4/30 transition-all";

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-bg via-bg to-bg-2 bg-section-pattern pt-16 pb-8 md:pt-24 md:pb-12">
        <div className="absolute inset-0 bg-glow-blue pointer-events-none" />
        <Container size="md">
          <div className="flex flex-col items-center text-center gap-5">
            <HeroReveal><Badge variant="blue" dot>Book a Demo</Badge></HeroReveal>
            <HeroReveal>
              <h1 className="font-display text-display-lg font-bold text-text leading-tight tracking-tight">
                See StayStack{" "}
                <GradientText variant="blue">in action.</GradientText>
              </h1>
            </HeroReveal>
            <HeroReveal>
              <p className="text-text-3 text-[1.05rem] leading-relaxed max-w-xl">
                Book a personalized demo and we&apos;ll walk you through every module relevant to your property type — live, no sales pitch.
              </p>
            </HeroReveal>
          </div>
        </Container>
      </section>

      {/* Form + Contact */}
      <section className="pt-8 pb-16 md:pt-12 md:pb-20">
        <Container size="lg">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <SlideIn from="left" className="lg:col-span-3">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <Card className="p-10 flex flex-col items-center text-center gap-4">
                    <CheckCircle2 className="w-12 h-12 text-mint-accent" />
                    <h2 className="font-display text-display-sm font-semibold text-text">We&apos;ll be in touch <GradientText variant="pink">shortly.</GradientText></h2>
                    <p className="text-text-3 text-sm">Our team typically responds within 2 business hours. In the meantime, explore the platform at your own pace.</p>
                    <Button variant="ghost" href="/platform">Explore the Platform</Button>
                  </Card>
                </motion.div>
              ) : (
                <Card className="p-6 md:p-8">
                  <SectionLabel className="mb-6">Request a Demo</SectionLabel>
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-text-3">Full Name *</label>
                        <input required placeholder="Rajiv Mehta" className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-text-3">Work Email *</label>
                        <input required type="email" placeholder="rajiv@example.com" className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-text-3">Phone Number</label>
                        <input placeholder="+91 98765 43210" className={inputClass} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-text-3">Company / Property Name *</label>
                        <input required placeholder="Bluewave Hotels" className={inputClass} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-text-3">Property Type</label>
                      <select className={inputClass} value={form.propertyType} onChange={(e) => setForm({ ...form, propertyType: e.target.value })}>
                        <option value="">Select property type</option>
                        <option>Independent Hotel</option>
                        <option>Hotel Group (2–10 properties)</option>
                        <option>Hotel Group (10+ properties)</option>
                        <option>Serviced Apartments</option>
                        <option>Hospitality Management Company</option>
                        <option>Franchise Chain</option>
                        <option>Resort / B&B</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-text-3">Message (optional)</label>
                      <textarea rows={3} placeholder="Tell us about your current setup and what you're looking for..." className={`${inputClass} resize-none`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                    </div>
                    <Button variant="primary" size="lg" type="submit" className="mt-2 w-full justify-center">
                      Request Demo
                    </Button>
                    <p className="text-center text-xs text-text-4">We respond within 2 business hours. No spam, ever.</p>
                  </form>
                </Card>
              )}
            </SlideIn>

            {/* Contact info */}
            <SlideIn from="right" delay={0.1} className="lg:col-span-2 flex flex-col gap-6">
              <div>
                <SectionLabel className="mb-4">Contact Us Directly</SectionLabel>
                <div className="flex flex-col gap-4">
                  <a href="tel:+919717990390" className="flex items-start gap-3 group">
                    <div className="w-9 h-9 rounded-xl bg-blue-4/50 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-blue" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text group-hover:text-blue transition-colors">+91 97179 90390</p>
                      <p className="text-xs text-text-4">Mon–Sat, 9am–7pm IST</p>
                    </div>
                  </a>
                  <a href="mailto:ping@encrobytes.com" className="flex items-start gap-3 group">
                    <div className="w-9 h-9 rounded-xl bg-blue-4/50 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-blue" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text group-hover:text-blue transition-colors">ping@encrobytes.com</p>
                      <p className="text-xs text-text-4">Replies within 2 business hours</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-4/50 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-blue" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text">Encrobytes Technologies Pvt. Ltd.</p>
                      <p className="text-xs text-text-4">India</p>
                    </div>
                  </div>
                </div>
              </div>

              <Card className="p-5">
                <p className="font-semibold text-text text-sm mb-2">What to expect in the demo</p>
                <ul className="flex flex-col gap-2">
                  {[
                    "A live walkthrough of modules relevant to your property type",
                    "Multi-Brand Strategy demo (if applicable)",
                    "Pricing discussion based on your portfolio",
                    "Q&A with our product team",
                    "No sales pressure — just answers",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-text-3">
                      <span className="text-mint-accent mt-0.5">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </SlideIn>
          </div>
        </Container>
      </section>
      {/* Navy CTA — explore the platform */}
      <section className="relative overflow-hidden bg-navy pt-20 pb-14 md:pt-24 md:pb-16">
        <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ height: 72 }}>
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="w-full h-full" style={{ fill: "var(--color-bg)" }}>
            <path d="M0,72 Q720,0 1440,72 L1440,0 L0,0 Z" />
          </svg>
        </div>
        <div className="absolute inset-0 bg-section-pattern opacity-10 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 80% at 50% 50%, rgba(0,123,255,0.18) 0%, transparent 70%)" }} />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-12">
            <Badge variant="blue" dot className="mb-6">Explore the Platform</Badge>
            <h2 className="font-display font-bold text-display-md text-white leading-tight tracking-tight max-w-2xl mx-auto">
              While you wait — <GradientText variant="pink">explore what StayStack can do.</GradientText>
            </h2>
            <p className="text-white/55 text-[15px] leading-relaxed max-w-lg mx-auto mt-4">
              Every module is live in our demo environment. See the PMS, channel manager, revenue tools, and more.
            </p>
          </FadeUp>

          <FadeUp delay={0.1} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              { icon: BarChart3, label: "Analytics & BI", desc: "Live RevPAR, occupancy, and channel data.", href: "/platform/analytics" },
              { icon: Signal, label: "Channel Manager", desc: "100+ OTAs synced in real-time.", href: "/platform/channel-manager" },
              { icon: Globe, label: "Booking Engine", desc: "Commission-free direct bookings.", href: "/platform/booking-engine" },
              { icon: Bell, label: "Guest Experience", desc: "WhatsApp automation, digital check-in.", href: "/platform/guest-experience" },
              { icon: TrendingUp, label: "Revenue Management", desc: "AI pricing across all channels.", href: "/platform/revenue-management" },
              { icon: Layers, label: "Multi-Brand Strategy", desc: "One property, multiple revenue brands.", href: "/platform/multi-brand" },
            ].map((f) => (
              <a key={f.href} href={f.href} className="group rounded-2xl bg-white/6 border border-white/10 hover:bg-white/10 hover:border-white/20 p-4 flex items-start gap-3 transition-all">
                <span className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <f.icon className="w-4.5 h-4.5 text-blue-3" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-white leading-snug group-hover:text-blue-3 transition-colors">{f.label}</p>
                  <p className="text-[11px] text-white/40 mt-0.5 leading-snug">{f.desc}</p>
                </div>
              </a>
            ))}
          </FadeUp>

          <FadeUp delay={0.15} className="flex justify-center mt-10">
            <a href="/platform" className="inline-flex items-center gap-2 px-7 py-3.5 text-[15px] font-semibold text-white/80 hover:text-white border border-white/20 hover:border-white/40 rounded-xl transition-all">
              View Full Platform <ArrowRight className="w-4 h-4" />
            </a>
          </FadeUp>

        </div>
      </section>
    </>
  );
}
