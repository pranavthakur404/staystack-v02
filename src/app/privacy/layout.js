export const metadata = {
  title: "Privacy Policy",
  description:
    "StayStack's Privacy Policy — how Encrobytes Technologies Pvt. Ltd. collects, uses, and protects your data on the StayStack hospitality platform.",
  keywords: [
    "StayStack privacy policy",
    "Encrobytes Technologies privacy",
    "hotel software data privacy",
    "GDPR hospitality",
    "data protection hotel software",
  ],
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | StayStack",
    description:
      "StayStack's Privacy Policy — how Encrobytes Technologies Pvt. Ltd. collects, uses, and protects your data on the StayStack hospitality platform.",
    url: "https://staystack.in/privacy",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | StayStack",
    description:
      "StayStack's Privacy Policy — how Encrobytes Technologies Pvt. Ltd. collects, uses, and protects your data.",
  },
  robots: { index: true, follow: true },
};

export default function PrivacyLayout({ children }) {
  return children;
}
