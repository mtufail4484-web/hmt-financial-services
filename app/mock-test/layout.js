import "../globals.css";

const SITE_URL = "https://www.hmtfinancialservices.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "KPPSC, PPSC, FPSC, CSS and ETEA Practice Tests | HMT",
  description:
    "Short free practice tests for KPPSC, PPSC, FPSC, CSS, NTS, banking and ETEA candidates, with a timer, marks by subject and explanations. Registration with name, phone and city.",
  keywords: [
    "ETEA KP Mock Test",
    "KPPSC Mock Test",
    "PPSC Practice Test",
    "FPSC Mock Test",
    "CSS Exam Portal",
    "HMT Success Academy Mock Test",
    "Muhammad Tufail Mock Test Portal",
    "ETEA MCQs Skip Option",
    "NTS GAT Practice Test",
    "Banking Exam Preparation",
  ],
  alternates: {
    canonical: "/mock-test",
  },
  openGraph: {
    title: "KPPSC, PPSC, FPSC, CSS and ETEA Practice Tests | HMT",
    description:
      "Short free practice tests for KPPSC, PPSC, FPSC, CSS, NTS, banking and ETEA candidates, with a timer, marks by subject and explanations. Registration with name, phone and city.",
    url: `${SITE_URL}/mock-test`,
    siteName: "HMT Success Academy",
    images: [{ url: "/hmt-logo-new.png", width: 1200, height: 630, alt: "HMT Success Academy Mock Test Portal - Muhammad Tufail" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KPPSC, PPSC, FPSC, CSS and ETEA Practice Tests | HMT",
    description:
      "Short free practice tests for KPPSC, PPSC, FPSC, CSS, NTS, banking and ETEA candidates, with a timer, marks by subject and explanations. Registration with name, phone and city.",
    images: ["/hmt-logo-new.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function MockTestLayout({ children }) {
  return children;
}
