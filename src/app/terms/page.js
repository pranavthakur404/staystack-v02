"use client";

import { useState, useEffect, useRef } from "react";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    body: `By accessing or using the StayStack platform, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, do not use the platform. These terms constitute a legally binding agreement between you (or the entity you represent) and Encrobytes Technologies Pvt. Ltd.`,
  },
  {
    id: "service",
    title: "2. The Service",
    body: `StayStack is a cloud-based hospitality management platform that includes property management, channel management, revenue management, booking engine, CMS, CRM, analytics, and related modules. The specific modules available to you depend on your subscription plan. We reserve the right to modify, suspend, or discontinue any part of the service with reasonable notice.`,
  },
  {
    id: "registration",
    title: "3. Account Registration",
    body: `You must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your login credentials and for all activity that occurs under your account. You must notify us immediately at ping@encrobytes.com if you suspect any unauthorised access to your account.`,
  },
  {
    id: "subscriptions",
    title: "4. Subscriptions & Payment",
    body: `StayStack is offered on a subscription basis. Fees are billed in advance on the agreed billing cycle (monthly or annual). All fees are exclusive of applicable taxes (including GST). Failure to pay may result in suspension of access. We do not offer refunds for partial periods, except where required by applicable law.`,
  },
  {
    id: "acceptable-use",
    title: "5. Acceptable Use",
    body: `You agree not to:\n• Use the platform for any unlawful purpose or in violation of any regulations\n• Attempt to gain unauthorised access to any system or network\n• Upload malicious code, viruses, or disruptive content\n• Reverse engineer, decompile, or attempt to extract source code\n• Resell or sublicense access to the platform without our written consent\n• Misrepresent your identity or affiliation when using the platform`,
  },
  {
    id: "data-ownership",
    title: "6. Data Ownership",
    body: `You retain full ownership of all data you input into the platform (including property data, guest data, and operational data). You grant us a limited licence to process this data solely to provide the service. We do not claim any ownership over your data and will not use it for any purpose beyond providing and improving the platform.`,
  },
  {
    id: "ip",
    title: "7. Intellectual Property",
    body: `All intellectual property rights in the StayStack platform — including software, design, trademarks, and documentation — are owned by Encrobytes Technologies Pvt. Ltd. These terms do not grant you any rights to our intellectual property beyond the limited licence to use the platform during your active subscription.`,
  },
  {
    id: "third-party",
    title: "8. Third-Party Integrations",
    body: `The platform may integrate with third-party services (OTAs, payment gateways, accounting software, etc.). Your use of these integrations is subject to the third party's own terms and conditions. We are not responsible for the performance, availability, or practices of third-party services.`,
  },
  {
    id: "uptime",
    title: "9. Uptime & SLA",
    body: `We target 99.9% platform uptime, excluding scheduled maintenance windows (announced in advance) and events beyond our reasonable control. In the event of downtime exceeding our SLA, you may be eligible for service credits as outlined in your order agreement.`,
  },
  {
    id: "liability",
    title: "10. Limitation of Liability",
    body: `To the maximum extent permitted by law, StayStack and Encrobytes Technologies Pvt. Ltd. shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the platform. Our total liability for any claim shall not exceed the fees paid by you in the 3 months preceding the claim.`,
  },
  {
    id: "indemnification",
    title: "11. Indemnification",
    body: `You agree to indemnify and hold harmless Encrobytes Technologies Pvt. Ltd., its officers, directors, employees, and agents from any claims, damages, or expenses (including legal fees) arising from your use of the platform, your breach of these terms, or your violation of any third-party rights.`,
  },
  {
    id: "termination",
    title: "12. Termination",
    body: `Either party may terminate the subscription at the end of the current billing period with written notice. We may terminate or suspend your account immediately if you breach these terms. Upon termination, you may request an export of your data within 30 days. After that period, we may delete your data in accordance with our data retention policy.`,
  },
  {
    id: "governing-law",
    title: "13. Governing Law",
    body: `These terms are governed by the laws of India. Any disputes arising from these terms or your use of the platform shall be subject to the exclusive jurisdiction of the courts of New Delhi, India.`,
  },
  {
    id: "changes",
    title: "14. Changes to These Terms",
    body: `We may update these Terms of Service from time to time. We will provide at least 30 days' notice of material changes via email or an in-app notice. Continued use of the platform after the effective date of changes constitutes acceptance of the updated terms.`,
  },
  {
    id: "contact",
    title: "15. Contact",
    body: `For questions about these terms:\nEncrobytes Technologies Pvt. Ltd.\nEmail: ping@encrobytes.com\nPhone: +91 97179 90390`,
  },
];

export default function TermsPage() {
  const [activeId, setActiveId] = useState(sections[0].id);
  const sectionRefs = useRef({});

  useEffect(() => {
    const observers = sections.map((s) => {
      const el = sectionRefs.current[s.id];
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(s.id); },
        { rootMargin: "-20% 0px -60% 0px" },
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  const scrollTo = (id) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-12 items-start">
          {/* Left sticky TOC */}
          <aside className="hidden lg:block w-56 shrink-0 sticky top-28">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-text-4 mb-4">Contents</p>
            <nav className="flex flex-col gap-0.5">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => scrollTo(s.id)}
                  className={cn(
                    "text-left px-3 py-2 rounded-lg text-[12px] leading-snug transition-colors",
                    activeId === s.id
                      ? "bg-blue/8 text-blue font-semibold"
                      : "text-text-3 hover:text-text hover:bg-bg-2",
                  )}
                >
                  {s.title}
                </button>
              ))}
            </nav>
          </aside>

          {/* Right: content */}
          <div className="flex-1 min-w-0 max-w-2xl">
            <div className="mb-10">
              <SectionLabel className="mb-4">Legal</SectionLabel>
              <h1 className="font-display text-display-sm font-semibold text-text leading-tight mb-3">
                Terms of Service
              </h1>
              <p className="text-text-4 text-sm">Last updated: April 2026</p>
            </div>

            <div className="flex flex-col gap-10">
              {sections.map((s) => (
                <div
                  key={s.id}
                  id={s.id}
                  ref={(el) => { sectionRefs.current[s.id] = el; }}
                >
                  <h2 className="font-semibold text-text text-[16px] mb-2">{s.title}</h2>
                  <p className="text-text-3 text-sm leading-relaxed whitespace-pre-line">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
