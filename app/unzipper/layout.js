import AppInfo from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "ZIP File Opener App for Android, Free | HMT Unzipper";
const description =
  "Download HMT Unzipper free: open ZIP files on your Android phone, see what is inside, extract only the files you need and open password ZIPs. In Urdu and English, no ads, works offline.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["zip file opener", "unzip app Android", "zip extractor APK", "open zip file on mobile", "HMT Unzipper", "زپ فائل کھولنے کی ایپ", "zip file kaise khole"],
  alternates: { canonical: "/unzipper" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/unzipper`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/unzipper/share.png", width: 1200, height: 630, alt: "HMT Unzipper" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/unzipper/share.png"] },
  robots: { index: true, follow: true },
};

export default function UnzipperLayout({ children }) {
  return (
    <>
      {children}
      <AppInfo slug="unzipper" />
    </>
  );
}
