import Link from "next/link";
import { POST_PAGES } from "../../lib/testPrepPages";
import { TOPIC_PAGES } from "../../lib/testPrepTopics";
import { link } from "./parts";

const free = [
  ["Solved questions for 9 posts, with the syllabus", "Website", "Free"],
  ["Notes and solved MCQs for 5 subjects", "Website", "Free"],
  ["Mock test of 20 questions", "Website, no registration", "Free"],
  ["69 past papers, 9,341 questions, 9,065 more from class 1 to 12 books by class and by topic, 109 revision tables, 115 lessons, tests of 100, 50 and 20 questions", "Android app", "2 days free, then Rs 1,000 once, or Rs 1,500 for two phones"],
];

// The same page in English, for people and search engines that do not read Urdu.
export default function InEnglish() {
  return (
    <section lang="en" dir="ltr" id="english" className="scroll-mt-4 bg-[#eef3ef] px-5 py-14 text-left text-[#14251f]">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold">ETEA test preparation, MCQs and mock tests</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">HMT Test Preparation is for candidates of teaching jobs in Khyber Pakhtunkhwa (KPK), Pakistan. It is an Android app with free study pages on this website. HMT Financial &amp; Digital Services makes it, under its education brand HMT Success Academy.</p>

        <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold">MCQs by post</h3>
            <ul className="mt-3">{POST_PAGES.map((p) => <li key={p.key} className="border-b border-[#cddad2]"><Link href={`/test-prep/${p.slug}`} className="block py-2.5 hover:underline"><b>{p.code}</b> {p.name}: {p.papers.length ? `${p.papers.length === 1 ? "past paper" : "past papers"} and solved MCQs` : "KPPSC syllabus and solved MCQs"}</Link></li>)}</ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold">MCQs by subject</h3>
            <ul className="mt-3">{TOPIC_PAGES.map((t) => <li key={t.key} className="border-b border-[#cddad2]"><Link href={`/test-prep/${t.slug}`} className="block py-2.5 hover:underline">{t.name} MCQs with notes</Link></li>)}</ul>
            <h3 className="mt-8 text-2xl font-bold">Guides</h3>
            <ul className="mt-3">
              {[["free-mock-test", "Free ETEA mock test online"], ["how-to-prepare", "How to prepare for ETEA PST and other teaching tests"], ["videos/introduction", "Video: ETEA test preparation in Urdu"], ["videos/school-books-mcqs", "Video: ETEA MCQs from school books"], ["choose-an-app", "Which app helps with ETEA preparation?"], ["sources", "Where our questions come from, and corrections"]].map(([s, t]) => <li key={s} className="border-b border-[#cddad2]"><Link href={`/test-prep/${s}`} className="block py-2.5 hover:underline">{t}</Link></li>)}
            </ul>
          </div>
        </div>

        <h3 className="mt-12 text-2xl font-bold">What is free and what is paid</h3>
        <table className="mt-3 w-full max-w-4xl border-collapse">
          <thead><tr className="border-b-2 border-[#17463b] text-left"><th className="py-2 pr-4">What you get</th><th className="py-2 pr-4">Where</th><th className="py-2">Price</th></tr></thead>
          <tbody>{free.map(([a, b, c]) => <tr key={a} className="border-b border-[#cddad2] align-top"><th scope="row" className="py-3 pr-4 text-left font-normal">{a}</th><td className="py-3 pr-4">{b}</td><td className="py-3 font-bold">{c}</td></tr>)}</tbody>
        </table>

        <h3 className="mt-12 text-2xl font-bold">How to start</h3>
        <ol className="mt-3 max-w-3xl list-decimal space-y-2 pl-6 text-lg leading-relaxed">
          <li>Open the page of your post and read the marks for each subject.</li>
          <li>Take the <Link href="/test-prep/free-mock-test" className={link}>free mock test</Link> to see which subject is weak.</li>
          <li>Read the notes for that subject and solve its questions.</li>
          <li>For daily practice and full papers, <a href="#install" className={link}>install the Android app</a>. Neither the pages nor the app need registration.</li>
        </ol>
        <p className="mt-8 max-w-3xl leading-relaxed">HMT is a private business and is not connected with ETEA, KPPSC or any government department. Official news is at <a href="https://etea.edu.pk" target="_blank" rel="noopener noreferrer" className={link}>etea.edu.pk</a>. Read <Link href="/about" className={link}>about HMT</Link>, the <Link href="/privacy" className={link}>privacy policy</Link> and the <Link href="/terms" className={link}>terms of use</Link>.</p>
      </div>
    </section>
  );
}
