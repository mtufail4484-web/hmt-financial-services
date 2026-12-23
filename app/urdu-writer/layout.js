const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "HMT Urdu Writer | Free Urdu Writing App and PDF Reader for Android (APK Download)";
const description =
  "Download HMT Urdu Writer for Android, free. Write Urdu in Nastaleeq with a built-in Urdu keyboard, ready-made CV, application and question paper formats, save as PDF or Word, open and make Excel sheets, set to-do alarms, turn photos into Urdu text, and read every PDF on your phone.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["Urdu writing app", "Urdu Writer APK", "Jameel Noori Nastaleeq app", "Urdu typing Android", "Urdu PDF maker", "Urdu CV format", "PDF reader Urdu", "اردو لکھنے کی ایپ", "اردو رائٹر", "سوالیہ پرچہ", "Excel app Urdu", "Urdu result sheet", "Urdu to do list", "HMT Urdu Writer"],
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

const schema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "HMT Urdu Writer",
  operatingSystem: "Android 7.0+",
  applicationCategory: "BusinessApplication",
  softwareVersion: "2.7",
  downloadUrl: `${SITE_URL}/urdu-writer/HMT-Urdu-Writer.apk`,
  offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export default function UrduWriterLayout({ children }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {children}
    </>
  );
}
