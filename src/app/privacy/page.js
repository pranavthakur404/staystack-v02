"use client";

import { useState, useEffect, useRef } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

const sections = [
  {
    id: "who-we-are",
    title: "1. Who We Are",
    body: `StayStack is a product of Encrobytes Technologies Pvt. Ltd., a company incorporated in India. When we refer to "StayStack", "we", "our", or "us" in this policy, we mean Encrobytes Technologies Pvt. Ltd. and the StayStack platform.`,
  },
  {
    id: "data-collected",
    title: "2. What Data We Collect",
    body: `We collect information you provide directly to us, including:\n• Account registration details (name, email, phone, company name)\n• Property and operational data entered into the platform\n• Guest information processed through the platform on behalf of our customers\n• Payment and billing information (processed through PCI-compliant providers)\n• Usage data, logs, and analytics to improve the platform\n• Communications you send us (demo requests, support tickets)`,
  },
  {
    id: "how-we-use",
    title: "3. How We Use Your Data",
    body: `We use collected data to:\n• Provide, operate, and improve the StayStack platform\n• Process transactions and send related information\n• Respond to enquiries and provide customer support\n• Send operational communications (updates, security alerts)\n• Comply with legal obligations\nWe do not sell your personal data to third parties.`,
  },
  {
    id: "data-storage",
    title: "4. Data Storage & Security",
    body: `StayStack implements end-to-end encryption for data at rest and in transit — an industry-first standard in hospitality software. We use role-based access control (RBAC), two-factor authentication (2FA), and regular security audits to protect your data. Your data is hosted on secure cloud infrastructure with 99.9% uptime SLA.`,
  },
  {
    id: "guest-data",
    title: "5. Guest Data & Data Processing",
    body: `StayStack acts as a data processor for guest data entered by our hotel operator customers (the data controllers). We process guest data strictly on the instructions of our customers and do not use it for any independent purpose. Our Data Processing Agreement (DPA) is available on request.`,
  },
  {
    id: "cookies",
    title: "6. Cookies",
    body: `Our website uses essential cookies required for authentication and session management, and optional analytics cookies to understand how visitors use our site. You can manage cookie preferences through your browser settings. We do not use third-party advertising cookies.`,
  },
  {
    id: "data-retention",
    title: "7. Data Retention",
    body: `We retain account data for as long as your subscription is active, plus a 90-day grace period following cancellation. You may request deletion of your data at any time by contacting us at ping@encrobytes.com. Some data may be retained for longer where required by law.`,
  },
  {
    id: "your-rights",
    title: "8. Your Rights",
    body: `Subject to applicable law, you have the right to access, correct, or delete personal data we hold about you. You may also object to or restrict certain processing. To exercise these rights, contact us at ping@encrobytes.com. We will respond within 30 days.`,
  },
  {
    id: "third-party",
    title: "9. Third-Party Integrations",
    body: `StayStack integrates with third-party services including OTAs, payment gateways, and accounting software. When you use these integrations, the third party's own privacy policy applies to data shared with them. We are not responsible for third-party data practices.`,
  },
  {
    id: "changes",
    title: "10. Changes to This Policy",
    body: `We may update this Privacy Policy from time to time. We will notify you of significant changes via email or an in-app notice. The date of the most recent revision appears at the top of this page. Continued use of the platform after changes constitutes acceptance.`,
  },
  {
    id: "contact",
    title: "11. Contact Us",
    body: `For privacy-related enquiries:\nEncrobytes Technologies Pvt. Ltd.\nEmail: ping@encrobytes.com\nPhone: +91 97179 90390`,
  },
];

export default function PrivacyPage() {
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
                Privacy Policy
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
