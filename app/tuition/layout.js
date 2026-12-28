import AppInfo from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "Tuition and Academy App in Urdu, Fees and Attendance, Free | HMT Tuition";
const description =
  "HMT Tuition runs your tuition centre or academy from your Android phone in Urdu: monthly fees and arrears, attendance, test marks, and WhatsApp receipts and reports to parents. Offline and free.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  keywords: ["tuition centre app Pakistan", "academy management app Urdu", "tuition fee app", "student attendance app", "coaching centre software", "HMT Tuition", "ٹیوشن سنٹر ایپ", "اکیڈمی کی فیس کا حساب", "حاضری ایپ"],
  alternates: { canonical: "/tuition" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/tuition`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/tuition/share.png", width: 1200, height: 630, alt: "HMT Tuition" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/tuition/share.png"] },
  robots: { index: true, follow: true },
};

export default function TuitionLayout({ children }) {
  return (
    <>
      {children}
      <AppInfo slug="tuition" />
    </>
  );
}
