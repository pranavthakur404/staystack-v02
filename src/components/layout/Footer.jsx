import Link from "next/link";
import Container from "@/components/ui/Container";
import { Mail, Phone } from "lucide-react";

function Logo() {
  return (
    <Link href='/' className='flex items-center'>
      <img src='/stayStack-transparent.fe144ec2.png' alt='StayStack' className='h-8 w-auto' />
    </Link>
  );
}

function FooterLink({ href, children }) {
  return (
    <Link href={href} className='text-sm text-text-3 hover:text-text transition-colors'>
      {children}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className='bg-bg-2 border-t border-border'>
      {/* CTA Strip */}
      {/* <div className="border-b border-border bg-linear-to-r from-blue-4/30 via-bg-3/50 to-pink-3/20">
        <Container size="lg">
          <div className="py-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-display-sm font-semibold text-text">
                Ready to transform your hospitality operations?
              </h3>
              <p className="text-text-3 text-sm mt-1">
                Join forward-thinking operators who've replaced 5–7 tools with StayStack.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <Button variant="primary" href="/contact">Book a Demo</Button>
              <Button variant="ghost" href="/pricing">View Pricing</Button>
            </div>
          </div>
        </Container>
      </div> */}

      {/* Main grid */}
      <Container size='xl'>
        <div className='py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10'>
          {/* Brand */}
          <div className='flex flex-col gap-4'>
            <Logo />
            <p className='text-xs text-text-3 leading-relaxed max-w-55'>The Hospitality Growth Platform. Not just a PMS.</p>
            <div className='flex flex-col gap-1.5 text-xs text-text-3'>
              <a href='mailto:ping@encrobytes.com' className='flex items-center gap-2 hover:text-text transition-colors'>
                <Mail className='w-3.5 h-3.5 shrink-0' /> ping@encrobytes.com
              </a>
              <a href='tel:+919717990390' className='flex items-center gap-2 hover:text-text transition-colors'>
                <Phone className='w-3.5 h-3.5 shrink-0' /> +91 97179 90390
              </a>
            </div>
            <p className='text-[10px] text-text-4 mt-1'>By Encrobytes Technologies Pvt. Ltd.</p>
          </div>

          {/* Platform */}
          <div className='flex flex-col gap-3'>
            <p className='text-xs font-bold uppercase tracking-widest text-text-4'>Platform</p>
            <div className='flex flex-col gap-2'>
              <FooterLink href='/platform/pms'>PMS &amp; Front Office</FooterLink>
              <FooterLink href='/platform/channel-manager'>Channel Manager</FooterLink>
              <FooterLink href='/platform/revenue-management'>Revenue Management</FooterLink>
              <FooterLink href='/platform/booking-engine'>Booking Engine</FooterLink>
              <FooterLink href='/platform/cms'>CMS &amp; Digital Presence</FooterLink>
              <FooterLink href='/platform/guest-experience'>Guest Experience</FooterLink>
              <FooterLink href='/platform/operations'>Operations &amp; Back Office</FooterLink>
              <FooterLink href='/platform/pos'>F&amp;B POS</FooterLink>
              <FooterLink href='/platform/analytics'>Analytics &amp; BI</FooterLink>
              <FooterLink href='/platform/multi-brand'>Multi-Brand Strategy</FooterLink>
            </div>
          </div>

          {/* Solutions */}
          <div className='flex flex-col gap-3'>
            <p className='text-xs font-bold uppercase tracking-widest text-text-4'>Solutions</p>
            <div className='flex flex-col gap-2'>
              <FooterLink href='/solutions'>Solutions Overview</FooterLink>
              <FooterLink href='/solutions/hotel-groups'>Hotel Groups</FooterLink>
              <FooterLink href='/solutions/hmc'>Hospitality Management Companies</FooterLink>
              <FooterLink href='/solutions/serviced-apartments'>Serviced Apartments</FooterLink>
              <FooterLink href='/solutions/independent-hotels'>Independent Hotels</FooterLink>
              <FooterLink href='/solutions/resorts'>Resorts &amp; B&amp;Bs</FooterLink>
              <FooterLink href='/solutions/franchise'>Franchise Chains</FooterLink>
              <FooterLink href='/why-staystack'>Why StayStack</FooterLink>
            </div>
          </div>

          {/* Company */}
          <div className='flex flex-col gap-3'>
            <p className='text-xs font-bold uppercase tracking-widest text-text-4'>Company</p>
            <div className='flex flex-col gap-2'>
              {/* <FooterLink href='/about'>About</FooterLink> */}
              <FooterLink href='/pricing'>Pricing</FooterLink>
              <FooterLink href='/contact'>Book a Demo</FooterLink>
              <FooterLink href='/blog'>Blog / Resources</FooterLink>
              <FooterLink href='/privacy'>Privacy Policy</FooterLink>
              <FooterLink href='/terms'>Terms of Service</FooterLink>
            </div>
          </div>
        </div>
      </Container>

      {/* Trust badges */}
      {/* <div className='border-t border-border bg-bg py-4'>
        <Container size='xl'>
          <div className='flex flex-wrap items-center gap-x-8 gap-y-3 justify-center sm:justify-between'>
            <span className='text-[10px] font-bold text-text-4 uppercase tracking-widest shrink-0'>Security & Compliance</span>
            <div className='flex flex-wrap justify-center gap-x-7 gap-y-2'>
              {[
                { label: "PCI DSS Compliant", sub: "Payment security" },
                { label: "GDPR-Ready", sub: "Guest data privacy" },
                { label: "ISO 27001 Framework", sub: "Information security" },
                { label: "E2E Encrypted", sub: "All guest data" },
                { label: "99.9% Uptime SLA", sub: "Enterprise infra" },
                { label: "SOC2 Aligned", sub: "Security & availability" },
              ].map((b) => (
                <div key={b.label} className='flex items-center gap-1.5'>
                  <CheckCircle2 className='w-3 h-3 text-mint-accent shrink-0' />
                  <div>
                    <p className='text-[11px] font-semibold text-text-2 leading-none'>{b.label}</p>
                    <p className='text-[9px] text-text-4 mt-0.5'>{b.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div> */}

      {/* Bottom bar */}
      <div className='border-t border-border'>
        <Container size='xl'>
          <div className='py-5 flex items-center justify-center'>
            <p className='text-xs text-text-4 text-center'>© 2026 StayStack · Encrobytes Technologies Pvt. Ltd. All rights reserved.</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
