"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AiTutorWidget from "./components/AiTutorWidget";

const navLinks = [
  { href: "/free-services", label: "🎁 Free Hub" },
  { href: "/madrasa-manager", label: "🏫 School & Madrasa Software" },
  { href: "/computer-course", label: "Computer Course" },
  { href: "/mock-test", label: "Mock Tests" },
  { href: "https://library.hmtfinancialservices.com", label: "📚 Digital Library", isExternal: true },
  { href: "/tools", label: "Free Tools" },
  { href: "/verify", label: "Verify Student" },
  { href: "/portal", label: "Student Portal", featured: true },
];

const isActiveRoute = (pathname, href) => pathname === href || pathname.startsWith(`${href}/`);

export default function HeaderNav() {
  const pathname = usePathname();

  return (
    <>
      <header className="w-full bg-[#0b2c5f] text-white shadow-lg print:hidden">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Link
            href="/"
            className="flex min-w-0 items-center justify-center gap-2 text-base font-black sm:justify-start sm:text-lg"
            aria-label="HMT Services home"
          >
            <img src="/logo.webp" alt="HMT Financial and Digital Services logo" className="h-8 w-auto shrink-0" />
            <span className="truncate">HMT Services</span>
          </Link>

          <nav aria-label="Main navigation" className="grid grid-cols-2 gap-2 text-center text-[12px] font-bold sm:flex sm:items-center sm:gap-2 sm:text-sm">
            {navLinks.map((link) => {
              const active = !link.isExternal && isActiveRoute(pathname, link.href);
              const activeClass = link.featured
                ? "bg-green-500 text-white shadow-lg shadow-green-950/20"
                : "bg-white text-[#0b2c5f] shadow-sm";
              const idleClass = link.featured
                ? "bg-green-600 text-white shadow-lg shadow-green-900/20 hover:bg-green-500"
                : link.isExternal
                ? "bg-purple-600/90 text-white hover:bg-purple-500 border border-purple-400/40"
                : "bg-white/10 text-white hover:bg-white/20 sm:bg-transparent";

              if (link.isExternal) {
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`rounded-xl px-2 py-2 leading-tight transition ${idleClass} sm:px-3 font-bold`}
                  >
                    {link.label}
                  </a>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-2 py-2 leading-tight transition ${active ? activeClass : idleClass} ${link.featured ? "sm:px-4" : "sm:px-3"}`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="col-span-2 flex items-center justify-center gap-1.5 pt-1 sm:pt-0 sm:ml-1">
              <a
                href="https://youtube.com/@hmtsuccessacademy"
                target="_blank"
                rel="noreferrer"
                title="Subscribe to YouTube Channel"
                className="px-2.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-[11px] flex items-center gap-1 shadow-sm transition"
              >
                <span>▶ YouTube</span>
              </a>
              <a
                href="https://www.facebook.com/HMTSuccessAcademy"
                target="_blank"
                rel="noreferrer"
                title="Follow Facebook Page"
                className="px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] flex items-center gap-1 shadow-sm transition"
              >
                <span>📘 Facebook</span>
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* SITE-WIDE FLOATING HMT AI TUTOR WIDGET */}
      <AiTutorWidget />
    </>
  );
}
