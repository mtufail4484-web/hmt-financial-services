import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import HeaderNav from "./HeaderNav";
import SiteFooter from "./components/SiteFooter";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-jakarta" });

const SITE_URL = "https://www.hmtfinancialservices.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "HMT Success Academy & Financial Services",
  title: {
    default: "HMT Financial & Digital Services | HMT Success Academy by Muhammad Tufail",
    // every page writes its own full title, so nothing is added to it
    template: "%s",
  },
  description:
    "HMT Financial & Digital Services by Muhammad Tufail: bookkeeping, financial reports, Excel automation, ERP, websites and apps. Free computer course and mock tests by HMT Success Academy.",
  keywords: [
    "HMT Financial and Digital Services",
    "HMT Financial and Digital Solutions",
    "HMT Financial Services",
    "HMT Success Academy",
    "Muhammad Tufail",
    "Muhammad Tufail HMT",
    "Muhammad Tufail Financial Services",
    "ETEA KP Mock Test",
    "KPPSC Practice Test",
    "PPSC FPSC CSS Exam Portal",
    "Free Computer Course Pakistan",
    "HMT Student Portal",
    "Bookkeeping Services",
    "Financial Reporting",
    "Excel Automation",
    "ERP Accounting Systems",
    "Digital Business Solutions",
    "HMT Certificate Verification",
  ],
  authors: [{ name: "Muhammad Tufail", url: SITE_URL }],
  creator: "Muhammad Tufail",
  publisher: "HMT Financial Services & HMT Success Academy",
  manifest: "/manifest.json",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "HMT Financial Services & Success Academy",
    title: "HMT Financial & Digital Services | HMT Success Academy by Muhammad Tufail",
    description:
      "Official portal for HMT Financial Services & HMT Success Academy by Muhammad Tufail. Premium bookkeeping, Excel automation, ERP solutions, ETEA KPPSC mock tests & free student courses.",
    images: [
      {
        url: "/hmt-logo-new.png",
        width: 512,
        height: 512,
        alt: "HMT Financial Services & Success Academy - Muhammad Tufail",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "HMT Financial Services & HMT Success Academy | Muhammad Tufail",
    description:
      "HMT Financial Services & Success Academy by Muhammad Tufail. Bookkeeping, ERP, Excel automation, ETEA KPPSC FPSC mock tests & free computer education.",
    images: ["/hmt-logo-new.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  appleWebApp: {
    capable: true,
    title: "HMT Success Academy",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: "/hmt-logo-new.png",
    shortcut: "/hmt-logo-new.png",
    apple: "/hmt-logo-new.png",
  },
  verification: {
    google: "982W_dh6Z4IVJl5yVg82LZh_OqGq3SRzZiG1K_Tyapk",
  },
};

export const viewport = {
  themeColor: "#031735",
};

export default function RootLayout({ children }) {
  // Rich JSON-LD Structured Data Schema for Google Search Engine Indexing
  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": "HMT Financial & Digital Services",
        "alternateName": ["HMT Financial Services", "HMT Financial and Digital Services", "HMT Financial and Digital Solutions", "HMT Services"],
        "url": SITE_URL,
        "logo": `${SITE_URL}/hmt-logo-new.png`,
        "founder": {
          "@type": "Person",
          "name": "Muhammad Tufail",
          "jobTitle": "Owner & Founder"
        },
        "sameAs": [
          "https://youtube.com/@hmtsuccessacademy",
          "https://www.facebook.com/HMTSuccessAcademy",
          "https://whatsapp.com/channel/0029Vb8QglDIHphB2UZcLW3H"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "telephone": "+92-342-2981356",
          "areaServed": "PK",
          "availableLanguage": ["ur", "en"]
        },
        "description": "Accounting, bookkeeping, Excel automation, ERP help and Android apps in Urdu, from Pakistan. Parent of HMT Success Academy and maker of HMT Test Preparation."
      },
      {
        "@type": "EducationalOrganization",
        "@id": `${SITE_URL}/#academy`,
        "name": "HMT Success Academy",
        "url": `${SITE_URL}/portal`,
        "logo": `${SITE_URL}/hmt-logo-new.png`,
        "founder": {
          "@type": "Person",
          "name": "Muhammad Tufail"
        },
        "parentOrganization": {
          "@id": `${SITE_URL}/#organization`
        },
        "description": "The education side of HMT: a free computer course, practice tests for ETEA and KPPSC candidates, a student portal and certificates that can be checked online."
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        "name": "Muhammad Tufail",
        "jobTitle": "Founder & Director",
        "worksFor": {
          "@id": `${SITE_URL}/#organization`
        }
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": SITE_URL,
        "name": "HMT Financial & Digital Services",
        "alternateName": ["HMT Financial Services", "HMT Success Academy", "hmtfinancialservices.com"],
        "publisher": {
          "@id": `${SITE_URL}/#organization`
        }
      }
    ]
  };

  return (
    <html lang="en" className={`h-full antialiased ${jakarta.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;700&display=swap" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-black m-0 p-0">
        <HeaderNav />
        <main className="flex-grow">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
