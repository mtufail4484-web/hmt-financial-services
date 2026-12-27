const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "HMT Test Preparation | ETEA Teaching Test App for PST, CT, TT, AT, PET, DM (APK Download)";
const description =
  "Android app for KP teaching tests: PST, CT, TT, AT, Qari, PET, DM, CT-IT and SST. Questions from 63 past papers, Urdu explanations, lessons from zero and maths step by step. Works offline. 2 days free, then Rs 1,500.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["ETEA teaching test app", "PST test preparation", "CT test preparation", "ETEA past papers", "TT AT PET DM test", "SST KPPSC preparation", "پی ایس ٹی ٹیسٹ کی تیاری", "ایٹا ٹیسٹ"],
  alternates: { canonical: "/test-prep" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/test-prep`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/test-prep/share.jpg", width: 1200, height: 675, alt: "HMT Test Preparation" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/test-prep/share.jpg"] },
  robots: { index: true, follow: true },
};

export default function TestPrepLayout({ children }) {
  return children;
}
