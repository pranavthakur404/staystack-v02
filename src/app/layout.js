import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "StayStack — The Hospitality Growth Platform",
    template: "%s | StayStack",
  },
  description:
    "StayStack unifies PMS, CRS, RMS, CMS, booking engines, channel distribution, and analytics — replacing 5–7 disconnected tools with one hospitality platform.",
  keywords: [
    "hotel management software",
    "property management system",
    "PMS",
    "channel manager",
    "revenue management",
    "booking engine",
    "hospitality software",
    "hotel technology",
    "multi-brand strategy",
    "hotel PMS India",
    "hotel software India",
    "serviced apartment software",
    "hotel group management",
    "hospitality platform India",
    "all-in-one hotel software",
  ],
  authors: [{ name: "StayStack", url: "https://staystack.in" }],
  creator: "Encrobytes Technologies Pvt. Ltd.",
  publisher: "StayStack",
  metadataBase: new URL("https://staystack.in"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "StayStack",
    title: "StayStack — The Hospitality Growth Platform",
    description:
      "StayStack unifies PMS, CRS, RMS, CMS, booking engines, channel distribution, and analytics — replacing 5–7 disconnected tools with one hospitality platform.",
    url: "https://staystack.in",
  },
  twitter: {
    card: "summary_large_image",
    title: "StayStack — The Hospitality Growth Platform",
    description:
      "StayStack unifies PMS, CRS, RMS, CMS, booking engines, channel distribution, and analytics — replacing 5–7 disconnected tools with one hospitality platform.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "StayStack",
  legalName: "Encrobytes Technologies Pvt. Ltd.",
  url: "https://staystack.in",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-97179-90390",
    contactType: "sales",
    email: "ping@encrobytes.com",
    availableLanguage: "English",
    areaServed: "IN",
  },
  address: { "@type": "PostalAddress", addressCountry: "IN" },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "StayStack",
  url: "https://staystack.in",
  description:
    "StayStack unifies PMS, CRS, RMS, CMS, booking engines, channel distribution, and analytics — replacing 5–7 disconnected tools with one hospitality platform.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased bg-bg text-text">
        <Navbar />
        <main className="flex-1 pt-18">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
