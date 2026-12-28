import AppInfo from "../components/AppInfo";

const SITE_URL = "https://www.hmtfinancialservices.com";

const title = "School and Madrasa Management Software in Urdu | HMT Manager";
const description =
  "Complete offline software for madrasas and schools in Pakistan: admissions, attendance, Hifz record, exams and result cards, Paper Maker for Wifaq and board exam papers, fees and old dues, salaries, campuses, transport, hostel and library. Urdu and English. 5-day free trial.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "Madrasa Management Software",
    "School Management Software Pakistan",
    "Madrasa software Urdu",
    "Hifz record software",
    "Exam paper maker",
    "Wifaq paper maker",
    "Paper generator Punjab Board",
    "پرچہ ساز",
    "School fee software",
    "HMT School & Madrasa Manager",
    "HMT Madrasa Manager",
    "مدرسہ سافٹ ویئر",
    "اسکول مینجمنٹ سافٹ ویئر",
  ],
  alternates: { canonical: "/madrasa-manager" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/madrasa-manager`,
    siteName: "HMT Financial Services & Success Academy",
    title,
    description,
    images: [{ url: "/madrasa-manager/HMT-post-2.png", width: 1080, height: 1350, alt: "HMT School & Madrasa Manager — one app for the whole institution" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/madrasa-manager/HMT-post-2.png"],
  },
  robots: { index: true, follow: true },
};

export default function MadrasaManagerLayout({ children }) {
  return (
    <>
      {children}
      <AppInfo slug="madrasa-manager" />
    </>
  );
}
