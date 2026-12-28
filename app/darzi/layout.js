import AppInfo from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "Tailor Shop App in Urdu, Naap and Orders, Free | HMT Darzi";
const description =
  "Download HMT Darzi free: run a tailor shop in Urdu on your Android phone. Save measurements, plan delivery dates, track workers and send WhatsApp slips, offline.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["tailor app Urdu", "tailor shop app Pakistan", "darzi app", "naap app", "measurement book app", "HMT Darzi", "درزی ایپ", "ناپ کی کاپی"],
  alternates: { canonical: "/darzi" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/darzi`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/darzi/share.png", width: 1200, height: 630, alt: "HMT Darzi" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/darzi/share.png"] },
  robots: { index: true, follow: true },
};

export default function DarziLayout({ children }) {
  return (
    <>
      {children}
      <AppInfo slug="darzi" />
    </>
  );
}
