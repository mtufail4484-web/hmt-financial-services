"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import AiTutorWidget from "./components/AiTutorWidget";

const navLinks = [
  { href: "/free-services", label: "🎁 Free Hub" },
  { href: "/apps", label: "📱 All HMT Apps" },
  { href: "/madrasa-manager", label: "🏫 School & Madrasa Software" },
  { href: "/urdu-writer", label: "✍️ Urdu Writer App" },
  { href: "/pos", label: "🧾 Shop POS App" },
  { href: "/doodh", label: "🥛 Milk Shop App" },
  { href: "/darzi", label: "🧵 Tailor Shop App" },
  { href: "/repair", label: "🔧 Repair Shop App" },
  { href: "/qist", label: "🧾 Instalment Shop App" },
  { href: "/ghar", label: "🏠 Home Register App" },
  { href: "/tuition", label: "📒 Tuition & Academy App" },
  { href: "/committee", label: "🤝 Committee App" },
  { href: "/unzipper", label: "🗂️ ZIP Opener App" },
  { href: "/gas-khata", label: "🛢️ LPG Shop App" },
  { href: "/khushboo", label: "🌹 Perfume Shop App" },
  { href: "/catering", label: "🍲 Catering App" },
  { href: "/test-prep", label: "🎓 Teaching Test App" },
  { href: "/calculator", label: "🧮 HMT Calculator" },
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) setIsMenuOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <header className="w-full bg-[#0b2c5f] text-white shadow-lg print:hidden">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-3 py-3 sm:px-6">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2 text-base font-black sm:text-lg"
            aria-label="HMT Services home"
          >
            <img src="/logo.webp" alt="HMT Financial and Digital Services logo" className="h-8 w-auto shrink-0" />
            <span className="truncate">HMT Services</span>
          </Link>

          <nav aria-label="Main navigation" className="flex shrink-0 items-center gap-2">
            <Link
              href="/portal"
              prefetch={false} // the portal brings Firebase with it, too heavy for every page
              aria-current={isActiveRoute(pathname, "/portal") ? "page" : undefined}
              className={`rounded-lg px-3 py-2 text-xs font-black transition sm:px-4 sm:text-sm ${
                isActiveRoute(pathname, "/portal")
                  ? "bg-emerald-400 text-[#06214a]"
                  : "bg-emerald-500 text-[#06214a] hover:bg-emerald-400"
              }`}
            >
              Student Portal
            </Link>

            <div className="relative" ref={menuRef}>
              <button
                type="button"
                aria-expanded={isMenuOpen}
                aria-controls="site-more-menu"
                onClick={() => setIsMenuOpen((open) => !open)}
                className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold transition hover:bg-white/20 sm:text-sm"
              >
                <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                  <circle cx="4" cy="10" r="1.6" />
                  <circle cx="10" cy="10" r="1.6" />
                  <circle cx="16" cy="10" r="1.6" />
                </svg>
                More
              </button>

              {isMenuOpen && (
                <div id="site-more-menu" className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-slate-900 shadow-xl">
                  <div className="px-3 py-2 text-[10px] font-black uppercase tracking-wide text-slate-400">Explore HMT</div>
                  <nav aria-label="More navigation" className="space-y-1">
                    {navLinks.filter((link) => !link.featured).map((link) => {
                      const className = "block rounded-lg px-3 py-2.5 text-sm font-semibold transition hover:bg-slate-100";
                      if (link.isExternal) {
                        return (
                          <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={className} onClick={() => setIsMenuOpen(false)}>
                            {link.label}
                          </a>
                        );
                      }

                      const active = isActiveRoute(pathname, link.href);
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setIsMenuOpen(false)}
                          className={`${className} ${active ? "bg-blue-50 text-blue-800" : "text-slate-700"}`}
                        >
                          {link.label}
                        </Link>
                      );
                    })}
                  </nav>
                  <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-2">
                    <a href="https://youtube.com/@hmtsuccessacademy" target="_blank" rel="noreferrer" className="rounded-lg bg-red-50 px-3 py-2 text-center text-xs font-bold text-red-700 hover:bg-red-100" onClick={() => setIsMenuOpen(false)}>
                      ▶ YouTube
                    </a>
                    <a href="https://www.facebook.com/HMTSuccessAcademy" target="_blank" rel="noreferrer" className="rounded-lg bg-blue-50 px-3 py-2 text-center text-xs font-bold text-blue-700 hover:bg-blue-100" onClick={() => setIsMenuOpen(false)}>
                      📘 Facebook
                    </a>
                  </div>
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* SITE-WIDE FLOATING HMT AI TUTOR WIDGET */}
      <AiTutorWidget />
    </>
  );
}
