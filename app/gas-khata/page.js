import TrainingVideo from "./TrainingVideo";

const APK = "/gas-khata/Gas-Khata.apk";
const VIDEO = "MfFBHV4MSLI";
const VERSION = "3.9.1";
const SIZE = "7.4 MB";
const BUY = "https://wa.me/923422981356?text=" + encodeURIComponent("السلام علیکم! مجھے گیس کھاتہ ایپ کے بارے میں معلومات چاہییں۔");
const SHARE = "https://wa.me/?text=" + encodeURIComponent("گیس کھاتہ: ایل پی جی دکان کا پورا حساب موبائل میں\nhttps://www.hmtfinancialservices.com/gas-khata");
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };

const features = [
  {
    img: "amount",
    alt: "گیس فروخت کی سکرین جس میں کلو یا روپے چنتے ہیں",
    title: "کلو یا روپے، دونوں سے فروخت",
    text: "ایک سکرین پر ایک سوال اور بڑے بٹن۔ ریٹ اور رقم کا حساب ایپ خود کرتی ہے۔",
  },
  {
    img: "stock",
    alt: "سلنڈر کی سکرین جس میں ہر قسم کے بھرے، خالی، لگے ہوئے اور گاہکوں کے پاس سلنڈر ٹوٹل کے ساتھ ہیں",
    title: "سلنڈر اور باقی گیس کا حساب",
    text: "کتنے بھرے ہیں، کتنے خالی، کس گاہک کے پاس کون سا ہے اور لگے ہوئے سلنڈر میں کتنی گیس باقی ہے۔ سیکیورٹی کا ریکارڈ بھی ساتھ رہتا ہے۔",
  },
  {
    img: "customers",
    alt: "گاہکوں کی نمبر وار فہرست، کل بقایا اور ہر قسم کے سلنڈر کا ٹوٹل",
    title: "ہر گاہک کا کھاتہ خود بنتا ہے",
    text: "اُدھار اور وصولی ریٹ کے ساتھ لکھی جاتی ہے۔ سب گاہکوں کا کل بقایا اور ان کے پاس ہر قسم کے سلنڈر ایک نظر میں۔ گاہک کو اس کی تصویر یا کوڈ سے فوراً پہچانیں۔ کھاتہ PDF یا تصویر میں نکالیں، اور یاد دہانی یا رسید واٹس ایپ پر بھیجیں۔",
  },
  {
    img: "profit",
    alt: "منافع اور مارجن کی سکرین",
    title: "روز کا منافع مالک کے فون پر",
    text: "خرچ اور لیکیج نکال کر اصل منافع۔ مینیجر پن لگا دیں تو دکان کا عملہ یہ صفحہ نہیں کھول سکتا۔",
  },
];

const lessons = [
  "ایپ انسٹال کرنا اور دکان کا نام لکھنا",
  "دکان کا موجودہ مال اور پرانا اُدھار لکھنا",
  "گیس اور پورے سلنڈر کی فروخت، نقد یا اُدھار",
  "سیکیورٹی، خالی سلنڈر اور وصولی",
  "شام کا حساب اور روز کا منافع",
  "دکان اور مالک کا فون ملانا، اور بیک اپ",
];

const papers = [
  {
    img: "khata",
    w: 1500,
    h: 1042,
    alt: "گاہک کے کھاتے کا نمونہ جس میں تاریخ، ریٹ، رقم، وصولی اور بقایا کے خانے ہیں",
    title: "گاہک کا کھاتہ",
    text: "ہر خریداری کی تاریخ، تعداد اور ریٹ، ہر وصولی، اور ہر لائن کے ساتھ بقایا رقم اور بقایا سلنڈر۔ حساب گاہک کے سامنے صاف رہتا ہے۔",
  },
  {
    img: "bill",
    w: 1100,
    h: 1134,
    alt: "بل کا نمونہ جس میں سلنڈر، ریٹ، سابقہ رقم، وصول رقم اور بقایا لکھا ہے",
    title: "ہر فروخت کا بل",
    text: "سابقہ رقم، اس بل کی رقم، وصولی اور بقایا الگ الگ۔ سلنڈروں کا حساب بھی اسی بل پر۔ اوپر آپ کی دکان کا نام، پتہ اور فون نمبر۔",
  },
  {
    img: "stock-report",
    w: 1500,
    h: 1379,
    wide: true,
    alt: "اسٹاک رپورٹ کا نمونہ جس میں ہر قسم کے بھرے، خالی، لگے ہوئے اور گاہکوں کے پاس سلنڈر لکھے ہیں",
    title: "ہر قسم کے سلنڈر کی اسٹاک رپورٹ",
    text: "کتنے سلنڈر بھرے ہیں، کتنے خالی اور کتنے گاہکوں کے پاس۔ ایجنسی سے کتنے آئے، کتنے فروخت ہوئے اور کتنے خالی واپس ملے، آج کا حساب یا پورے مہینے کا۔",
  },
  {
    img: "accounts-report",
    w: 1500,
    h: 1387,
    wide: true,
    alt: "تمام کھاتوں کی رپورٹ کا نمونہ جس میں ہر گاہک اور سپلائر کی سابقہ رقم، نئے بل، وصولی اور بقایا لکھے ہیں",
    title: "تمام کھاتے ایک ہی رپورٹ میں",
    text: "ہر گاہک اور ہر سپلائر کا بقایا ایک جگہ، ٹوٹل کے ساتھ۔ کل کتنے پیسے لینے ہیں اور کتنے دینے ہیں، کسی بھی تاریخ یا مہینے کا حساب۔ چاہیں تو صرف فعال یا صرف غیر فعال گاہک دیکھیں۔",
  },
];

const steps = [
  ["ڈاؤن لوڈ کریں", "اوپر والا بٹن دبائیں۔ اگر فون پوچھے کہ یہ فائل رکھنی ہے یا نہیں تو Download anyway دبا دیں۔"],
  ["فائل کھولیں", "فون پہلی بار “Install unknown apps” کی اجازت مانگے گا، اسے آن کر دیں اور Install دبائیں۔"],
  ["دکان کا نام لکھیں", "فون میں ایپ کا نام “LPG Agency” نظر آئے گا۔ اسے کھول کر اپنی دکان کا نام لکھیں اور کام شروع کریں۔ پہلے صرف دیکھنا ہو تو نمونے کا ڈیٹا کھول لیں۔"],
];

const faqs = [
  ["کیا یہ مفت ہے؟", "پہلے 5 دن مفت ہیں۔ اس کے بعد ایپ چلانے کے لیے لائسنس کی چاہیے جو ہم سے واٹس ایپ پر ملتی ہے۔ ایپ میں نظر آنے والا فون کوڈ ہمیں بھیج دیں۔"],
  ["کیا انٹرنیٹ ضروری ہے؟", "نہیں، روز کا اندراج انٹرنیٹ کے بغیر چلتا ہے۔ واٹس ایپ پر بھیجنے اور گوگل ڈرائیو کے بیک اپ کے لیے انٹرنیٹ چاہیے۔"],
  ["دکان اور مالک کے فون آپس میں کیسے ملتے ہیں؟", "دونوں فون ایک ہی وائی فائی پر ہوں تو دکان کی انٹریاں مالک کے فون پر آ جاتی ہیں۔"],
  ["فون خبردار کیوں کرتا ہے؟", "اینڈرائیڈ ہر اُس ایپ پر یہ پیغام دکھاتا ہے جو Play Store کے بجائے کسی ویب سائٹ سے لی جائے۔ ایپ ہمیشہ اسی صفحے سے لیں۔"],
  ["نیا ورژن کیسے لگاؤں؟", "پرانی ایپ ڈیلیٹ نہ کریں۔ نئی فائل کھول کر Update یا Install دبا دیں، آپ کا حساب محفوظ رہے گا۔"],
  ["کیا یہ آئی فون پر چلتی ہے؟", "نہیں، یہ صرف اینڈرائیڈ 7 یا اس سے نئے فون کے لیے ہے۔"],
];

function DownloadButton() {
  return (
    <a href={APK} download="Gas-Khata.apk" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#1d8a4c] px-8 py-4 text-white shadow-lg transition hover:bg-[#166d3b]">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 flex-none" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" />
      </svg>
      <span className="text-xl leading-[2]" style={ur}>ایپ ڈاؤن لوڈ کریں</span>
    </a>
  );
}

function Phone({ name, alt, eager }) {
  return (
    <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[2rem] border-[7px] border-[#14202e] bg-[#14202e] shadow-2xl">
      <img src={`/gas-khata/${name}.webp`} alt={alt} width={585} height={1200} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-[1.5rem]" />
    </div>
  );
}

export default function GasKhataPage() {
  return (
    <div dir="rtl" lang="ur" className="bg-[#f5f8fb] text-right text-[#14202e]">
      <section className="bg-[#0f4c81] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <div className="flex items-center gap-4">
              <img src="/gas-khata/icon.png" alt="" width={64} height={64} className="h-16 w-16 rounded-2xl ring-1 ring-white/30" />
              <p className="text-3xl font-bold leading-[2.2]" style={ur}>گیس کھاتہ</p>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[2] sm:text-5xl sm:leading-[2]" style={ur}>ایل پی جی دکان کا پورا حساب آپ کے موبائل میں</h1>
            <p className="mt-3 max-w-xl text-lg leading-[2.4] text-blue-50" style={ur}>
              گیس کی فروخت، سلنڈر، سیکیورٹی، اُدھار، خرچہ اور منافع، سب آسان اردو میں۔ دکان والا اندراج کرے، مالک اپنے فون پر دیکھے۔
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DownloadButton />
              <a href="#install" className="px-2 text-lg leading-[2.2] underline underline-offset-8" style={ur}>انسٹال کا طریقہ</a>
              <a href="#video" className="px-2 text-lg leading-[2.2] underline underline-offset-8" style={ur}>ٹریننگ ویڈیو</a>
            </div>
            <p className="mt-4 text-lg leading-[2.2]" style={ur}>5 دن مفت آزمائیں</p>
            <p dir="ltr" className="text-right text-sm text-blue-100">Version {VERSION} · {SIZE} · Android 7 or newer</p>
          </div>
          <Phone name="home" alt="گیس کھاتہ کی ہوم سکرین" eager />
        </div>
      </section>

      <section id="video" className="scroll-mt-4 bg-[#e3edf6]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>ویڈیو دیکھ کر پوری ایپ سیکھیں</h2>
            <p className="mt-2 max-w-xl text-lg leading-[2.4] text-[#41505f]" style={ur}>سولہ منٹ کی اردو ویڈیو، شروع سے آخر تک۔ دکان کا عملہ بھی اسے دیکھ کر کام شروع کر سکتا ہے۔</p>
            <ul className="mt-4 list-disc space-y-1 pr-6 text-lg leading-[2.3] marker:text-[#1d8a4c]" style={ur}>
              {lessons.map((l) => <li key={l}>{l}</li>)}
            </ul>
            <a href={`https://youtu.be/${VIDEO}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-lg leading-[2.2] text-[#0f4c81] underline underline-offset-8" style={ur}>یوٹیوب پر دیکھیں</a>
          </div>
          <TrainingVideo id={VIDEO} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>یہ آپ کے کس کام آئے گی</h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.img}>
              <Phone name={f.img} alt={f.alt} />
              <h3 className="mt-6 text-xl font-bold leading-[2.2]" style={ur}>{f.title}</h3>
              <p className="mt-1 leading-[2.4] text-[#41505f]" style={ur}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="bill" className="scroll-mt-4 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>بل، کھاتہ اور اسٹاک رپورٹ آپ کی دکان کے نام سے</h2>
          <p className="mt-2 max-w-2xl text-lg leading-[2.4] text-[#41505f]" style={ur}>صاف اردو میں، ایپ خود بناتی ہے۔ ایک بٹن دبائیں اور واٹس ایپ پر بھیج دیں۔</p>
          <div className="mt-8 grid items-start gap-x-10 gap-y-12 lg:grid-cols-[1.45fr_1fr]">
            {papers.map((p) => (
              <figure key={p.img} className={p.wide ? "lg:col-span-2 lg:grid lg:grid-cols-[1.45fr_1fr] lg:items-center lg:gap-x-10" : undefined}>
                <a href={`/gas-khata/${p.img}.webp`} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl shadow-lg ring-1 ring-[#d2dce6]">
                  <img src={`/gas-khata/${p.img}.webp`} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" className="block h-auto w-full" />
                </a>
                <figcaption>
                  <h3 className="mt-5 text-xl font-bold leading-[2.2]" style={ur}>{p.title}</h3>
                  <p className="mt-1 leading-[2.4] text-[#41505f]" style={ur}>{p.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 leading-[2.4] text-[#41505f]" style={ur}>یہ نمونے ہیں، نام اور رقمیں فرضی ہیں۔ بڑا دیکھنے کے لیے تصویر دبائیں۔</p>
        </div>
      </section>

      <section id="install" className="scroll-mt-4 bg-[#e3edf6]">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>انسٹال کرنے کا طریقہ</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#0f4c81] text-xl font-extrabold text-white">{["۱", "۲", "۳"][i]}</span>
                <h3 className="mt-3 text-xl font-bold leading-[2.2]" style={ur}>{t}</h3>
                <p className="leading-[2.4] text-[#41505f]" style={ur}>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>عام سوالات</h2>
        <div className="mt-4 divide-y divide-[#d2dce6]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-3">
              <summary className="cursor-pointer text-lg font-bold leading-[2.4]" style={ur}>{q}</summary>
              <p className="pb-2 leading-[2.4] text-[#41505f]" style={ur}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#0f4c81] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>اپنی دکان پر 5 دن چلا کر دیکھیں</h2>
          <DownloadButton />
          <div className="flex flex-wrap justify-center gap-3">
            <a href={BUY} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>خریدنے یا مدد کے لیے واٹس ایپ کریں</a>
            <a href={SHARE} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>کسی دکان والے کو بھیجیں</a>
          </div>
        </div>
      </section>
    </div>
  );
}
