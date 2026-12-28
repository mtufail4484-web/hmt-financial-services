import AppInfo, { JsonLd } from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "LPG Gas Shop App in Urdu, Cylinder ka Hisab | Gas Khata";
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

const video = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Gas Khata training in Urdu: LPG shop app from installation to daily profit",
  description: "Full Urdu training for the Gas Khata app: installation, opening stock, gas and cylinder sales, security deposits, daily closing, profit and backup.",
  thumbnailUrl: [`${SITE_URL}/gas-khata/video-cover.webp`],
  uploadDate: "2026-12-25T00:00:00+05:00",
  embedUrl: "https://www.youtube-nocookie.com/embed/MfFBHV4MSLI",
  inLanguage: "ur",
};

export default function GasKhataLayout({ children }) {
  return (
    <>
      <JsonLd data={video} />
      {children}
      <AppInfo slug="gas-khata" />
    </>
  );
}
