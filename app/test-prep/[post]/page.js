import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd, breadcrumbs } from "../../components/AppInfo";
import { SITE_URL } from "../../../lib/apps";
import { POST_PAGES } from "../../../lib/testPrepPages";

const APK = "/test-prep/HMT-Test-Preparation.apk";
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };
const isUrdu = (s) => /[\u0600-\u06ff]/.test(s);

export const dynamicParams = false;
export const generateStaticParams = () => POST_PAGES.map((p) => ({ post: p.slug }));

const find = async (params) => {
  const { post } = await params;
  return POST_PAGES.find((p) => p.slug === post);
};

// Only the SST General test is taken by KPPSC, and no real paper of it was found.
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
  const { title, description } = words(p);
  const url = `/test-prep/${p.slug}`;
  const images = [{ url: "/test-prep/share.jpg", width: 1200, height: 675, alt: "HMT Test Preparation" }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", url: `${SITE_URL}${url}`, siteName: "HMT Financial Services & Success Academy", title, description, images },
    twitter: { card: "summary_large_image", title, description, images: ["/test-prep/share.jpg"] },
  };
}

function Text({ children, className = "", as: Tag = "span" }) {
  return isUrdu(children)
    ? <Tag lang="ur" dir="rtl" className={`block text-right leading-[2.3] ${className}`} style={ur}>{children}</Tag>
    : <Tag className={className}>{children}</Tag>;
}

function Download() {
  return (
    <a href={APK} download="HMT-Test-Preparation.apk" className="inline-block rounded-xl bg-[#ffd75e] px-7 py-3.5 text-lg font-bold text-[#14251f] transition hover:bg-[#ffe28a]">Download the Android app</a>
  );
}

function Question({ item, n }) {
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

export default async function PostPage({ params }) {
  const p = await find(params);
  if (!p) notFound();
  const sst = isSst(p);
  const w = words(p);
  const others = POST_PAGES.filter((x) => x.key !== p.key);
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
          <nav aria-label="Breadcrumb" className="text-sm text-[#dcebe3]">
            <Link href="/" className="underline underline-offset-4">Home</Link> / <Link href="/test-prep" className="underline underline-offset-4">HMT Test Preparation</Link> / {p.code}
          </nav>
          <h1 className="mt-5 text-3xl font-bold sm:text-5xl sm:leading-tight">{w.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#dcebe3]">
            {sst
              ? `${p.name}, Khyber Pakhtunkhwa. Below are the marks for each subject and ${p.questions.length} solved questions with the reason in Urdu. We have not found a real SST paper, so some questions are written by us and the others come from ETEA tests for other teaching posts.`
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
              : <>The test has 100 questions in 90 minutes. The shares below are from the <a href="https://etea.edu.pk/pdf/ESED_Contents.pdf" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">ETEA contents for teaching posts</a>.{p.key === "qari" ? " ETEA gives one figure of 30 for Tajweed, Hifz and Islamiat together; we show it as two halves." : ""}</>}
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

        <section className="mt-14 rounded-2xl bg-[#17463b] p-7 text-white">
          <h2 className="text-2xl font-bold">Practise every day in the app</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-[#dcebe3]">Lessons from zero, maths step by step, and the reason for every answer in Urdu. The app keeps your wrong answers and asks them again.</p>
          <div className="mt-5 flex flex-wrap items-center gap-5"><Download /><Link href="/test-prep" className="py-2 underline underline-offset-4">See how the app works</Link></div>
          <p className="mt-5 text-sm text-[#dcebe3]">This app is made by HMT. It is not connected with ETEA, KPPSC or any government department.</p>
        </section>

        <nav aria-label="Other teaching posts" className="mt-14">
          <h2 className="text-2xl font-bold">Other teaching posts</h2>
          <ul className="mt-3 grid gap-x-10 sm:grid-cols-2">
            {others.map((x) => <li key={x.key} className="border-b border-[#cddad2]"><Link href={`/test-prep/${x.slug}`} className="block py-3 hover:underline"><b>{x.code}</b> {x.name}</Link></li>)}
          </ul>
          <p className="mt-6"><Link href="/merit-calculator" className="underline underline-offset-4">ETEA and KPPSC merit calculator</Link></p>
        </nav>
      </div>
    </article>
  );
}
