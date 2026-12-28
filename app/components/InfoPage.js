import Link from "next/link";
import { JsonLd, breadcrumbs } from "./AppInfo";
import { SITE_URL } from "../../lib/apps";

export const link = "text-[#0b2c5f] underline underline-offset-4";

export function infoMeta(path, title, description) {
  const images = [{ url: "/hmt-logo-new.png", width: 512, height: 512, alt: "HMT Financial & Digital Services" }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: `${SITE_URL}${path}`, siteName: "HMT Financial Services & Success Academy", title, description, images },
    twitter: { card: "summary", title, description, images: ["/hmt-logo-new.png"] },
  };
}

// Plain written pages: about, privacy, terms. sections: [heading, body]
export default function InfoPage({ path, type = "WebPage", h1, lead, updated, sections, about }) {
  const url = `${SITE_URL}${path}`;
  return (
    <article lang="en" dir="ltr" className="bg-white text-left text-[#1c2733]">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": type, "@id": `${url}#webpage`, url, name: h1, description: lead, inLanguage: "en", isPartOf: { "@id": `${SITE_URL}/#website` }, ...(updated ? { dateModified: "2026-12-28" } : {}), ...(about ? { about: { "@id": about } } : {}) },
          breadcrumbs([h1, path]),
        ],
      }} />
      <div className="mx-auto max-w-3xl px-5 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-600"><Link href="/" className={link}>Home</Link> / {h1}</nav>
        <h1 className="mt-5 text-3xl font-bold text-[#0b2c5f] sm:text-5xl sm:leading-tight">{h1}</h1>
        <p className="mt-4 text-lg leading-relaxed">{lead}</p>
        {updated && <p className="mt-2 text-sm text-slate-600">Updated {updated}</p>}
        {sections.map(([h, body]) => (
          <section key={h} className="mt-10">
            <h2 className="text-2xl font-bold">{h}</h2>
            <div className="mt-3 space-y-3 text-lg leading-relaxed [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-6">{body}</div>
          </section>
        ))}
      </div>
    </article>
  );
}

export function Contact() {
  return (
    <ul>
      <li>WhatsApp and phone: <a href="https://wa.me/923422981356" target="_blank" rel="noopener noreferrer" className={link}>+92 342 2981356</a></li>
      <li>Email: <a href="mailto:m.tufail4484@gmail.com" className={link}>m.tufail4484@gmail.com</a></li>
    </ul>
  );
}
