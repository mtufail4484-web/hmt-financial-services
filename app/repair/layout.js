import AppInfo from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "Mobile Repair Shop App in Urdu, Job Slips, Free | HMT Repair";
const description =
  "Download HMT Repair free: run a repair shop in Urdu on your Android phone. Job slips, price approval on WhatsApp, spare parts stock, warranty dates and technician share, offline.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["mobile repair shop app", "repair shop app Urdu", "electronics repair app Pakistan", "job card app", "HMT Repair", "موبائل مرمت ایپ", "مرمت کی پرچی"],
  alternates: { canonical: "/repair" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/repair`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/repair/share.png", width: 1200, height: 630, alt: "HMT Repair" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/repair/share.png"] },
  robots: { index: true, follow: true },
};

export default function RepairLayout({ children }) {
  return (
    <>
      {children}
      <AppInfo slug="repair" />
    </>
  );
}
