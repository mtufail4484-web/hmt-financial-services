import Link from "next/link";
import { JsonLd, breadcrumbs } from "../components/AppInfo";
import { APPS_INFO, SITE_URL } from "../../lib/apps";

const title = "Urdu Apps for Shops, Study and Home in Pakistan | HMT Apps (Free APK Download)";
const description = `All ${APPS_INFO.length} HMT apps in one place: LPG shop, perfume shop, POS billing, milk shop, tailor, repair, instalments, committee, tuition, ETEA test preparation, Urdu writing and more. Most are free and work without internet.`;
const images = ["/hmt-logo-new.png"];

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/apps" },
  openGraph: { type: "website", url: `${SITE_URL}/apps`, siteName: "HMT Financial Services & Success Academy", title, description, images },
  twitter: { card: "summary", title, description, images },
};

const groups = [...new Set(APPS_INFO.map((a) => a.group))];

export default function AppsPage() {
  return (
    <div className="bg-[#f4f7fb] text-[#10203a]">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "ItemList", name: "HMT apps", itemListElement: APPS_INFO.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.name, url: `${SITE_URL}/${a.slug}` })) },
          breadcrumbs(["Apps", "/apps"]),
        ],
      }} />
      <header className="bg-[#0b2c5f] text-white">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <h1 className="max-w-3xl text-3xl font-bold sm:text-5xl sm:leading-tight">Urdu apps for shops, study and home</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">Made in Pakistan by HMT for people who keep their accounts in Urdu. Most of them are free, and most work without internet.</p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-4">
        {groups.map((g) => (
          <section key={g} className="mt-10">
            <h2 className="text-2xl font-bold">{g}</h2>
            <ul className="mt-3 grid gap-x-12 md:grid-cols-2">
              {APPS_INFO.filter((a) => a.group === g).map((a) => (
                <li key={a.slug} className="border-b border-[#d3deec]">
                  <Link href={`/${a.slug}`} className="group flex gap-4 py-5">
                    {a.icon
                      ? <img src={a.icon} alt="" width={56} height={56} loading="lazy" className="h-14 w-14 flex-none rounded-xl" />
                      : <span aria-hidden="true" className="grid h-14 w-14 flex-none place-items-center rounded-xl bg-[#073d27] text-base font-bold text-[#e8b94a]">HMT</span>}
                    <span>
                      <span className="block text-lg font-bold group-hover:underline">{a.name}</span>
                      <span className="block leading-relaxed text-[#43536c]">{a.line}</span>
                      <span className="mt-1 block text-sm font-semibold">{a.trial}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
