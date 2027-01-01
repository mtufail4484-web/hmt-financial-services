import AppInfo from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "Perfume & Attar Shop App in Urdu | HMT Khushboo";
const description =
  "HMT Khushboo is an Android app for attar and perfume shops: sales by tola and ml, perfume mixing with the amount to pour, bottles, discounts, bills with your logo, customer khata and profit. 2 days free, then Rs 1,500 once.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["perfume shop app", "attar shop software Pakistan", "khushboo ki dukan app", "itar ka hisab", "perfume mixing calculator", "عطر کی دکان", "خوشبو کی دکان", "پرفیوم شاپ ایپ"],
  alternates: { canonical: "/khushboo" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/khushboo`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/khushboo/share.jpg", width: 1200, height: 675, alt: "HMT Khushboo" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/khushboo/share.jpg"] },
  robots: { index: true, follow: true },
};

export default function KhushbooLayout({ children }) {
  return (
    <>
      {children}
      <AppInfo slug="khushboo" />
    </>
  );
}
