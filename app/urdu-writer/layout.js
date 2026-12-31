import AppInfo from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "Urdu Writing App for Android, PDF and Word, Free | HMT Urdu Writer";
const description =
  "Download HMT Urdu Writer for Android, free. Write Urdu in Nastaleeq with a built-in Urdu keyboard, ready-made CV, application and question paper formats, save as PDF or Word, edit and sign PDF files, make Urdu book covers and certificates, use Excel sheets and to-do alarms, and turn photos into Urdu text.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["Urdu writing app", "Urdu Writer APK", "Jameel Noori Nastaleeq app", "Urdu typing Android", "Urdu PDF maker", "Urdu CV format", "PDF reader Urdu", "اردو لکھنے کی ایپ", "اردو رائٹر", "سوالیہ پرچہ", "Excel app Urdu", "Urdu result sheet", "Urdu to do list", "PDF editor Urdu", "Urdu book cover maker", "کتاب کا سرورق", "سند ڈیزائن", "HMT Urdu Writer"],
  alternates: { canonical: "/urdu-writer" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/urdu-writer`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/urdu-writer/share.png", width: 1200, height: 630, alt: "HMT Urdu Writer, free Urdu app for Android" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/urdu-writer/share.png"] },
  robots: { index: true, follow: true },
};

export default function UrduWriterLayout({ children }) {
  return (
    <>
      {children}
      <AppInfo slug="urdu-writer" />
    </>
  );
}
