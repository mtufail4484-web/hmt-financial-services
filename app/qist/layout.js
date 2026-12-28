import AppInfo from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "Instalment Shop App in Urdu, Qist ka Hisab, Free | HMT Qist";
const description =
  "Download HMT Qist free: keep the accounts of an instalment shop in Urdu on your Android phone. Instalment schedules, late dues, guarantors, WhatsApp receipts and profit, offline.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["instalment shop app", "qist app", "installment management app Pakistan", "qiston ka hisab", "HMT Qist", "قسطوں کا حساب", "قسط ایپ"],
  alternates: { canonical: "/qist" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/qist`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/qist/share.png", width: 1200, height: 630, alt: "HMT Qist" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/qist/share.png"] },
  robots: { index: true, follow: true },
};

export default function QistLayout({ children }) {
  return (
    <>
      {children}
      <AppInfo slug="qist" />
    </>
  );
}
