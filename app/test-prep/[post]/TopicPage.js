import Link from "next/link";
import { JsonLd, breadcrumbs } from "../../components/AppInfo";
import { SITE_URL } from "../../../lib/apps";
import { TOPIC_PAGES, postsWith } from "../../../lib/testPrepTopics";
import { AppBox, Counts, Crumbs, LinkList, Question, link } from "../parts";

export default function TopicPage({ t }) {
  const total = t.counts.reduce((n, c) => n + c.asked, 0);
  const url = `${SITE_URL}/test-prep/${t.slug}`;
  return (
    <article lang="en" dir="ltr" className="bg-[#eef3ef] text-left text-[#14251f]">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "LearningResource", name: t.h1, description: t.description, url,
            learningResourceType: ["Study notes", "Practice questions"], inLanguage: ["en", "ur"], isAccessibleForFree: true,
            about: t.name, publisher: { "@id": `${SITE_URL}/#organization` },
          },
          breadcrumbs(["HMT Test Preparation", "/test-prep"], [t.h1, `/test-prep/${t.slug}`]),
        ],
      }} />
      <header className="border-b-[14px] border-[#c98d4e] bg-[#17463b] text-white">
        <div className="mx-auto max-w-4xl px-5 py-12">
          <Crumbs here={t.name} />
          <h1 className="mt-5 text-3xl font-bold sm:text-5xl sm:leading-tight">{t.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#dcebe3]">{t.lead}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#questions" className="inline-block rounded-xl bg-[#ffd75e] px-7 py-3.5 text-lg font-bold text-[#14251f] transition hover:bg-[#ffe28a]">{`Go to the ${t.questions.length} questions`}</a>
            <a href="#notes" className={`py-2 ${link}`}>Read the notes first</a>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-5 py-12">
        <section>
          <h2 className="text-2xl font-bold">What real papers ask</h2>
          <p className="mt-2 max-w-2xl leading-relaxed">We sorted the questions from 63 past ETEA teaching papers by topic. {total.toLocaleString("en-US")} of them belong to this page. Use the counts to decide what to study first.</p>
          <Counts rows={t.counts} />
          <h3 className="mt-8 text-xl font-bold">Marks in each test</h3>
          <ul className="mt-2 flex flex-wrap gap-x-7 gap-y-1">
            {postsWith(t).map(({ post, marks }) => <li key={post.key}><Link href={`/test-prep/${post.slug}`} className={`inline-block py-1.5 ${link}`}>{post.code}</Link> <b>{marks}</b></li>)}
          </ul>
          {t.key === "psych" && <p className="mt-2 max-w-2xl">These marks are for pedagogy and educational psychology together.</p>}
        </section>

        <section id="notes" className="mt-14 scroll-mt-4">
          <h2 className="text-2xl font-bold">Short notes</h2>
          {t.notes.map((n) => (
            <div key={n.h} className="mt-7">
              <h3 className="text-xl font-bold">{n.h}</h3>
              {n.p && <p className="mt-2 max-w-2xl leading-relaxed">{n.p}</p>}
              {n.list && <ul className="mt-2 max-w-2xl list-disc space-y-1.5 pl-5 leading-relaxed">{n.list.map((x) => <li key={x}>{x}</li>)}</ul>}
              {n.rows && (
                <table className="mt-3 w-full max-w-2xl border-collapse">
                  <thead><tr className="border-b-2 border-[#17463b] text-left">{n.head.map((x) => <th key={x} className="py-2 pr-4">{x}</th>)}</tr></thead>
                  <tbody>{n.rows.map(([a, b]) => <tr key={a + b} className="border-b border-[#cddad2] align-top"><th scope="row" className="py-2.5 pr-4 text-left font-semibold">{a}</th><td className="py-2.5">{b}</td></tr>)}</tbody>
                </table>
              )}
            </div>
          ))}
        </section>

        <section id="questions" className="mt-14 scroll-mt-4">
          <h2 className="text-2xl font-bold">Solved questions with reasons</h2>
          <p className="mt-2 max-w-2xl leading-relaxed">Try each question first, then open the answer. The reason is in simple Urdu. The answers are ours, not an official answer key.</p>
          <ol className="mt-2">{t.questions.map((q, i) => <Question key={q.q} item={q} n={i + 1} />)}</ol>
        </section>

        <AppBox />
        <LinkList title="Other subjects" links={[...TOPIC_PAGES.filter((x) => x.key !== t.key).map((x) => [`/test-prep/${x.slug}`, x.h1])]} />
        <LinkList title="More help" links={[
          ["/test-prep/free-mock-test", "Free online mock test, no registration"],
          ["/test-prep/how-to-prepare", "How to prepare for an ETEA teaching test"],
          ["/test-prep/sources", "Where our questions come from"],
          ["/test-prep", "HMT Test Preparation app"],
        ]} />
      </div>
    </article>
  );
}
