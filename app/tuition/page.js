const VERSION = "1.0";
const SIZE = "10 MB";
const APK = "/tuition/HMT-Tuition.apk";
const CHANNEL = "https://whatsapp.com/channel/0029Vb8QglDIHphB2UZcLW3H";
const SHARE = "https://wa.me/?text=" + encodeURIComponent("HMT Tuition: ٹیوشن سنٹر کی فیس، حاضری اور ٹیسٹ کا حساب، موبائل ایپ\nhttps://www.hmtfinancialservices.com/tuition");
const HELP = "https://wa.me/923422981356?text=" + encodeURIComponent("السلام علیکم! مجھے HMT Tuition ایپ کے بارے میں بات کرنی ہے۔");
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };

const features = [
  { img: "fee", alt: "ایک طالب علم کی فیس، حاضری اور ٹیسٹ", title: "کس کی فیس باقی ہے، فوراً معلوم", text: "پوری، آدھی یا پیشگی فیس درج کریں۔ پرانا بقایا، رعایت اور اضافی رقم کا حساب ایپ خود رکھتی ہے، اور یاد دہانی واٹس ایپ پر جاتی ہے۔" },
  { img: "att", alt: "روزانہ حاضری کا صفحہ", title: "حاضری ایک منٹ میں", text: "غیر حاضر بچوں پر نشان لگائیں، باقی سب ایک بٹن سے حاضر۔ پھر گھر والوں کو واٹس ایپ پر اطلاع دے دیں۔" },
  { img: "test", alt: "ٹیسٹ کے نمبر اور پوزیشن", title: "ٹیسٹ اور پوزیشن", text: "نمبر لکھیں، پوزیشن خود بن جائے گی۔ نتیجہ ہر گھر الگ بھیجیں یا پورا گروپ میں۔" },
  { img: "report", alt: "والدین کے لیے ماہانہ رپورٹ کا پیغام", title: "والدین کو ماہانہ رپورٹ", text: "حاضری، ٹیسٹ اور فیس ایک ہی پیغام میں تیار۔ آپ صرف بھیجنے کا بٹن دبائیں۔" },
];

const steps = [
  ["ڈاؤن لوڈ کریں", "اس صفحے کا پیلا بٹن دبائیں۔ فائل تقریباً 10 MB ہے۔"],
  ["انسٹال کریں", "ڈاؤن لوڈ ہوئی فائل کھولیں۔ فون پوچھے تو اپنے براؤزر کو ایپ انسٹال کرنے کی اجازت دیں، پھر Install دبائیں۔"],
  ["سنٹر بنائیں", "سنٹر کا نام اور بیچ کی فیس لکھیں، پھر طلبہ شامل کریں یا پوری فہرست ایک ساتھ چسپاں کر دیں۔"],
];

const faqs = [
  ["کیا یہ مفت ہے؟", "پہلے 5 دن مفت ہیں اور سب کچھ کھلا ہے۔ اس کے بعد نیا اندراج کرنے کے لیے لائسنس چاہیے جو ہم سے واٹس ایپ پر ملتا ہے۔ قیمت بھی وہیں پوچھ لیں۔"],
  ["لائسنس کیسے لگتا ہے؟", "ایپ میں لائسنس کا بٹن دبائیں، آپ کا فون کوڈ خود ہمارے واٹس ایپ پیغام میں لکھا آ جائے گا۔ جو جواب ملے اسے کاپی کر کے ایپ میں چسپاں کر دیں۔"],
  ["5 دن بعد میرا ریکارڈ ختم ہو جائے گا؟", "نہیں۔ ریکارڈ محفوظ رہتا ہے، آپ اسے دیکھ سکتے ہیں اور بیک اپ لے سکتے ہیں۔ لائسنس لگتے ہی وہیں سے کام شروع ہو جاتا ہے۔"],
  ["میرا حساب کہاں رہتا ہے؟", "آپ کے اپنے فون میں۔ طلبہ کے نام اور نمبر ہمارے پاس نہیں آتے، اس لیے ہر ہفتے ایپ سے بیک اپ لے کر گوگل ڈرائیو یا واٹس ایپ پر رکھ لیں۔"],
  ["فون بدل لوں تو؟", "نئے فون میں ایپ لگا کر بیک اپ کی فائل چنیں، سارا ریکارڈ واپس آ جائے گا۔ لائسنس فون کے ساتھ جڑا ہوتا ہے، اس لیے نئے فون کا کوڈ ہمیں بھیج دیں۔"],
  ["کیا دو استاد الگ فون سے چلا سکتے ہیں؟", "نہیں، ہر فون کا ریکارڈ الگ ہے۔ زیادہ لوگوں یا کمپیوٹر پر چلانا ہو تو ہمارا School & Madrasa Manager دیکھیں۔"],
  ["فیس بڑھا دوں تو پرانے مہینوں کا حساب خراب ہوگا؟", "نہیں۔ نئی فیس اسی مہینے سے لگتی ہے جو آپ چنیں۔"],
  ["فون خبردار کیوں کرتا ہے؟", "اینڈرائیڈ ہر اُس ایپ پر یہ پیغام دکھاتا ہے جو Play Store کے بجائے کسی ویب سائٹ سے لی جائے۔ ایپ ہمیشہ اسی صفحے سے لیں۔"],
  ["کیا یہ آئی فون پر چلتی ہے؟", "نہیں، یہ صرف اینڈرائیڈ 7 یا اس سے نئے فون کے لیے ہے۔"],
];

function DownloadButton() {
  return (
    <a href={APK} download="HMT-Tuition.apk" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#ffc21a] px-8 py-4 text-[#2b1d00] shadow-lg transition hover:bg-[#ffb000]">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 flex-none" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" />
      </svg>
      <span className="text-xl leading-[2]" style={ur}>5 دن مفت آزمائیں</span>
    </a>
  );
}

function Phone({ name, alt, eager }) {
  return (
    <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[2rem] border-[7px] border-[#191738] bg-[#191738] shadow-2xl">
      <img src={`/tuition/${name}.webp`} alt={alt} width={585} height={1200} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-[1.5rem]" />
    </div>
  );
}

export default function TuitionPage() {
  return (
    <div dir="rtl" lang="ur" className="bg-[#fafafe] text-right text-[#191738]">
      <section className="bg-[#2d2a6e] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <div className="flex items-center gap-4">
              <img src="/tuition/icon.png" alt="" width={64} height={64} className="h-16 w-16 rounded-2xl ring-1 ring-white/30" />
              <p dir="ltr" className="text-2xl font-bold">HMT Tuition</p>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[2] sm:text-5xl sm:leading-[2]" style={ur}>ٹیوشن سنٹر کا پورا رجسٹر موبائل پر</h1>
            <p className="mt-3 max-w-xl text-lg leading-[2.4] text-indigo-50" style={ur}>
              فیس، حاضری اور ٹیسٹ ایک جگہ۔ والدین کو رسید اور ماہانہ رپورٹ واٹس ایپ پر۔ سب کچھ اردو میں، انٹرنیٹ کے بغیر۔
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DownloadButton />
              <a href="#install" className="px-2 text-lg leading-[2.2] underline underline-offset-8" style={ur}>انسٹال کا طریقہ</a>
            </div>
            <p className="mt-4 text-lg leading-[2.2]" style={ur}>5 دن مفت آزمائیں، پھر لائسنس</p>
            <p dir="ltr" className="text-right text-sm text-indigo-100">Version {VERSION} · {SIZE} · Android 7 or newer</p>
          </div>
          <Phone name="home" alt="HMT Tuition کا پہلا صفحہ، ماہانہ فیس کا خلاصہ" eager />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>ایپ کیا کرتی ہے</h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.img}>
              <Phone name={f.img} alt={f.alt} />
              <h3 className="mt-6 text-xl font-bold leading-[2.2]" style={ur}>{f.title}</h3>
              <p className="mt-1 leading-[2.4] text-[#4b4966]" style={ur}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="install" className="scroll-mt-4 bg-[#ecebf9]">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>انسٹال کرنے کا طریقہ</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#2d2a6e] text-xl font-extrabold text-white">{["۱", "۲", "۳"][i]}</span>
                <h3 className="mt-3 text-xl font-bold leading-[2.2]" style={ur}>{t}</h3>
                <p className="leading-[2.4] text-[#4b4966]" style={ur}>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>عام سوالات</h2>
        <div className="mt-4 divide-y divide-[#d6d4ea]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-3">
              <summary className="cursor-pointer text-lg font-bold leading-[2.4]" style={ur}>{q}</summary>
              <p className="pb-2 leading-[2.4] text-[#4b4966]" style={ur}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#2d2a6e] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>اپنے سنٹر پر 5 دن چلا کر دیکھیں</h2>
          <DownloadButton />
          <div className="flex flex-wrap justify-center gap-3">
            <a href={HELP} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>لائسنس یا مدد کے لیے واٹس ایپ کریں</a>
            <a href={CHANNEL} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>ہمارا واٹس ایپ چینل فالو کریں</a>
            <a href={SHARE} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>کسی استاد کو بھیجیں</a>
          </div>
        </div>
      </section>
    </div>
  );
}
