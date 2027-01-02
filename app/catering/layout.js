import AppInfo from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "Catering App in Urdu for Pakwan Centres | HMT Catering";
const description =
  "HMT Catering is an Android app for caterers and pakwan centres: bookings calendar, per head menus and degs, ration list, bills with your logo, customer and supplier khata, and the profit of every event. 2 days free, then Rs 1,000 once.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["catering app Pakistan", "catering software Urdu", "pakwan center app", "deg ka hisab", "catering booking app", "shadi catering khata", "کیٹرنگ کا حساب", "پکوان سنٹر ایپ", "دیگوں کا حساب"],
  alternates: { canonical: "/catering" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/catering`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/catering/share.jpg", width: 1200, height: 675, alt: "HMT Catering" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/catering/share.jpg"] },
  robots: { index: true, follow: true },
};

export default function CateringLayout({ children }) {
  return (
    <>
      {children}
      <AppInfo slug="catering" />
    </>
  );
}
