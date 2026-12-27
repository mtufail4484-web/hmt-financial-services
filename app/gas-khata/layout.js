const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "Gas Khata | LPG Shop and Agency App in Urdu for Android (APK Download)";
const description =
  "Download Gas Khata, the Urdu app for LPG shops and agencies: gas sales by kg, full cylinders and security deposits, customer ledgers, Urdu bills, daily cash, profit and WhatsApp reminders. Training video and free trial.";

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
    images: [{ url: "/gas-khata/share.jpg", width: 1200, height: 675, alt: "گیس کھاتہ" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/gas-khata/share.jpg"] },
  robots: { index: true, follow: true },
};

export default function GasKhataLayout({ children }) {
  return children;
}
