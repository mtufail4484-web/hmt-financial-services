import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd, breadcrumbs } from "../../../components/AppInfo";
import { SITE_URL } from "../../../../lib/apps";
import { VIDEOS } from "../../../../lib/testPrepVideos";
import { AppBox, Crumbs, LinkList, link, pageMeta } from "../../parts";
import { Text } from "../../text";
import Player from "./Player";

export const dynamicParams = false;
export const generateStaticParams = () => VIDEOS.map((v) => ({ slug: v.slug }));

const find = async (params) => {
  const { slug } = await params;
  return VIDEOS.find((v) => v.slug === slug);
};

export async function generateMetadata({ params }) {
  const v = await find(params);
  if (!v) return {};
  const meta = pageMeta(`/test-prep/videos/${v.slug}`, v.title, v.description, "video.other");
  const images = [{ url: v.cover, width: 1280, height: 720, alt: v.h1 }];
  return { ...meta, openGraph: { ...meta.openGraph, images }, twitter: { ...meta.twitter, images: [v.cover] } };
}

export default async function VideoPage({ params }) {
  const v = await find(params);
  if (!v) notFound();
  const path = `/test-prep/videos/${v.slug}`;
  const url = `${SITE_URL}${path}`;
  const parts = v.chapters.map(([start, name], i) => {
    const end = v.chapters[i + 1]?.[0] ?? v.seconds;
    return { start, end, name, lines: v.transcript.filter(([t]) => t >= start - 0.5 && t < end - 0.5).map(([, line]) => line) };
  });

  return (
    <article lang="en" dir="ltr" className="bg-[#eef3ef] text-left text-[#14251f]">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "VideoObject", "@id": `${url}#video`, name: v.h1, description: v.description, url,
            thumbnailUrl: `${SITE_URL}${v.cover}`, uploadDate: `${v.date}T00:00:00+05:00`, duration: `PT${Math.floor(v.seconds / 60)}M${v.seconds % 60}S`,
            embedUrl: `https://www.youtube.com/embed/${v.id}`, sameAs: `https://www.youtube.com/watch?v=${v.id}`, inLanguage: "ur",
            transcript: v.transcript.map(([, line]) => line).join(" "),
            publisher: { "@id": `${SITE_URL}/#organization` },
            hasPart: parts.map((p) => ({ "@type": "Clip", name: p.name, startOffset: p.start, endOffset: p.end, url: `${url}?t=${p.start}` })),
          },
          breadcrumbs(["HMT Test Preparation", "/test-prep"], [v.here, path]),
        ],
      }} />
      <header className="bg-[#17463b] text-white">
        <div className="mx-auto max-w-4xl px-5 pb-8 pt-10">
          <Crumbs here={v.here} />
          <h1 className="mt-4 text-2xl font-bold sm:text-4xl sm:leading-tight">{v.h1}</h1>
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-5 pb-12 pt-6">
        <Player id={v.id} title={v.h1} chapters={v.chapters} />
        <p className="mt-8 max-w-2xl text-lg leading-relaxed">{v.description}</p>
        {v.note && <p className="mt-3 max-w-2xl leading-relaxed">{v.note}</p>}
        <p className="mt-3"><a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer" className={link}>Watch or comment on YouTube</a></p>

        {v.questions && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold">The questions in the video</h2>
            <ol className="mt-2">
              {v.questions.map(([q, a, why], i) => (
                <li key={q} className="border-b border-[#cddad2] py-5">
                  <h3 className="text-lg font-semibold">{i + 1}. {q}</h3>
                  {a && <p className="mt-2"><b>Answer: {a}</b></p>}
                  <p className="mt-1 leading-relaxed">{why}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="mt-12">
          <h2 className="text-2xl font-bold">What is said in the video, in Urdu</h2>
          {parts.map((p) => (
            <div key={p.start} className="mt-6">
              <h3 className="text-lg font-bold">{p.name}</h3>
              <Text as="p" className="mt-1 text-lg">{p.lines.join(" ")}</Text>
            </div>
          ))}
        </section>

        <AppBox />
        <LinkList title="Practise now" links={[
          ...VIDEOS.filter((x) => x.slug !== v.slug).map((x) => [`/test-prep/videos/${x.slug}`, `Video: ${x.h1}`]),
          ["/test-prep/free-mock-test", "Free online mock test, no registration"],
          ["/test-prep/pst-past-papers", "PST past papers with solved MCQs"],
          ["/test-prep/ct-past-papers", "CT past papers with solved MCQs"],
          ["/test-prep/how-to-prepare", "How to prepare for an ETEA teaching test"],
        ]} />
        <p className="mt-6"><Link href="/test-prep" className={link}>All posts and subjects</Link></p>
      </div>
    </article>
  );
}
