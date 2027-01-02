import Link from "next/link";
import InfoPage, { Contact, infoMeta, link } from "../components/InfoPage";

const lead = "The rules for using this website, the free apps and the paid apps of HMT Financial & Digital Services, in plain words.";

export const metadata = infoMeta("/terms", "Terms of Use | HMT Financial & Digital Services", "Terms for the HMT website and apps: free and paid apps, how the HMT Test Preparation key works, limits of our practice material, and how to contact us.");

export default function Terms() {
  return <InfoPage path="/terms" h1="Terms of use" lead={lead} updated="1 January 2027" sections={[
    ["Free and paid", <>
      <p>Pages on this website are free to read. Each app has its own page that says whether the app is free or paid. At present <Link href="/test-prep" className={link}>HMT Test Preparation</Link>, <Link href="/gas-khata" className={link}>Gas Khata</Link>, <Link href="/khushboo" className={link}>HMT Khushboo</Link>, <Link href="/catering" className={link}>HMT Catering</Link> and <Link href="/madrasa-manager" className={link}>Madrasa Manager</Link> are not free, or are free only for a trial.</p>
    </>],
    ["Buying HMT Test Preparation", <ul key="b">
      <li>Lessons, questions, past papers and tests work for 2 days without payment, once for each phone. Of the At a glance tables one in each subject is open; the others open with the key. Installing the app again does not start the free days again. Please use them to see whether the app suits you.</li>
      <li>After that the price is Rs 1,000 for one phone, paid once. Two people who buy together pay Rs 1,500 for two phones.</li>
      <li>Without a key the app gives 10 questions a day after the trial. The rest opens with the key.</li>
      <li>Each key works on one phone only, the phone whose code you sent us. A new phone needs a new key. If you install the app again on the same phone, the same key works again.</li>
      <li>Screenshots are off until the key is entered.</li>
      <li>If something goes wrong with a payment or a key, write to us on WhatsApp.</li>
    </ul>],
    ["Buying HMT Khushboo", <p key="k">Everything works for 2 days without payment, once for each phone. After that you can still open your old bills, accounts and reports and take a backup; new entries need a key. Each key works on one phone only, and works again if you reinstall the app on that phone. The price is Rs 1,500 for one phone, paid once.</p>],
    ["Buying HMT Catering", <p key="k">Everything works for 2 days without payment, once for each phone. After that you can still open your old bookings, bills, accounts and reports and take a backup; new entries need a key. Each key works on one phone only, and works again if you reinstall the app on that phone. The price is Rs 1,000 for one phone, paid once.</p>],
    ["Practice material", <>
      <p>Our questions, answers, notes and mock tests are for practice. We correct mistakes when we find them, but we cannot promise that every answer is right, that the same questions will come in your test, or that you will pass. <Link href="/test-prep/sources" className={link}>How we prepare and correct questions</Link>.</p>
      <p>We are not ETEA, KPPSC or a government office. For dates, eligibility, syllabus and results, the official notice is always right.</p>
    </>],
    ["Shop and account apps", <p key="s">Most HMT apps keep their records on your own phone. If the phone is lost and there is no backup, we cannot bring the records back. Make backups often. Check important totals yourself before you rely on them for money or tax.</p>],
    ["Fair use", <ul key="f">
      <li>Do not sell our apps, keys or notes, or put them on another website as your own.</li>
      <li>Do not try to get into another person&apos;s account or to disturb the website.</li>
      <li>You are welcome to share links to any page.</li>
    </ul>],
    ["Your data", <p key="d">See the <Link href="/privacy" className={link}>privacy policy</Link>.</p>],
    ["Contact", <Contact key="c" />],
  ]} />;
}
