export const metadata = {
  title: "Terms of Service",
  description:
    "StayStack Terms of Service — the legal agreement between you and Encrobytes Technologies Pvt. Ltd. governing use of the StayStack hospitality platform.",
  keywords: [
    "StayStack terms of service",
    "Encrobytes Technologies terms",
    "hotel software terms",
    "StayStack legal",
    "hospitality platform agreement",
  ],
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service | StayStack",
    description:
      "StayStack Terms of Service — the legal agreement governing use of the StayStack hospitality platform.",
    url: "https://staystack.in/terms",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Terms of Service | StayStack",
    description:
      "StayStack Terms of Service — the legal agreement governing use of the StayStack hospitality platform.",
  },
  robots: { index: true, follow: true },
};

export default function TermsLayout({ children }) {
  return children;
}
