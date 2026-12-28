import AppInfo from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "Online Shop Calculator in Urdu and English, Free | HMT Calculator";
const description =
  "Free calculator for shopkeepers that keeps every number on screen. Make a bill and send it on WhatsApp, count cash, and work out profit, discount, sales tax, weight price and instalments.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["shop calculator", "online calculator Pakistan", "bill maker WhatsApp", "profit margin calculator", "discount calculator", "cash counter Pakistan notes", "HMT Calculator", "دکان کا کیلکولیٹر", "کیلکولیٹر", "منافع کا حساب"],
  alternates: { canonical: "/calculator" },
  manifest: "/calculator/manifest.json",
  icons: { icon: "/calculator/icon-192.png", apple: "/calculator/icon-192.png" },
  appleWebApp: { capable: true, title: "HMT Calculator", statusBarStyle: "default" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/calculator`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/calculator/share.png", width: 1200, height: 630, alt: "HMT Calculator" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/calculator/share.png"] },
  robots: { index: true, follow: true },
};

export default function CalculatorLayout({ children }) {
  return (
    <>
      {children}
      <AppInfo slug="calculator" />
    </>
  );
}
