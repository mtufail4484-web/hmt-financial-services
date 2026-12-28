const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "HMT Test Preparation: ETEA PST, CT, SST MCQs and Mock Tests";
const description =
  "Prepare for ETEA teaching jobs in KPK: subject-wise MCQs, pedagogy, solved questions and mock tests for PST, CT, TT, AT, SST and more. Free pages and tests online, Android app free for 2 days, then Rs 1,500.";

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
