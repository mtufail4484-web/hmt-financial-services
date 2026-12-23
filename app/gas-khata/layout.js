const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "Gas Khata | LPG Shop and Agency App in Urdu for Android (APK Download)";
const description =
  "Download Gas Khata, the Urdu app for LPG shops and agencies: gas sales by kg, full cylinders and security deposits, customer ledgers, daily cash, profit and WhatsApp reminders. Free trial.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["LPG shop app", "LPG agency software Pakistan", "gas cylinder app Urdu", "Gas Khata", "گیس کھاتہ", "ایل پی جی دکان", "سلنڈر کا حساب"],
  alternates: { canonical: "/gas-khata" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/gas-khata`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/gas-khata/icon.png", width: 192, height: 192, alt: "Gas Khata" }],
  },
  twitter: { card: "summary", title, description, images: ["/gas-khata/icon.png"] },
  robots: { index: true, follow: true },
};

export default function GasKhataLayout({ children }) {
  return children;
}
