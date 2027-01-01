import Link from "next/link";
import AppInfo from "../components/AppInfo";
import { pageFor } from "../../lib/testPrepPages";
import InEnglish from "./InEnglish";
import AppVideo from "./AppVideo";

const APK = "/test-prep/HMT-Test-Preparation.apk";
const VERSION = "3.9";
const SIZE = "2.3 MB";
const BUY = "https://wa.me/923422981356?text=" + encodeURIComponent("السلام علیکم! مجھے ٹیسٹ کی تیاری والی ایپ کے بارے میں معلومات چاہییں۔\nHMT Test Preparation");
const MISTAKE = "https://wa.me/923422981356?text=" + encodeURIComponent("HMT Test Preparation\nاس سوال میں غلطی لگ رہی ہے:\n");
const SHARE = "https://wa.me/?text=" + encodeURIComponent("ٹیچنگ کے ٹیسٹ کی تیاری اردو میں سمجھ کر کریں، دو دن مفت:\nhttps://www.hmtfinancialservices.com/test-prep");
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };

// papers = past papers in the app for that post
const posts = [
  ["PST", "Primary School Teacher", 18],
  ["CT", "Certified Teacher", 19],
  ["PET", "Physical Education Teacher", 8],
  ["DM", "Drawing Master", 8],
  ["TT", "Theology Teacher", 6],
  ["AT", "Arabic Teacher", 2],
  ["Qari", "Qari and Qaria", 1],
  ["CT-IT", "Certified Teacher, IT", 1],
  ["SST", "Secondary School Teacher, General", 2],
  ["SST-IT", "Secondary School Teacher, IT", 2],
  ["Computer Operator", "Various departments", 2],
];

const features = [
  {
    img: "books",
    alt: "نویں جماعت کی حیاتیات کی کتاب کے باب اور ان کی مشقوں کے سوال",
    title: "جماعت 1 سے 12 تک کتابوں کے سوال",
    text: "کل 86 کتابیں، 777 باب اور 9,065 سوال۔ اسلامیات، اردو اور عربی بھی شامل ہیں۔ چوتھی جماعت سے آگے کتابوں کی مشق کے سوال ایک الگ بٹن میں ہیں، ہر جواب کی وجہ کے ساتھ۔ ٹیسٹ میں ایسے سوال اکثر آتے ہیں۔",
  },
  {
    img: "topics",
    alt: "اسلامیات کے موضوعات کی فہرست، ہر موضوع میں سب جماعتوں کے سوال",
    title: "ہر مضمون موضوع کے حساب سے",
    text: "اسلامیات، اردو، سائنس، ریاضی اور باقی مضامین کے 135 موضوع۔ ایک موضوع کھولیں تو سب جماعتوں کی کتابوں کے سوال ایک جگہ ملتے ہیں۔ پہلے جواب پڑھیں، پھر مشق کریں۔",
  },
  {
    img: "glance",
    alt: "نویں جماعت کی نثر، نظموں، غزلوں اور ان کے لکھنے والوں کا جدول",
    title: "109 جدول، سب کچھ ایک نظر میں",
    text: "نظمیں، غزلیں اور ان کے شاعر، غزوات، اکائیاں، فارمولے، تاریخیں اور کھیلوں کے میدان۔ جواب چھپا کر خود کو آزمائیں۔ تھوڑے وقت میں دہرائی کے لیے۔ مفت دنوں میں ہر مضمون کا ایک جدول کھلا ہے، باقی چابی لگنے پر۔",
  },
  {
    img: "question",
    alt: "ایک سوال جس کا غلط جواب سرخ اور درست جواب سبز ہے، نیچے اردو میں وجہ لکھی ہے",
    title: "ہر جواب کی وجہ اردو میں",
    text: "جواب غلط ہو تو ایپ اسی وقت درست جواب اور اس کی وجہ بتاتی ہے۔ مشکل انگریزی لفظ پر انگلی رکھیں، اس کا مطلب سامنے آ جائے گا۔",
  },
  {
    img: "maths",
    alt: "تختہ سیاہ پر کسروں کی جمع قدم بہ قدم",
    title: "ریاضی تختے پر، قدم بہ قدم",
    text: "سوال ایک ایک قدم کر کے حل ہوتا ہے، جیسے استاد تختے پر سمجھاتا ہے۔ ریاضی کے 41 قسم کے سوال اسی طرح سمجھائے گئے ہیں۔",
  },
  {
    img: "lesson",
    alt: "خلیہ، پودے اور جانور کا سبق جس کے شروع میں خلاصہ ہے",
    title: "سبق بالکل شروع سے",
    text: "کل 115 سبق۔ پہلے خلاصہ، پھر آسان قدم، آخر میں یاد رکھنے کا مختصر طریقہ۔ جو مضمون پہلے نہیں پڑھا، وہ بھی یہاں سے شروع کر سکتے ہیں۔",
  },
  {
    img: "papers",
    alt: "پچھلے پیپروں کی فہرست، ہر ایک کے ساتھ سال اور ضلع",
    title: "پچھلے پیپر وقت کے ساتھ",
    text: "سال اور علاقے کے نام سے پیپر چنیں اور گھڑی کے ساتھ حل کریں۔ جو سوال بار بار آئے ہیں، وہ ایک الگ صفحے پر جمع ہیں۔",
  },
];

const truth = [
  ["اصل پیپروں کے سوال", "کل 69 پچھلے پیپر شامل ہیں، زیادہ تر 2019 سے 2025 تک کے۔ ایسے ہر سوال پر اس کے ٹیسٹ کا نام لکھا ہے۔ جو سوال کاپی میں صاف نہیں پڑھا گیا وہ چھوڑ دیا ہے، اس لیے اکثر پیپر پورے 100 سوال کے نہیں۔"],
  ["جن کے آپشن ہم نے لکھے", "ان 69 میں سے 7 پیپروں کے صرف سوال ملے تھے، آپشن نہیں۔ ان کے آپشن ہم نے خود لکھے ہیں اور ایپ میں یہ بات ساتھ لکھی ہے۔"],
  ["مشق کے سوال", "جس سوال پر کسی ٹیسٹ کا نام نہیں، وہ مشق کے لیے ہے، اصل پیپر کا نہیں۔ ایپ میں کل 9,341 سوال ہیں، جن میں سے تقریباً 5,900 پچھلے ٹیسٹوں کے ہیں۔ جماعت 1 سے 12 کی کتابوں کے 9,065 سوال ان کے علاوہ ہیں۔"],
  ["سیکنڈری اسکول ٹیچر کی پوسٹ", "اس پوسٹ کے دو پیپر وفاقی ٹیسٹ کے ہیں۔ خیبر پختونخوا کے پبلک سروس کمیشن کا کوئی اصل پیپر ہمیں نہیں ملا۔ انگریزی ادب اور تحریر کے سوال سرکاری نصاب دیکھ کر ہم نے خود لکھے ہیں۔ باقی مضمونوں میں دوسری پوسٹوں کے سوال بھی ہیں۔"],
];

// Google gets the video details from the video's own page (lib/testPrepVideos.js)
const videos = [
  {
    id: "FmN8IEPOvOg",
    page: "/test-prep/videos/introduction",
    cover: "/test-prep/video-cover.webp",
    title: "ڈھائی منٹ میں ایپ دیکھ لیں",
    text: "ڈاؤن لوڈ کرنے سے پہلے دیکھیں کہ اندر کیا ہے۔",
    points: ["سبق، اور ہر جواب کی وجہ اردو میں", "ریاضی کا سوال تختے پر، قدم بہ قدم", "پچھلے پیپر، پورا ٹیسٹ اور غلطیوں کی کاپی"],
  },
  {
    id: "9LrscF88P2I",
    page: "/test-prep/videos/school-books-mcqs",
    cover: "/test-prep/books-video-cover.webp",
    title: "سکول کی کتابوں سے تیاری",
    text: "ساڑھے تین منٹ کی ویڈیو، پہلی سے بارہویں جماعت تک کی کتابوں پر۔",
    points: ["جماعت، مضمون اور باب چن کر سوال حل کرنا", "سائنس، تاریخ اور جغرافیہ کے تین سوال ساتھ حل کریں", "چوتھے سوال کا جواب آپ کمنٹ میں لکھیں"],
  },
];

const steps = [
  ["ڈاؤن لوڈ کریں", "پیلا بٹن دبائیں۔ فون پوچھے کہ فائل رکھنی ہے یا نہیں، تو رکھنے والا بٹن دبا دیں۔", "Download anyway"],
  ["فائل کھولیں", "فون پہلی بار اجازت مانگے گا۔ اجازت آن کریں اور پھر انسٹال دبائیں۔", "Install unknown apps → Install"],
  ["اپنی پوسٹ چنیں", "پوسٹ، ٹیسٹ کی تاریخ اور روز کے سوالوں کی تعداد چنیں۔ ایپ روز کا کام خود سامنے رکھے گی۔", "HMT Test Preparation"],
];

const faqs = [
  ["قیمت کتنی ہے اور کیسے ملے گی؟", "پہلے 2 دن سب سبق، سوال اور پیپر مفت ہیں، اور ہر مضمون کا ایک جدول بھی۔ اس کے بعد 1,000 روپے ایک بار۔ دو ساتھی مل کر لیں تو دونوں فون کے 1,500 روپے۔ ایپ میں رقم بھیجنے کے اکاؤنٹ اور آپ کے فون کا کوڈ لکھا ہے۔ رقم بھیج کر کوڈ اور رسید ہمیں واٹس ایپ کریں۔ پھر آپ کو چابی ملے گی۔ ہر فون کی چابی الگ ہوتی ہے۔"],
  ["2 دن کے بعد چابی نہ لوں تو؟", "ایپ بند نہیں ہوتی۔ روز 10 سوال مفت ملتے رہیں گے، جواب اور وجہ کے ساتھ۔ باقی سب کچھ چابی لگنے پر کھلتا ہے، اور آپ کا پہلے کا کام محفوظ رہتا ہے۔"],
  ["کیا انٹرنیٹ ضروری ہے؟", "صرف پہلی بار ایپ کھولتے وقت، تاکہ 2 مفت دن شروع ہو جائیں۔ اس کے بعد پڑھائی اور ٹیسٹ سب انٹرنیٹ کے بغیر چلتے ہیں۔ مفت دن ہر فون پر ایک ہی بار ملتے ہیں۔"],
  ["مفت دنوں میں اسکرین شاٹ کیوں نہیں بنتا؟", "آزمائش کے دوران اسکرین شاٹ بند ہیں۔ چابی لگنے کے بعد کھل جاتے ہیں۔"],
  ["کیا یہ سرکاری ایپ ہے؟", "نہیں۔ یہ ایپ ہم نے خود بنائی ہے اور اس کا کسی ٹیسٹنگ ادارے یا سرکاری محکمے سے تعلق نہیں۔ پوسٹ، نصاب اور تاریخ کے لیے ہمیشہ سرکاری اشتہار دیکھیں۔"],
  ["فون خبردار کیوں کرتا ہے؟", "اینڈرائیڈ یہ پیغام ہر اُس ایپ پر دکھاتا ہے جو پلے اسٹور کے بجائے ویب سائٹ سے لی جائے۔ ایپ ہمیشہ اسی صفحے سے لیں۔"],
  ["نیا ورژن کیسے لگاؤں؟", "پرانی ایپ ڈیلیٹ نہ کریں۔ نئی فائل اسی کے اوپر انسٹال کریں، آپ کا کام اور نتیجے محفوظ رہیں گے۔"],
  ["کیا یہ آئی فون پر چلتی ہے؟", "نہیں، صرف اینڈرائیڈ 7 یا اس سے نئے فون پر۔"],
];

function DownloadButton() {
  return (
    <a href={APK} download="HMT-Test-Preparation.apk" className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#ffd75e] px-8 py-3 text-[#14251f] transition hover:bg-[#ffe28a]">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 flex-none" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" />
      </svg>
      <span className="text-xl font-bold leading-[2.1]" style={ur}>ایپ ڈاؤن لوڈ کریں</span>
    </a>
  );
}

function Phone({ name, alt, eager }) {
  return (
    <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[2rem] border-[7px] border-[#14251f] bg-[#14251f]">
      <img src={`/test-prep/${name}.webp`} alt={alt} width={585} height={1200} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-[1.5rem]" />
    </div>
  );
}

export default function TestPrepPage() {
  return (
    <>
    <div dir="rtl" lang="ur" className="bg-[#eef3ef] text-right text-[#14251f]">
      <section className="border-b-[14px] border-[#c98d4e] bg-[#17463b] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <nav dir="ltr" lang="en" aria-label="Breadcrumb" className="mb-5 text-right text-sm text-[#dcebe3]"><Link href="/" className="underline underline-offset-4">Home</Link> / <Link href="/apps" className="underline underline-offset-4">Apps</Link> / HMT Test Preparation</nav>
            <div className="flex items-center gap-4">
              <img src="/test-prep/icon.png" alt="" width={64} height={64} className="h-16 w-16 rounded-2xl ring-1 ring-white/30" />
              <p dir="ltr" lang="en" className="text-left"><span className="block text-xl font-bold sm:text-2xl">HMT Test Preparation</span><span className="block text-sm text-[#dcebe3]">ETEA teaching tests: PST, CT, TT, AT, SST</span></p>
            </div>
            <h1 className="mt-6 text-[1.7rem] font-bold leading-[2.1] sm:text-5xl sm:leading-[2]" style={ur}>ٹیچنگ کے ٹیسٹ کی تیاری<br />رٹ کر نہیں، سمجھ کر</h1>
            <p className="mt-3 max-w-xl text-lg leading-[2.4] text-[#dcebe3]" style={ur}>
              خیبر پختونخوا کی 10 ٹیچنگ پوسٹوں اور کمپیوٹر آپریٹر کے لیے ایک ایپ۔ 69 پچھلے پیپروں کے سوال، ہر جواب کی وجہ اردو میں، اور ریاضی قدم بہ قدم۔
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DownloadButton />
              <a href="#install" className="px-2 text-lg leading-[2.2] underline underline-offset-8" style={ur}>انسٹال کا طریقہ</a>
              <a href="#video" className="px-2 text-lg leading-[2.2] underline underline-offset-8" style={ur}>ویڈیو دیکھیں</a>
            </div>
            <p className="mt-4 text-lg leading-[2.2]" style={ur}>2 دن مفت، پھر 1,000 روپے ایک بار<br />دو فون ایک ساتھ: 1,500 روپے</p>
            <p dir="ltr" className="text-right text-sm text-[#dcebe3]">Version {VERSION} · {SIZE} · Android 7 or newer</p>
          </div>
          <Phone name="home" alt="ایپ کی پہلی سکرین جس پر آج کے 20 سوال ہیں" eager />
        </div>
      </section>

      <section id="video" className="scroll-mt-4 bg-white">
        <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-14 px-5 py-14 md:grid-cols-2">
          {videos.map((v) => (
            <div key={v.id}>
              <AppVideo id={v.id} cover={v.cover} title={v.title} />
              <h2 className="mt-5 text-2xl font-bold leading-[2.2] sm:text-3xl sm:leading-[2.2]" style={ur}>{v.title}</h2>
              <p className="mt-1 text-lg leading-[2.4] text-[#3f544a]" style={ur}>{v.text}</p>
              <ul className="mt-2 list-disc space-y-1 pr-6 text-lg leading-[2.3] marker:text-[#c98d4e]" style={ur}>
                {v.points.map((l) => <li key={l}>{l}</li>)}
              </ul>
              <a href={`https://youtu.be/${v.id}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-lg leading-[2.2] text-[#17463b] underline underline-offset-8" style={ur}>یوٹیوب پر دیکھیں</a>
              <Link href={v.page} className="mr-6 mt-3 inline-block text-lg leading-[2.2] text-[#17463b] underline underline-offset-8" style={ur}>ویڈیو کی پوری بات لکھی ہوئی</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#dcebe3]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-10 gap-y-4 px-5 py-7">
          <p className="text-xl leading-[2.3]" style={ur}>پہلے ایک چھوٹا ٹیسٹ مفت دے کر دیکھیں: 20 سوال، 18 منٹ، ابھی اسی ویب سائٹ پر۔ نام یا نمبر نہیں لکھنا۔</p>
          <Link href="/test-prep/free-mock-test" className="rounded-xl bg-[#17463b] px-7 py-2 text-lg font-bold leading-[2.2] text-white transition hover:bg-[#0f332b]" style={ur}>مفت ٹیسٹ شروع کریں</Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>آپ کی پوسٹ کون سی ہے؟</h2>
        <p className="mt-2 text-lg leading-[2.4] text-[#3f544a]" style={ur}>پوسٹ پر دبائیں، نصاب اور حل شدہ سوالوں کے نمونے مفت دیکھیں۔</p>
        <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map(([code, name, n]) => {
            // SST-IT and Computer Operator are in the app but have no free page yet
            const page = pageFor(code);
            const row = <>
              <span dir="ltr" className="text-left">
                <span className={`block text-xl font-bold ${page ? "group-hover:underline" : ""}`}>{code}</span>
                <span className="block text-sm text-[#4b6056]">{name}</span>
              </span>
              <span className="flex-none leading-[2.2]" style={ur}><b className="ml-2 font-sans text-xl">{n}</b>پیپر</span>
            </>;
            const box = "flex items-center justify-between gap-4 py-3";
            return <li key={code} className="border-b border-[#cddad2]">{page ? <Link href={`/test-prep/${page.slug}`} className={`group ${box}`}>{row}</Link> : <div className={box}>{row}</div>}</li>;
          })}
        </ul>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>ایپ آپ کو کیسے پڑھاتی ہے</h2>
          <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-5">
            {features.map((f) => (
              <div key={f.img}>
                <Phone name={f.img} alt={f.alt} />
                <h3 className="mt-6 text-xl font-bold leading-[2.2]" style={ur}>{f.title}</h3>
                <p className="mt-1 leading-[2.4] text-[#3f544a]" style={ur}>{f.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-lg leading-[2.4] text-[#3f544a]" style={ur}>آپ کی غلطیاں ایک کاپی میں جمع ہوتی رہتی ہیں اور دوبارہ پوچھی جاتی ہیں۔ ٹیسٹ کی تاریخ لکھ دیں تو ایپ بتاتی ہے کہ روز کتنے سبق پڑھنے ہیں، اور چاہیں تو روز یاد بھی دلاتی ہے۔</p>
        </div>
      </section>

      <section id="questions" className="mx-auto max-w-6xl scroll-mt-4 px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>سوال کہاں سے آئے ہیں</h2>
        <dl className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
          {truth.map(([t, d]) => (
            <div key={t}>
              <dt className="text-xl font-bold leading-[2.2]" style={ur}>{t}</dt>
              <dd className="leading-[2.4] text-[#3f544a]" style={ur}>{d}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 rounded-2xl bg-[#dcebe3] p-6">
          <p className="text-lg leading-[2.4]" style={ur}>جوابات اور وضاحتیں ہم نے خود تیار کی ہیں، یہ کسی ادارے کی سرکاری آنسر کی نہیں۔ کہیں غلطی نظر آئے تو ضرور بتائیں، ہم اگلے ورژن میں درست کریں گے۔ دینی مسئلے میں اپنے عالم سے پوچھیں۔</p>
          <a href={MISTAKE} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-lg font-bold leading-[2.2] text-[#17463b] underline underline-offset-8" style={ur}>غلطی واٹس ایپ پر بتائیں</a>
        </div>
      </section>

      <section id="install" className="scroll-mt-4 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>انسٹال کرنے کا طریقہ</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(([t, d, en], i) => (
              <li key={t}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#17463b] text-xl font-extrabold text-white">{["۱", "۲", "۳"][i]}</span>
                <h3 className="mt-3 text-xl font-bold leading-[2.2]" style={ur}>{t}</h3>
                <p className="leading-[2.4] text-[#3f544a]" style={ur}>{d}</p>
                <p dir="ltr" className="mt-1 text-right text-sm font-semibold">{en}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>عام سوالات</h2>
        <div className="mt-4 divide-y divide-[#cddad2]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-3">
              <summary className="cursor-pointer text-lg font-bold leading-[2.4]" style={ur}>{q}</summary>
              <p className="pb-2 leading-[2.4] text-[#3f544a]" style={ur}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="border-t-[14px] border-[#c98d4e] bg-[#17463b] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>دو دن مفت پڑھ کر دیکھیں</h2>
          <DownloadButton />
          <div className="flex flex-wrap justify-center gap-3">
            <a href={BUY} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>خریدنے یا مدد کے لیے واٹس ایپ کریں</a>
            <a href={SHARE} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>کسی امیدوار کو بھیجیں</a>
          </div>
        </div>
      </section>
    </div>
    <InEnglish />
    <AppInfo slug="test-prep" />
    </>
  );
}
