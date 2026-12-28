import AppInfo from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "Committee App in Urdu (BC, Kameti) with Draw, Free | HMT Committee";
const description =
  "Download HMT Committee free: run your committee (BC, kameti) in Urdu on your Android phone. Track instalments, draw a name, record payouts and send WhatsApp receipts, offline.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["committee app Pakistan", "BC committee app", "kameti app Urdu", "committee draw app", "committee hisab app", "HMT Committee", "کمیٹی ایپ", "کمیٹی کا حساب", "کمیٹی قرعہ اندازی"],
  alternates: { canonical: "/committee" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/committee`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/committee/share.png", width: 1200, height: 630, alt: "HMT Committee" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/committee/share.png"] },
  robots: { index: true, follow: true },
};

export default function CommitteeLayout({ children }) {
  return (
    <>
      {children}
      <AppInfo slug="committee" />
    </>
  );
}
