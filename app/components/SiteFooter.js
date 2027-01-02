"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const SUPPORT = "https://wa.me/923422981356?text=" + encodeURIComponent("Assalam o Alaikum! I use your free apps and want to support HMT.");

const groups = [
  { title: "Apps and software", links: [
    ["/apps", "All HMT apps"],
    ["/urdu-writer", "HMT Urdu Writer"],
    ["/madrasa-manager", "School & Madrasa Manager"],
    ["/pos", "HMT POS for shops"],
    ["/doodh", "HMT Doodh"],
    ["/darzi", "HMT Darzi"],
    ["/repair", "HMT Repair"],
    ["/qist", "HMT Qist"],
    ["/ghar", "HMT Ghar"],
    ["/tuition", "HMT Tuition for academies"],
    ["/committee", "HMT Committee"],
    ["/unzipper", "HMT Unzipper"],
    ["/gas-khata", "Gas Khata for LPG shops"],
    ["/khushboo", "HMT Khushboo for perfume shops"],
    ["/catering", "HMT Catering for caterers"],
    ["/test-prep", "HMT Test Preparation"],
    ["/calculator", "HMT Calculator"],
  ] },
  { title: "Free tools", links: [
    ["/cv-builder", "CV builder"],
    ["/document-editor", "Document editor and PDF"],
    ["/merit-calculator", "ETEA & KPPSC merit calculator"],
    ["/tools", "All student tools"],
  ] },
  { title: "Learn and practise", links: [
    ["/computer-course", "Free computer course"],
    ["/test-prep/free-mock-test", "Free ETEA mock test"],
    ["/test-prep/how-to-prepare", "How to prepare for ETEA tests"],
    ["/mock-test", "Mock tests, other exams"],
    ["/daily-quiz", "Daily quiz"],
    ["/computer-course/cv-template", "CV template for Word"],
  ] },
  { title: "Students and HMT", links: [
    ["/portal", "Student portal"],
    ["/verify", "Verify a certificate"],
    ["/rollno-slips", "Roll number slips"],
    ["/free-services", "Free services"],
    ["/about", "About HMT"],
    ["/privacy", "Privacy policy"],
    ["/terms", "Terms of use"],
  ] },
];

// These screens work like apps and need the full height
const fullScreen = ["/portal", "/mock-test", "/document-editor"];

export default function SiteFooter() {
  const pathname = usePathname() || "/";
  if (fullScreen.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;

  return (
    <footer dir="ltr" className="bg-[#071739] px-6 pb-24 pt-12 text-slate-300">
      <div className="mx-auto max-w-6xl">
        <nav aria-label="All pages" className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="text-sm font-bold text-yellow-300">{g.title}</h2>
              <ul className="mt-2">
                {g.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="inline-block py-2 text-sm hover:text-white hover:underline">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm">
          <p>Most of our apps are free. If one of them helps you, you can support the work with any amount you like.</p>
          <a href={SUPPORT} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-yellow-300/70 px-5 py-2.5 font-bold text-yellow-300 transition hover:bg-yellow-300 hover:text-[#071739]">Support us on WhatsApp</a>
        </div>
        <p className="mt-6 text-sm text-slate-400">
          © 2026 <Link href="/" className="hover:text-white">HMT Financial &amp; Digital Services</Link>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
