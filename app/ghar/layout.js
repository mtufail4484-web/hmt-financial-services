import AppInfo from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "Home Expense App in Urdu, Ghar ka Hisab, Free | HMT Ghar";
const description =
  "Download HMT Ghar free: a daily home register in Urdu for your Android phone. Milk and newspaper missed days, maid attendance, expenses, electricity units and udhaar, offline.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["home expense app Urdu", "ghar ka hisab app", "milk calendar app", "maid attendance app", "electricity unit app Pakistan", "HMT Ghar", "گھر کا حساب", "گھریلو خرچ ایپ"],
  alternates: { canonical: "/ghar" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/ghar`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/ghar/share.png", width: 1200, height: 630, alt: "HMT Ghar" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/ghar/share.png"] },
  robots: { index: true, follow: true },
};

export default function GharLayout({ children }) {
  return (
    <>
      {children}
      <AppInfo slug="ghar" />
    </>
  );
}
