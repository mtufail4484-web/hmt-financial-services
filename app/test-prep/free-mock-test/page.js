import { JsonLd, breadcrumbs } from "../../components/AppInfo";
import { SITE_URL } from "../../../lib/apps";
import { POST_PAGES } from "../../../lib/testPrepPages";
import { TOPIC_PAGES } from "../../../lib/testPrepTopics";
import { AppBox, Crumbs, LinkList, pageMeta } from "../parts";
import MockTest from "./MockTest";

const path = "/test-prep/free-mock-test";
const h1 = "Free ETEA mock test online";
const description = "Free online ETEA mock test for PST, CT, TT, AT, PET, DM and other teaching posts: 20 questions in 18 minutes, marks for each subject and the reason for every answer in Urdu. No registration.";

export const metadata = pageMeta(path, "Free ETEA Mock Test Online: PST, CT, TT, AT, PET | HMT", description, "website");

// All questions already shown on our free pages, once each.
const all = [...new Map([...POST_PAGES, ...TOPIC_PAGES].flatMap((p) => p.questions).map((q) => [q.q, q])).values()];

export default function FreeMockTest() {
  const posts = POST_PAGES.map((p) => ({ code: p.code, name: p.name, slug: p.slug, subjects: p.subjects.map(({ name, marks }) => ({ name, marks })) }));
  return (
    <article lang="en" dir="ltr" className="bg-[#eef3ef] text-left text-[#14251f]">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Quiz", name: h1, description, url: `${SITE_URL}${path}`, inLanguage: ["en", "ur"], isAccessibleForFree: true, educationalUse: "Practice test", publisher: { "@id": `${SITE_URL}/#organization` } },
          breadcrumbs(["HMT Test Preparation", "/test-prep"], [h1, path]),
        ],
      }} />
      <header className="border-b-[14px] border-[#c98d4e] bg-[#17463b] text-white">
        <div className="mx-auto max-w-4xl px-5 py-10">
          <Crumbs here="Free mock test" />
          <h1 className="mt-5 text-3xl font-bold sm:text-5xl sm:leading-tight">{h1}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#dcebe3]">Choose your post and solve 20 questions in 18 minutes, the same speed as the real test of 100 questions in 90 minutes. No registration, and nothing is sent to us.</p>
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-5 py-10">
        <MockTest posts={posts} questions={all} />
        <section className="mt-14">
          <h2 className="text-2xl font-bold">How this test is made</h2>
          <p className="mt-2 max-w-2xl leading-relaxed">Each subject gets its share of the 20 questions, following the marks of the real test. The questions are drawn from the {all.length} solved questions on our free pages. Most come from real ETEA papers and the rest are practice questions written by us; the source is shown with each answer. If you take the test several times, questions will repeat, most of all in Arabic, Tajweed, drawing and physical education.</p>
          <p className="mt-3 max-w-2xl leading-relaxed">Your score shows how you did on these 20 questions. It does not predict the result of the real test.</p>
        </section>
        <AppBox />
        <LinkList title="Study before you try again" links={[...TOPIC_PAGES.map((t) => [`/test-prep/${t.slug}`, t.h1]), ["/test-prep/how-to-prepare", "How to prepare for an ETEA teaching test"]]} />
      </div>
    </article>
  );
}
