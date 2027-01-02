import Link from "next/link";
import InfoPage, { Contact, infoMeta, link } from "../components/InfoPage";

const lead = "What this website and our apps collect, where it goes, and how to ask us about your own data. Most pages can be read without giving us anything.";

export const metadata = infoMeta("/privacy", "Privacy Policy | HMT Financial & Digital Services", "What the HMT website and HMT Test Preparation app collect, where it is stored, which services are used, and how to ask for your data to be corrected or deleted.");

export default function Privacy() {
  return <InfoPage path="/privacy" h1="Privacy policy" lead={lead} updated="1 January 2027" sections={[
    ["Reading the website", <>
      <p>We use no advertising and no visitor tracking scripts. The website runs on Vercel, which keeps technical logs such as the address of the connection, as every web host does. Urdu fonts are loaded from Google Fonts, and some pages show YouTube videos, so your browser also contacts Google when you open them.</p>
      <p>When you download an app we add one to a counter. We do not record who downloaded it.</p>
    </>],
    ["HMT Test Preparation app", <p key="t">Your answers, mistakes and results stay on your phone. From version 3.8 the app contacts our website to start the 2 free days: it sends a one-way code made from the phone’s Android ID and how long the free days have already run. We keep that code with the day the free days began, so that they are given once for each phone. It is not your name, number or the code you send us when you buy. After that the app does not need the internet. Older versions have no internet permission. It asks for permission to show notifications, for the daily reminder. When you buy it, you send us the phone code on WhatsApp, and we see your WhatsApp number and that code.</p>],
    ["HMT Khushboo app", <p key="k">Your shop’s bills, customers, accounts and logo stay on your phone; we do not receive them. When you first open the app it contacts our website to start the 2 free days: it sends a one-way code made from the phone’s Android ID and how long the free days have already run. We keep that code with the day the free days began. After that the app does not need the internet. When you buy it, you send us the phone code on WhatsApp, with your shop’s name, and we see your WhatsApp number.</p>],
    ["HMT Catering app", <p key="k">Your bookings, customers, accounts and logo stay on your phone; we do not receive them. When you first open the app it contacts our website to start the 2 free days: it sends a one-way code made from the phone’s Android ID and how long the free days have already run. We keep that code with the day the free days began. After that the app does not need the internet. When you buy it, you send us the phone code on WhatsApp, with your business name, and we see your WhatsApp number.</p>],
    ["Online practice tests", <ul key="m">
      <li>The <Link href="/test-prep/free-mock-test" className={link}>free ETEA mock test</Link> needs no registration and saves nothing.</li>
      <li>The <Link href="/daily-quiz" className={link}>daily quiz</Link> keeps your streak in your own browser.</li>
      <li>The <Link href="/mock-test" className={link}>mock test portal</Link> asks you to register with your name, phone number and city, and an email if you like. It also saves your province, qualification and the exam you choose. Your results stay in your own browser.</li>
    </ul>],
    ["Student portal", <>
      <p>An account holds your name, father&apos;s name, email, date of birth, education, phone number, city, the device you use, how you heard about us, your photo if you add one, and your course progress, questions and assignments.</p>
      <p>Anyone who enters your roll number on the <Link href="/verify" className={link}>verification page</Link> can see your name, course, account status and certificate. Your phone, email, date of birth and photo are not part of that public record.</p>
    </>],
    ["Consultancy form", <p key="c">The details you write in the form reach us by email. The email is sent through a service named Resend.</p>],
    ["Assistant and photo to text", <p key="a">Questions you type to the website assistant are answered with Google Gemini, so the text goes to Google. A photo you turn into text in HMT Urdu Writer goes through our website to Google in the same way. Do not send passwords, CNIC numbers or bank details in either.</p>],
    ["Where the data is kept", <p key="w">Student accounts and mock test registrations are stored in Google Firebase. We use them to run the course and tests, to issue certificates and to contact you about them.</p>],
    ["Your choices", <>
      <p>You can ask us to show, correct or delete the data we hold about you. Write from the phone number or email you registered with, so that we know it is you. If your record is deleted, your certificate can no longer be verified online.</p>
      <Contact />
    </>],
    ["Changes", <p key="ch">If we change what we collect, we will change this page and its date.</p>],
  ]} />;
}
