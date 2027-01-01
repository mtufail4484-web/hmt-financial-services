import Link from "next/link";
import { GuidePage, link, pageMeta } from "../parts";

const path = "/test-prep/choose-an-app";
const h1 = "Which app helps with ETEA teaching test preparation?";
const lead = "Seven checks that show in a few minutes whether an app is worth your time. We make one of these apps ourselves, so this page is not a ranking, and we show where our own app falls short.";

export const metadata = pageMeta(path, "Which App Is Best for ETEA Test Preparation? 7 Checks | HMT", "How to choose an app for ETEA PST, CT, SST and other teaching tests: real past papers, reasons for answers, price, offline use, and how HMT Test Preparation does on each check.");

const checks = [
  ["Does it cover your post?", "A general MCQs app may have English and general knowledge but no pedagogy, Arabic, Tajweed, drawing or physical education. Look for your post by name.", "PST, CT, TT, AT, Qari, PET, DM, CT-IT and SST General."],
  ["Are the past papers real?", "The app should say which test and year a question comes from. \"Important questions\" without a source could be anybody's guess.", "Questions from 69 past papers, with the name of the test. For 7 of them only the questions were found, so we wrote the options, and the app says so. The two SST papers are from the federal test; we have no real KPPSC paper for SST General."],
  ["Does it explain the answers?", "A bare answer key teaches you one question. A reason teaches you the next ten.", "A reason in simple Urdu with each answer, and steps for maths."],
  ["Can you trust the answers?", "Test the app with five questions whose answers you know. Look for a way to report mistakes.", "We prepared the answers ourselves and corrected many printed ones. A subject teacher has not yet reviewed all of them, and you can report a mistake on WhatsApp."],
  ["Is there a timed test?", "Ninety minutes for 100 questions is short. Practise with a clock.", "Tests of 100, 50 and 20 questions with a clock, and past papers with a clock."],
  ["What does it cost, and what does it collect?", "Check the full price, adverts, and the permissions the app asks for.", "2 days free (of the revision tables only one in each subject), then Rs 1,000 once for one phone, or Rs 1,500 for two phones together. Without a key, 10 questions a day stay free. No adverts and no registration. The app uses the internet once, to start the free days."],
  ["Does it run on your phone?", "Check the size, the Android version and whether it works without internet.", "Android 7 or newer, less than 3 MB, works offline. There is no iPhone version, and it is downloaded from our website, not from the Play Store."],
];

export default function ChooseAnApp() {
  const sections = [
    { h: "The seven checks", body: checks.map(([q, why, ours], i) => (
      <div key={q} className="border-b border-[#cddad2] pb-5">
        <h3 className="text-xl font-bold">{i + 1}. {q}</h3>
        <p className="mt-1">{why}</p>
        <p className="mt-2"><b>HMT Test Preparation:</b> {ours}</p>
      </div>
    )) },
    { h: "When a free source is enough", body: <>
      <p>If you only want to see what the questions look like, you do not need to buy anything. Our <Link href="/test-prep/pst-past-papers" className={link}>solved questions for each post</Link> and the <Link href="/test-prep/free-mock-test" className={link}>online mock test</Link> are free. School textbooks for classes 6 to 10 cover nearly all of the mathematics and science.</p>
      <p>An app is useful when you want many timed papers, a record of your mistakes and daily practice in one place.</p>
    </> },
    { h: "Be careful with these promises", body: <ul>
      <li>&quot;Leaked paper&quot; or &quot;guaranteed selection&quot;. Nobody can honestly promise either.</li>
      <li>An app that says it is the official ETEA app. The official source is <a href="https://etea.edu.pk" target="_blank" rel="noopener noreferrer" className={link}>etea.edu.pk</a>. Our app is not official either.</li>
      <li>An app that asks for your contacts, SMS or CNIC to show you MCQs.</li>
    </ul> },
    { h: "Try before you pay", body: <p>Use the free days of any paid app to solve one full paper of your own post, then read the explanations of the questions you got wrong. If they helped you, the app suits you. If not, keep your money.</p> },
  ];
  return <GuidePage path={path} here="Choosing an app" h1={h1} lead={lead} sections={sections} published="2026-12-28" more={[
    ["/test-prep/how-to-prepare", "How to prepare for an ETEA teaching test"],
    ["/test-prep/free-mock-test", "Free online mock test"],
    ["/test-prep/sources", "Where our questions come from"],
    ["/test-prep", "HMT Test Preparation app"],
  ]} />;
}
