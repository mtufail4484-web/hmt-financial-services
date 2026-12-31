import Link from "next/link";
import { JsonLd, breadcrumbs } from "../components/AppInfo";
import { SITE_URL } from "../../lib/apps";
import { Text } from "./text";

// Pieces shared by all English pages under /test-prep.
const APK = "/test-prep/HMT-Test-Preparation.apk";
export const link = "underline underline-offset-4";

export function pageMeta(path, title, description, type = "article") {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type, url: `${SITE_URL}${path}`, siteName: "HMT Financial Services & Success Academy", title, description, images: [{ url: "/test-prep/share.jpg", width: 1200, height: 675, alt: "HMT Test Preparation" }] },
    twitter: { card: "summary_large_image", title, description, images: ["/test-prep/share.jpg"] },
  };
}

export function Download() {
  return (
    <a href={APK} download="HMT-Test-Preparation.apk" className="inline-block rounded-xl bg-[#ffd75e] px-7 py-3.5 text-lg font-bold text-[#14251f] transition hover:bg-[#ffe28a]">Download the Android app</a>
  );
}

export function Question({ item, n }) {
  return (
    <li className="border-b border-[#cddad2] py-6">
      <h3 className="flex gap-3 text-lg font-semibold">
        <span className="flex-none text-[#8a5a24]">{n}.</span>
        <Text className="flex-1">{item.q}</Text>
      </h3>
      <ol className="mt-3 grid gap-x-8 gap-y-1.5 pl-8 sm:grid-cols-2">
        {item.options.map((o, i) => (
          <li key={o} className="flex items-baseline gap-2"><span className="text-[#4b6056]">{"ABCD"[i]}.</span><Text className="!text-left">{o}</Text></li>
        ))}
      </ol>
      <details className="mt-3 pl-8">
        <summary className="w-fit cursor-pointer py-1 font-semibold text-[#17463b] underline underline-offset-4">Show answer</summary>
        <div className="mt-2 rounded-xl bg-[#dcebe3] p-4">
          <p className="flex items-baseline gap-2 font-bold"><span>{"ABCD"[item.answer]}.</span><Text className="!text-left">{item.options[item.answer]}</Text></p>
          {item.note.map((line) => <Text key={line} as="p" className="mt-1">{line}</Text>)}
        </div>
      </details>
      <p className="mt-2 pl-8 text-sm text-[#4b6056]">{item.from.length ? `Asked in: ${item.from.join("; ")}` : "Practice question written by HMT"}</p>
    </li>
  );
}

export function Crumbs({ here }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-[#dcebe3]">
      <Link href="/" className={link}>Home</Link> / <Link href="/test-prep" className={link}>HMT Test Preparation</Link> / {here}
    </nav>
  );
}

export function AppBox() {
  return (
    <section className="mt-14 rounded-2xl bg-[#17463b] p-7 text-white">
      <h2 className="text-2xl font-bold">Practise every day in the app</h2>
      <p className="mt-2 max-w-2xl leading-relaxed text-[#dcebe3]">Lessons from zero, maths step by step, and the reason for every answer in Urdu. The app keeps your wrong answers and asks them again.</p>
      <div className="mt-5 flex flex-wrap items-center gap-5"><Download /><Link href="/test-prep" className="py-2 underline underline-offset-4">See how the app works</Link></div>
      <p className="mt-3">2 days free, then Rs 1,000 once for one Android phone, or Rs 1,500 for two phones together.</p>
      <p className="mt-4 text-sm text-[#dcebe3]">This app is made by HMT. It is not connected with ETEA, KPPSC or any government department.</p>
    </section>
  );
}

export function LinkList({ title, links }) {
  return (
    <nav aria-label={title} className="mt-14">
      <h2 className="text-2xl font-bold">{title}</h2>
      <ul className="mt-3 grid gap-x-10 sm:grid-cols-2">
        {links.map(([href, label]) => <li key={href} className="border-b border-[#cddad2]"><Link href={href} className="block py-3 hover:underline">{label}</Link></li>)}
      </ul>
    </nav>
  );
}

export function Counts({ rows, name = "Topic" }) {
  const max = Math.max(...rows.map((r) => r.asked));
  return (
    <table className="mt-4 w-full max-w-2xl border-collapse">
      <thead><tr className="border-b-2 border-[#17463b] text-left"><th className="py-2 pr-4">{name}</th><th className="py-2">Questions</th></tr></thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.name} className="border-b border-[#cddad2]">
            <th scope="row" className="w-1/2 py-2.5 pr-4 text-left font-normal">{r.name}</th>
            <td className="py-2.5"><span className="flex items-center gap-3"><b className="w-9 flex-none">{r.asked}</b><span aria-hidden="true" className="h-2.5 flex-1"><span className="block h-full rounded-full bg-[#c98d4e]" style={{ width: `${(r.asked / max) * 100}%` }} /></span></span></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// A written page (guide, sources). sections: [{ h, id?, body }]
export function GuidePage({ path, here, h1, lead, sections, published, updated, children, more }) {
  const url = `${SITE_URL}${path}`;
  const day = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <article lang="en" dir="ltr" className="bg-[#eef3ef] text-left text-[#14251f]">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article", "@id": `${url}#article`, headline: h1, description: lead, url, mainEntityOfPage: url,
            image: `${SITE_URL}/test-prep/share.jpg`, datePublished: published, dateModified: updated || published, inLanguage: "en",
            author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Muhammad Tufail", url: `${SITE_URL}/about` },
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
          breadcrumbs(["HMT Test Preparation", "/test-prep"], [here, path]),
        ],
      }} />
      <header className="border-b-[14px] border-[#c98d4e] bg-[#17463b] text-white">
        <div className="mx-auto max-w-3xl px-5 py-12">
          <Crumbs here={here} />
          <h1 className="mt-5 text-3xl font-bold sm:text-5xl sm:leading-tight">{h1}</h1>
          <p className="mt-4 text-lg leading-relaxed text-[#dcebe3]">{lead}</p>
          <p className="mt-4 text-sm text-[#dcebe3]">By <Link href="/about" className={link}>Muhammad Tufail</Link>, HMT. Updated {day(updated || published)}.</p>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-5 py-12">
        {sections.map((s, i) => (
          <section key={s.h} id={s.id} className={`scroll-mt-4 ${i ? "mt-12" : ""}`}>
            <h2 className="text-2xl font-bold">{s.h}</h2>
            <div className="mt-3 space-y-4 text-lg leading-relaxed [&_li]:mt-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6">{s.body}</div>
          </section>
        ))}
        {children}
        <AppBox />
        {more && <LinkList title="Read next" links={more} />}
      </div>
    </article>
  );
}
