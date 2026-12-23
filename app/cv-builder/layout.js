export const metadata = {
  alternates: { canonical: "/cv-builder" },
  title: "Free Professional ATS CV & Resume Builder Online | HMT Success Academy",
  description:
    "Create modern, ATS-friendly professional resumes online for free. Designed for computer course students and job seekers in Pakistan by Muhammad Tufail.",
  keywords: [
    "Free CV builder Pakistan",
    "ATS resume generator",
    "Online CV maker Pakistan PDF",
    "HMT Success Academy CV maker",
    "Muhammad Tufail CV generator",
    "Computer course CV template",
  ],
  openGraph: {
    title: "Free ATS CV Builder Online | HMT Success Academy",
    description:
      "Generate modern, job-ready PDF resumes online with ATS formatting and custom styles.",
    url: "https://www.hmtfinancialservices.com/cv-builder",
    siteName: "HMT Financial Services & Success Academy",
    images: [
      {
        url: "https://www.hmtfinancialservices.com/hmt-logo-new.png",
        width: 800,
        height: 800,
        alt: "HMT Success Academy ATS CV Builder",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function CvBuilderLayout({ children }) {
  return <>{children}</>;
}
