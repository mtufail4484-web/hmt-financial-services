import Link from "next/link";
import InfoPage, { Contact, infoMeta, link } from "../components/InfoPage";
import { APPS_INFO, SITE_URL } from "../../lib/apps";

const lead = "HMT Financial & Digital Services is a private business in Pakistan, founded by Muhammad Tufail. It does accounting work for businesses, makes Android apps in Urdu, and runs HMT Success Academy for students.";

export const metadata = infoMeta("/about", "About HMT Financial & Digital Services and HMT Success Academy", lead);

const Out = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className={link}>{children}</a>;

export default function About() {
  return <InfoPage path="/about" type="AboutPage" about={`${SITE_URL}/#organization`} h1="About HMT" lead={lead} sections={[
    ["Accounting and business services", <p key="b">HMT offers bookkeeping, financial reports, Excel automation, ERP and payroll help, and websites. You can describe your work in the <Link href="/#consultancy" className={link}>consultancy form</Link>.</p>],
    ["Apps for shops, homes and students", <>
      <p>There are {APPS_INFO.length} HMT apps and programs on the <Link href="/apps" className={link}>apps page</Link>, most of them in Urdu and free. They include shop billing, milk shop and tailor accounts, an Urdu writer and a home expense register.</p>
      <p><Link href="/test-prep" className={link}>HMT Test Preparation</Link> is our app for people who are preparing for teaching job tests in Khyber Pakhtunkhwa. It is paid after two free days.</p>
    </>],
    ["HMT Success Academy", <>
      <p>HMT Success Academy is the education side of HMT. It offers:</p>
      <ul>
        <li>a <Link href="/computer-course" className={link}>free computer course</Link> on video: MS Word, Excel and PowerPoint</li>
        <li>a <Link href="/portal" className={link}>student portal</Link>, with certificates that anyone can <Link href="/verify" className={link}>check online</Link></li>
        <li><Link href="/test-prep/free-mock-test" className={link}>online practice tests</Link> and a <Link href="/daily-quiz" className={link}>daily quiz</Link></li>
      </ul>
      <p>The certificates are given by HMT Success Academy itself. They are not a government or university qualification.</p>
    </>],
    ["We are independent", <p key="i">HMT is not connected with ETEA, KPPSC, any other testing agency or any government department. Our test material is for practice. <Link href="/test-prep/sources" className={link}>See where our questions come from</Link>.</p>],
    ["Contact", <Contact key="c" />],
    ["Follow us", <ul key="f">
      <li><Out href="https://youtube.com/@hmtsuccessacademy">YouTube</Out></li>
      <li><Out href="https://www.facebook.com/HMTSuccessAcademy">Facebook</Out></li>
      <li><Out href="https://whatsapp.com/channel/0029Vb8QglDIHphB2UZcLW3H">WhatsApp channel</Out></li>
    </ul>],
  ]} />;
}
