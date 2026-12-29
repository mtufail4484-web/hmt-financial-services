import Link from "next/link";
import { GuidePage, link, pageMeta } from "../parts";

const path = "/test-prep/sources";
const h1 = "Where our questions come from, and how we correct them";
const lead = "What is in the HMT Test Preparation question bank, which parts we wrote ourselves, what has not been checked yet and how to report a mistake.";
const REPORT = "https://wa.me/923422981356?text=" + encodeURIComponent("HMT Test Preparation\nI think there is a mistake in this question:\n");

export const metadata = pageMeta(path, "Question Bank Sources and Corrections | HMT Test Preparation", "Where the questions in HMT Test Preparation come from: 69 past papers, questions written by HMT, how answers are prepared, what is not yet checked, and how to report a mistake.");

export default function Sources() {
  const sections = [
    { h: "The question bank", body: <ul>
      <li><b>9,202 questions</b> for the test posts in version 3.3 of the app.</li>
      <li><b>About 5,900</b> are from 69 past papers for teaching and computer operator posts, most of them from 2019 to 2025. These carry the name of the test.</li>
      <li><b>The rest are practice questions.</b> They have no test name, and they are not from a real paper.</li>
      <li><b>4,635 more</b> are in the Books tab, by class and chapter, from class 1 to 12. From class 4 up, most chapters also have questions from the book exercise. For Maths of class 6 to 8 the exercises are sums, so HMT made choice questions from them. HMT prepared the answers and reasons. The app is not made or approved by the textbook board.</li>
      <li><b>7 of the 69 papers</b> were found as questions only. We wrote their options, and those papers are marked.</li>
      <li><b>SST General:</b> the two papers in the app are from the federal test. We have not found a real KPPSC paper. Its English literature and writing questions are written by us from the KPPSC syllabus of 30 July 2025.</li>
    </ul> },
    { h: "What we leave out", body: <p>Copies of old papers are often unclear. A question that we could not read with certainty is left out, so many papers in the app have fewer than 100 questions.</p> },
    { h: "Who writes the answers", body: <>
      <p>The answers and the reasons in Urdu are prepared by HMT. They are not an official answer key. While preparing them we found many wrong answers in printed solved papers and corrected those we could establish from textbooks and reference works.</p>
      <p>The bank has not yet been reviewed as a whole by a subject teacher, and the Islamiat, Arabic and Tajweed parts have not been reviewed by a religious scholar or qari. For a religious ruling, ask a scholar you trust. When a teacher or scholar has checked a part, we will say so here.</p>
    </> },
    { h: "Subjects and marks", body: <p>The marks for each subject on our pages follow the <a href="https://etea.edu.pk/pdf/ESED_Contents.pdf" target="_blank" rel="noopener noreferrer" className={link}>contents for teaching posts published by ETEA</a>. The list of topics inside each subject is ours, made from what past papers asked. If the advertisement for your test says something else, follow the advertisement.</p> },
    { h: "How to report a mistake", body: <>
      <p>Send us the question on <a href={REPORT} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp</a>, with a photo of the book page or a link if you have one. We check it again, correct this website, and put the correction in the next version of the app.</p>
      <p>Questions about current events are the most likely to be old. Check them before your test.</p>
    </> },
    { h: "Not an official source", body: <p>HMT is a private business. It has no connection with ETEA, KPPSC, the education department or any other government office. Test dates, eligibility, roll number slips and results come only from them. Read more <Link href="/about" className={link}>about HMT</Link>.</p> },
  ];
  return <GuidePage path={path} here="Sources and corrections" h1={h1} lead={lead} sections={sections} published="2026-12-28" more={[
    ["/test-prep/how-to-prepare", "How to prepare for an ETEA teaching test"],
    ["/about", "About HMT and HMT Success Academy"],
  ]} />;
}
