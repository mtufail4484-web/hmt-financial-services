import { notFound } from "next/navigation";
import { JsonLd, breadcrumbs } from "../../components/AppInfo";
import { SITE_URL } from "../../../lib/apps";
import { POST_PAGES } from "../../../lib/testPrepPages";
import { MOST_ASKED, TOPIC_PAGES, topicFor } from "../../../lib/testPrepTopics";
import { AppBox, Counts, Crumbs, Download, LinkList, Question, link, pageMeta } from "../parts";
import TopicPage from "./TopicPage";

// This folder serves both the post pages (/test-prep/pst-past-papers) and the subject
// pages (/test-prep/pedagogy-mcqs).
export const dynamicParams = false;
export const generateStaticParams = () => [...POST_PAGES, ...TOPIC_PAGES].map((p) => ({ post: p.slug }));

const find = async (params) => {
  const { post } = await params;
  return [...POST_PAGES, ...TOPIC_PAGES].find((p) => p.slug === post);
};

// Only the SST General test is taken by KPPSC, and no real KPPSC paper of it was found (the app has two federal SST papers).
const isSst = (p) => !p.papers.length;

function words(p) {
  if (isSst(p)) return {
    title: "KPPSC SST General Syllabus and Solved MCQs in Urdu | HMT",
    h1: "SST General test preparation (KPPSC)",
    description: `KPPSC SST General syllabus with marks for each subject, and ${p.questions.length} solved practice MCQs in English literature, grammar, Urdu, pedagogy and general knowledge, explained in Urdu.`,
  };
  const y = p.years ? ` ${p.years}` : "";
  return {
    title: `ETEA ${p.code} Past Papers${y}, Solved MCQs in Urdu | HMT`,
    h1: `${p.code} past papers with solved MCQs (ETEA)`,
    description: `ETEA ${p.code} (${p.name}) test: ${p.questions.length} solved MCQs from real papers with the reason in Urdu, marks for each subject, topics to study and a list of ${p.papers.length === 1 ? "the paper" : `${p.papers.length} past papers`} in the app.`,
  };
}

export async function generateMetadata({ params }) {
  const p = await find(params);
  if (!p) return {};
  const { title, description } = p.notes ? p : words(p);
  return pageMeta(`/test-prep/${p.slug}`, title, description);
}

export default async function PostPage({ params }) {
  const p = await find(params);
  if (!p) notFound();
  if (p.notes) return <TopicPage t={p} />;
  const sst = isSst(p);
  const w = words(p);
  const others = POST_PAGES.filter((x) => x.key !== p.key);
  const asked = MOST_ASKED[p.key];
  const subjectPages = TOPIC_PAGES.filter((t) => topicFor(t, p));
  const ours = p.papers.some((x) => x.ourOptions);

  return (
    <article lang="en" dir="ltr" className="bg-[#eef3ef] text-left text-[#14251f]">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "LearningResource",
            name: w.h1,
            description: w.description,
            url: `${SITE_URL}/test-prep/${p.slug}`,
            learningResourceType: "Practice questions",
            inLanguage: ["en", "ur"],
            isAccessibleForFree: true,
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
          breadcrumbs(["HMT Test Preparation", "/test-prep"], [w.h1, `/test-prep/${p.slug}`]),
        ],
      }} />

      <header className="border-b-[14px] border-[#c98d4e] bg-[#17463b] text-white">
        <div className="mx-auto max-w-4xl px-5 py-12">
          <Crumbs here={p.code} />
          <h1 className="mt-5 text-3xl font-bold sm:text-5xl sm:leading-tight">{w.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#dcebe3]">
            {sst
              ? `${p.name}, Khyber Pakhtunkhwa. Below are the marks for each subject and ${p.questions.length} solved questions with the reason in Urdu. We have not found a real KPPSC paper for SST General, so some questions are written by us and the others come from ETEA tests for other teaching posts.`
              : `${p.name}, Khyber Pakhtunkhwa. Below are ${p.questions.length} questions from real tests with the answer and the reason in Urdu, the marks for each subject, and the ${p.papers.length === 1 ? "paper" : `${p.papers.length} papers`} you can practise in our app.`}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Download />
            <p>2 days free, then Rs 1,500 once. Works offline.</p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-5 py-12">
        <section>
          <h2 className="text-2xl font-bold">{p.code} test syllabus and marks</h2>
          <p className="mt-2 max-w-2xl leading-relaxed">
            {sst
              ? <>Based on the KPPSC syllabus for SST General dated 30 July 2025. KPPSC gives English 65 marks and general science with mathematics 10 marks; how we divide those two between topics is our own choice.</>
              : <>The test has 100 questions in 90 minutes. The shares below are from the <a href="https://etea.edu.pk/pdf/ESED_Contents.pdf" target="_blank" rel="noopener noreferrer" className={link}>ETEA contents for teaching posts</a>.{p.key === "qari" ? " ETEA gives one figure of 30 for Tajweed, Hifz and Islamiat together; we show it as two halves." : ""}</>}
            {" "}Always check the official advertisement for your own test.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse">
              <thead><tr className="border-b-2 border-[#17463b] text-left"><th className="py-2 pr-4">Subject</th><th className="py-2 pr-4">Marks</th><th className="py-2">Topics to study</th></tr></thead>
              <tbody>
                {p.subjects.map((s) => (
                  <tr key={s.name} className="border-b border-[#cddad2] align-top">
                    <th scope="row" className="py-3 pr-4 text-left font-semibold">{s.name}</th>
                    <td className="py-3 pr-4 font-bold">{s.marks}</td>
                    <td className="py-3 text-[#3f544a]">{s.topics.join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {asked && (
          <section className="mt-14">
            <h2 className="text-2xl font-bold">Topics asked most in {p.code} tests</h2>
            <p className="mt-2 max-w-2xl leading-relaxed">We sorted the {asked.read.toLocaleString("en-US")} questions that could be read in the {p.papers.length} {p.code} papers. These eight topics came up most. Start here if you have little time, but do not skip the other topics.</p>
            <Counts rows={asked.topics} />
          </section>
        )}

        <section className="mt-14">
          <h2 className="text-2xl font-bold">{sst ? "Solved practice MCQs for SST" : `Solved MCQs from ${p.code} past papers`}</h2>
          <p className="mt-2 max-w-2xl leading-relaxed">Try each question first, then open the answer. The answers and explanations are ours, not an official answer key.</p>
          <ol className="mt-2">{p.questions.map((item, i) => <Question key={item.q} item={item} n={i + 1} />)}</ol>
        </section>

        {!sst && (
          <section className="mt-14">
            <h2 className="text-2xl font-bold">{p.code} {p.papers.length === 1 ? "paper" : "papers"} in the app</h2>
            <p className="mt-2 max-w-2xl leading-relaxed">You can solve {p.papers.length === 1 ? "it" : "each one"} against the clock. Questions that could not be read clearly in the copy are left out.{ours ? " For the papers marked *, only the questions were found, so we wrote the options." : ""}</p>
            <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
              {p.papers.map((x) => (
                <li key={x.name} className="flex justify-between gap-4 border-b border-[#cddad2] py-2.5"><span>{x.name}{x.ourOptions ? " *" : ""}</span><span className="flex-none text-[#4b6056]">{x.questions} questions</span></li>
              ))}
            </ul>
          </section>
        )}

        <AppBox />

        <LinkList title="Study by subject" links={subjectPages.map((t) => [`/test-prep/${t.slug}`, t.h1])} />
        <LinkList title="Other teaching posts" links={others.map((x) => [`/test-prep/${x.slug}`, `${x.code}: ${x.name}`])} />
        <LinkList title="More help" links={[
          ["/test-prep/free-mock-test", "Free online mock test, no registration"],
          ["/test-prep/how-to-prepare", "How to prepare for an ETEA teaching test"],
          ["/merit-calculator", "ETEA and KPPSC merit calculator"],
          ["/test-prep/sources", "Where our questions come from"],
        ]} />
      </div>
    </article>
  );
}
