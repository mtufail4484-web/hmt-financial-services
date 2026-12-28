import Link from "next/link";
import { pageFor } from "../../../lib/testPrepPages";
import { MOST_ASKED } from "../../../lib/testPrepTopics";
import { Counts, GuidePage, link, pageMeta } from "../parts";

const path = "/test-prep/how-to-prepare";
const h1 = "How to prepare for an ETEA teaching test";
const lead = "A plan for PST, CT, TT, AT, PET, DM and other school teaching posts in Khyber Pakhtunkhwa: what the test contains, what to study first and how to use past papers.";

export const metadata = pageMeta(path, "How to Prepare for ETEA PST, CT and Teaching Tests | HMT", "How to prepare for ETEA PST and other KPK teaching tests: marks for each subject, topics asked most in 18 PST papers, a 30-day plan and where to practise.");

const Out = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className={link}>{children}</a>;

export default function HowToPrepare() {
  const pst = pageFor("PST");
  const sections = [
    { h: "Read the advertisement before you study", body: <>
      <p>ETEA stands for the Educational Testing and Evaluation Agency of Khyber Pakhtunkhwa. It takes the written test for teaching posts and publishes the dates, roll number slips and results on its own website, <Out href="https://etea.edu.pk">etea.edu.pk</Out>. The subjects and their shares are in the <Out href="https://etea.edu.pk/pdf/ESED_Contents.pdf">ETEA contents for teaching posts</Out>.</p>
      <p>Check three things in the advertisement for your own post: the qualification, the last date, and the subjects. SST and some other posts are filled through the public service commission (KPPSC), which has its own syllabus.</p>
    </> },
    { h: "What changed in December 2026", id: "policy-2026", body: <>
      <p>The education department notified a new recruitment policy for teachers of BPS-15 and below on 22 December 2026. Newspapers report that the merit is now out of 200: 100 marks for the ETEA written test and 100 for academic qualifications. Appointments are for a fixed period of three years and cannot be transferred.</p>
      <p>We have read the reports in <Out href="https://www.dawn.com/news/2053123/new-policy-notified-for-merit-based-recruitment-of-teachers-in-kp">Dawn</Out> and <Out href="https://www.nation.com.pk/23-Dec-2026/kp-govt-notifies-new-teacher-recruitment-policy-bps-12-bps-15">The Nation</Out>, not the notification itself. The marks for each degree differ from post to post, so take them from the official notification. For you as a candidate it means that the test is worth half of the merit, and it is the half you can still improve.</p>
    </> },
    { h: "How to prepare for ETEA PST", id: "pst", body: <>
      <p>The PST test has 100 multiple choice questions in 90 minutes, so you have 54 seconds for each one. The marks are:</p>
      <ul>{pst.subjects.map((s) => <li key={s.name}><b>{s.name}: {s.marks}</b></li>)}</ul>
      <p>English and mathematics are half of the test. We sorted {MOST_ASKED.pst.read.toLocaleString("en-US")} questions from {pst.papers.length} PST papers, and these topics came up most:</p>
      <Counts rows={MOST_ASKED.pst.topics} />
      <p>Begin with the mathematics topics, because the same kinds of question return with other numbers. Then do English grammar, then science. Solved examples are on the <Link href={`/test-prep/${pst.slug}`} className={link}>PST page</Link>.</p>
    </> },
    { h: "What to study first for other posts", body: <ul>
      <li><b><Link href="/test-prep/ct-past-papers" className={link}>CT</Link></b> has the same subjects and marks as PST, and questions on numbers, algebra and geometry lead again.</li>
      <li><b><Link href="/test-prep/tt-past-papers" className={link}>TT</Link></b> has 30 marks for Islamiat, and <b><Link href="/test-prep/at-past-papers" className={link}>AT</Link></b> has 30 for Arabic. That is the largest single share, so give it time every day.</li>
      <li><b><Link href="/test-prep/pet-past-papers" className={link}>PET</Link></b> and <b><Link href="/test-prep/dm-past-papers" className={link}>DM</Link></b> have 20 marks for the special subject, but 60 for English, mathematics and science together. Many candidates study only the special subject.</li>
      <li><b><Link href="/test-prep/sst-test-preparation" className={link}>SST General</Link></b> is different: English literature and grammar carry most of the marks in the KPPSC syllabus.</li>
    </ul> },
    { h: "A 30-day plan", body: <>
      <ol>
        <li><b>Day 1:</b> solve one full past paper with a clock, before studying anything. Write down your marks in each subject.</li>
        <li><b>Days 2 to 12:</b> learn the topics of your two weakest subjects, one topic a day. After each topic solve 20 questions on it.</li>
        <li><b>Days 13 to 22:</b> do the same with the other subjects. Keep the last half hour of each day for the questions you got wrong earlier.</li>
        <li><b>Days 23 to 28:</b> one timed paper every second day. On the day between, study only the mistakes.</li>
        <li><b>Days 29 and 30:</b> read your list of mistakes, dates and formulas. Print the roll number slip, check the centre and sleep early.</li>
      </ol>
      <p>If you have more time, make each step longer. If you have only ten days, start with the topics asked most.</p>
    </> },
    { h: "How to use past papers well", body: <ul>
      <li>Ask why the right answer is right. Real tests repeat the idea more often than the exact question.</li>
      <li>Do not trust every answer in a solved paper. We found many printed answers that were wrong. When two sources differ, look it up in a textbook.</li>
      <li>Old papers go out of date in current affairs. A question about who is the governor needs today&apos;s answer.</li>
      <li>Read the instructions on your own paper about negative marking before you decide to guess.</li>
    </ul> },
    { h: "Where to practise", id: "practise", body: <>
      <p>These pages are free and need no registration:</p>
      <ul>
        <li><Link href="/test-prep/pedagogy-mcqs" className={link}>Pedagogy MCQs</Link> and <Link href="/test-prep/educational-psychology-mcqs" className={link}>educational psychology MCQs</Link></li>
        <li><Link href="/test-prep/english-grammar-mcqs" className={link}>English grammar MCQs</Link></li>
        <li><Link href="/test-prep/mathematics-mcqs" className={link}>Mathematics MCQs</Link></li>
        <li><Link href="/test-prep/general-knowledge-pakistan-studies-mcqs" className={link}>General knowledge and Pakistan studies MCQs</Link></li>
        <li><Link href="/test-prep/free-mock-test" className={link}>A 20-question online mock test</Link> with a clock</li>
      </ul>
      <p>For full papers and daily practice there is our Android app, which is paid after two free days. If you are comparing apps, read <Link href="/test-prep/choose-an-app" className={link}>how to choose an ETEA preparation app</Link>.</p>
    </> },
  ];
  return <GuidePage path={path} here="How to prepare" h1={h1} lead={lead} sections={sections} published="2026-12-28" more={[
    ["/test-prep/choose-an-app", "How to choose an ETEA preparation app"],
    ["/merit-calculator", "ETEA and KPPSC merit calculator"],
    ["/test-prep/sources", "Where our questions come from"],
    ["/test-prep", "HMT Test Preparation app"],
  ]} />;
}
