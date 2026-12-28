import AppInfo from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "Free POS App for Shops in Urdu, Billing and Udhaar Khata | HMT POS";
const description =
  "Download HMT POS free: make bills, scan barcodes, track stock, write udhaar and see daily profit on your Android phone. For kiryana, clothes, mobile and medical shops, in Urdu and English, offline.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["free POS app Pakistan", "shop billing app Urdu", "kiryana store app", "medical store software", "mobile shop POS", "udhaar khata app", "HMT POS", "دکان کا حساب", "اُدھار کھاتہ ایپ"],
  alternates: { canonical: "/pos" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/pos`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/pos/share.png", width: 1200, height: 630, alt: "HMT POS" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/pos/share.png"] },
  robots: { index: true, follow: true },
};

export default function PosLayout({ children }) {
  return (
    <>
      {children}
      <AppInfo slug="pos" />
    </>
  );
}
