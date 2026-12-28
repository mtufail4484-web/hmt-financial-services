import Link from "next/link";
import { APPS_INFO, SITE_URL, getApp } from "../../lib/apps";

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function breadcrumbs(...trail) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", ""], ...trail].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
  };
}

// The app as Google reads it. No ratings here: we have none to show.
function schemaFor(app) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/${app.slug}#app`,
        name: app.name,
        url: `${SITE_URL}/${app.slug}`,
        description: app.english || app.line,
        applicationCategory: app.category,
        operatingSystem: app.os || "Android 7.0 and up",
        inLanguage: ["ur", "en"],
        image: `${SITE_URL}${app.share}`,
        ...(app.price === undefined ? {} : { offers: { "@type": "Offer", price: String(app.price), priceCurrency: "PKR" } }),
        ...(app.points ? { featureList: app.points } : {}),
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      breadcrumbs(["Apps", "/apps"], [app.name, `/${app.slug}`]),
    ],
  };
}

// Goes under an app's own page: a short description for people who read English or
// Roman Urdu, and links to the other apps.
export default function AppInfo({ slug }) {
  const app = getApp(slug);
  const others = APPS_INFO.filter((a) => a.slug !== slug).sort((a, b) => (b.group === app.group) - (a.group === app.group)).slice(0, 6);
  return (
    <section lang="en" dir="ltr" className="bg-white px-5 py-14 text-left text-[#1c2733] print:hidden">
      <JsonLd data={schemaFor(app)} />
      <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-10 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          {app.english && (
            <>
              <h2 className="text-2xl font-bold">{app.name} in English</h2>
              <p className="mt-3 max-w-2xl leading-relaxed">{app.english}</p>
              <ul className="mt-4 max-w-2xl list-disc space-y-1.5 pl-5 leading-relaxed">
                {app.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <p className="mt-4 font-semibold">{app.trial}. {app.os || "Android 7 or newer"}.</p>
            </>
          )}
          <h2 className={`text-xl font-bold ${app.english ? "mt-8" : ""}`}>Roman Urdu</h2>
          <p lang="ur-Latn" className="mt-2 max-w-2xl leading-relaxed">{app.roman}</p>
        </div>
        <nav aria-label="Other HMT apps">
          <h2 className="text-xl font-bold">Other HMT apps</h2>
          <ul className="mt-2 divide-y divide-slate-200">
            {others.map((a) => (
              <li key={a.slug}>
                <Link href={`/${a.slug}`} className="group block py-3">
                  <span className="font-semibold group-hover:underline">{a.name}</span>
                  <span className="block text-sm text-slate-600">{a.line}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/apps" className="mt-3 inline-block py-2 font-semibold text-[#0b2c5f] underline underline-offset-4">See all {APPS_INFO.length} apps</Link>
        </nav>
      </div>
    </section>
  );
}
