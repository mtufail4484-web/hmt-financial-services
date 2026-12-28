import AppInfo from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "Milk Shop App in Urdu, Doodh ka Hisab, Free | HMT Doodh";
const description =
  "Download HMT Doodh free: run a milk shop in Urdu on your Android phone. Counter sales, home delivery, monthly WhatsApp bills, suppliers, and dahi, barfi, ghee and makhan stock, offline.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["milk shop app", "dairy shop app Pakistan", "doodh ka hisab app", "milk delivery app Urdu", "HMT Doodh", "دودھ کا حساب", "دودھ کی دکان ایپ"],
  alternates: { canonical: "/doodh" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/doodh`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/doodh/share.png", width: 1200, height: 630, alt: "HMT Doodh" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/doodh/share.png"] },
  robots: { index: true, follow: true },
};

export default function DoodhLayout({ children }) {
  return (
    <>
      {children}
      <AppInfo slug="doodh" />
    </>
  );
}
