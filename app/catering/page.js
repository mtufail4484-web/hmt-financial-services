const APK = "/catering/HMT-Catering.apk";
const VERSION = "1.0";
const SIZE = "695 KB";
const BUY = "https://wa.me/923422981356?text=" + encodeURIComponent("السلام علیکم! مجھے HMT Catering ایپ خریدنی ہے، مدد چاہیے۔");
const SHARE = "https://wa.me/?text=" + encodeURIComponent("کیٹرنگ اور پکوان سنٹر کا پورا حساب موبائل میں\nhttps://www.hmtfinancialservices.com/catering");
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };

const features = [
  { img: "calendar", alt: "مہینے کا کیلنڈر جس میں ہر دن کی بکنگ نظر آتی ہے", title: "ایک نظر میں پورا مہینہ", text: "کس دن کتنی تقریبات ہیں، کیلنڈر پر سامنے ہیں۔ اس دن پہلے سے بکنگ ہو یا کرسیاں کم پڑ رہی ہوں تو ایپ بکنگ لکھتے وقت بتا دیتی ہے۔" },
  { img: "menu", alt: "نئی بکنگ کی سکرین جس میں فی کس مینو، سامان اور خدمات لکھی ہیں", title: "فی کس مینو یا دیگ کا ریٹ", text: "مہمان لکھیں اور مینو چنیں، رقم خود بن جاتی ہے۔ دیگ، کرسی، ویٹر اور سٹیج بھی اسی بکنگ میں۔ مہمان بڑھ جائیں تو فی کس رقم خود بدل جاتی ہے۔" },
  { img: "dish", alt: "ایک دیگ کا راشن لکھنے کی سکرین", title: "ہر دیگ کا راشن", text: "ایک دیگ میں کیا کیا پڑتا ہے، یہ ایک بار لکھ دیں۔ پھر ہر بکنگ کے راشن کی فہرست اور لاگت کا اندازہ ایپ خود بناتی ہے۔" },
  { img: "khata", alt: "سپلائر کا کھاتہ جس میں مال، ادائیگی اور بقایا کے خانے ہیں", title: "تین طرح کے کھاتے", text: "گاہک سے کتنا لینا ہے، راشن والے کو کتنا دینا ہے، باورچی اور ویٹر کی کتنی مزدوری باقی ہے۔ ہر لائن کے ساتھ بقایا لکھا ہوتا ہے۔" },
  { img: "event", alt: "ایک تقریب کی سکرین جس میں وصولی، لاگت اور متوقع منافع ہے", title: "ہر تقریب کا اپنا منافع", text: "راشن، مزدوری اور خرچہ اسی تقریب پر لکھیں۔ پتا چل جاتا ہے کہ کس شادی میں کتنا بچا اور کہاں خرچ زیادہ ہوا۔" },
  { img: "report", alt: "منافع اور رپورٹ کی سکرین", title: "مہینے کی رپورٹ", text: "آمدنی، راشن، مزدوری اور خرچے الگ الگ، اور آخر میں اصل منافع۔ مہینہ، سال یا شروع سے، جو چاہیں چنیں۔" },
];

const papers = [
  { img: "bill", w: 1100, h: 1100, alt: "کیٹرنگ کے بل کا نمونہ جس میں مینو، سامان، رعایت، وصول رقم اور بقایا لکھا ہے", title: "تخمینہ اور بل", text: "تصویر یا PDF، واٹس ایپ پر بھیجنے کے لیے تیار۔ اوپر آپ کا لوگو اور نام، نیچے آپ کی شرطیں۔" },
  { img: "khata-page", w: 1100, h: 1100, alt: "سپلائر کے A4 کھاتے کا اوپر والا حصہ", title: "پورا کھاتہ ایک صفحے پر", text: "A4 صفحے پر PDF، پرنٹ کے لیے۔ گاہک، سپلائر یا کاریگر، جس کا چاہیں بھیج دیں۔" },
];

const steps = [
  ["ڈاؤن لوڈ کریں", "اس صفحے کا سنہرا بٹن دبائیں۔ فون پوچھے کہ یہ فائل رکھنی ہے یا نہیں تو “Download anyway” دبا دیں۔"],
  ["انسٹال کریں", "فائل کھولیں۔ فون پہلی بار “Install unknown apps” کی اجازت مانگے گا، اسے آن کر کے “Install” دبائیں۔"],
  ["اپنے کام کا نام لکھیں", "پہلی بار انٹرنیٹ کھلا رکھیں، تاکہ دو مفت دن شروع ہو جائیں۔ صرف دیکھنا ہو تو نمونہ کھول لیں۔"],
];

const faqs = [
  ["کیا یہ مفت ہے؟", "پہلے 2 دن مفت ہیں اور سب کچھ کھلا ہوتا ہے۔ اس کے بعد قیمت 1,000 روپے ہے، ایک فون کے لیے، صرف ایک بار۔ رقم بھیجنے کے اکاؤنٹ ایپ میں “مکمل ایپ” والے صفحے پر لکھے ہیں۔ رسید اور فون کا کوڈ واٹس ایپ پر بھیجیں، چابی وہیں ملتی ہے۔"],
  ["دو دن بعد میرے حساب کا کیا ہو گا؟", "آپ کا حساب محفوظ رہتا ہے۔ پرانی بکنگ، بل، کھاتے اور رپورٹ دیکھ سکتے ہیں اور بیک اپ بھی لے سکتے ہیں۔ نئی بکنگ اور نیا اندراج چابی لگانے پر کھلتا ہے۔"],
  ["چابی کتنے فون پر چلتی ہے؟", "ایک چابی ایک فون کے لیے ہے۔ اسی فون پر ایپ دوبارہ لگائیں تو وہی چابی پھر چلے گی۔"],
  ["کیا انٹرنیٹ ضروری ہے؟", "صرف پہلی بار، مفت دن شروع کرنے کے لیے۔ اس کے بعد سارا کام انٹرنیٹ کے بغیر ہوتا ہے۔ بل واٹس ایپ پر بھیجنے کے لیے انٹرنیٹ چاہیے۔"],
  ["میں صرف دیگیں پکاتا ہوں، کیا یہ میرے کام کی ہے؟", "جی ہاں۔ بکنگ میں صرف دیگ اور اس کا ریٹ لکھیں۔ مہمان، سامان اور خدمات لکھنا ضروری نہیں۔"],
  ["باورچی کو کیا بھیجوں؟", "ہر بکنگ کی “کچن پرچی” بھیج دیں۔ اس پر کھانا، دیگوں کی گنتی، راشن اور سامان لکھا ہوتا ہے، قیمت کوئی نہیں ہوتی۔"],
  ["کیا ملازم منافع دیکھ سکتا ہے؟", "مالک کا پن لگا دیں تو ملازم بکنگ، وصولی اور خرچہ لکھ سکتا ہے۔ لاگت، منافع، ریٹ کی تبدیلی اور منسوخی اس سے چھپ جاتی ہے۔"],
  ["فون گم یا خراب ہو جائے تو؟", "حساب صرف آپ کے فون میں ہوتا ہے، اس لیے ہر ہفتے بیک اپ اپنے واٹس ایپ یا گوگل ڈرائیو پر رکھیں۔ نئے فون میں وہی فائل کھولنے سے سارا حساب واپس آ جاتا ہے۔ نئے فون کے لیے نئی چابی چاہیے ہو گی۔"],
  ["فون خبردار کیوں کرتا ہے؟", "اینڈرائیڈ ہر اُس ایپ پر یہ پیغام دکھاتا ہے جو Play Store کے بجائے کسی ویب سائٹ سے لی جائے۔ ایپ ہمیشہ اسی صفحے سے لیں۔"],
  ["کیا یہ آئی فون پر چلتی ہے؟", "نہیں، یہ صرف اینڈرائیڈ 7 یا اس سے نئے فون کے لیے ہے۔"],
];

function DownloadButton() {
  return (
    <a href={APK} download="HMT-Catering.apk" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#e79f35] px-8 py-4 text-[#2b1a10] shadow-lg transition hover:bg-[#f2b754]">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 flex-none" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" />
      </svg>
      <span className="text-xl leading-[2]" style={ur}>ایپ ڈاؤن لوڈ کریں</span>
    </a>
  );
}

function Phone({ name, alt, eager }) {
  return (
    <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[2rem] border-[7px] border-[#061b18] bg-[#061b18] shadow-2xl">
      <img src={`/catering/${name}.webp`} alt={alt} width={585} height={1266} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-[1.5rem]" />
    </div>
  );
}

export default function CateringPage() {
  return (
    <div dir="rtl" lang="ur" className="bg-[#f4f8f6] text-right text-[#14302b]">
      <section className="bg-[#12403a] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <div className="flex items-center gap-4">
              <img src="/catering/icon.png" alt="" width={64} height={64} className="h-16 w-16 rounded-2xl ring-1 ring-white/30" />
              <p dir="ltr" className="text-2xl font-bold">HMT Catering</p>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[2] sm:text-5xl sm:leading-[2]" style={ur}>کیٹرنگ اور پکوان سنٹر کا پورا حساب</h1>
            <p className="mt-3 max-w-xl text-lg leading-[2.4] text-[#dff0ea]" style={ur}>
              شادی ہو یا دفتر کی دعوت، بکنگ لکھیں، دیگوں کا راشن نکالیں، ایڈوانس اور بقایا سنبھالیں اور ہر تقریب کا منافع دیکھیں۔ اردو اور انگریزی میں۔
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DownloadButton />
              <a href="#install" className="px-2 text-lg leading-[2.2] underline underline-offset-8" style={ur}>انسٹال کا طریقہ</a>
            </div>
            <p className="mt-4 text-lg leading-[2.2]" style={ur}>2 دن مفت آزمائیں، پھر 1,000 روپے صرف ایک بار</p>
            <p dir="ltr" className="text-right text-sm text-[#cfe5de]">Version {VERSION} · {SIZE} · Android 7 or newer</p>
          </div>
          <Phone name="home" alt="ہوم سکرین جس میں اگلی تقریب، مہینے کا منافع اور لینا دینا ہے" eager />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>کیٹرنگ کے کام کے لیے بنی ہوئی</h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.img}>
              <Phone name={f.img} alt={f.alt} />
              <h3 className="mt-6 text-xl font-bold leading-[2.2]" style={ur}>{f.title}</h3>
              <p className="mt-1 leading-[2.4] text-[#47605a]" style={ur}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="bill" className="scroll-mt-4 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>بل اور کھاتہ آپ کے اپنے نام سے</h2>
          <div className="mt-8 grid items-start gap-x-10 gap-y-12 md:grid-cols-2">
            {papers.map((p) => (
              <figure key={p.img}>
                <a href={`/catering/${p.img}.webp`} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl shadow-lg ring-1 ring-[#d3e2dd]">
                  <img src={`/catering/${p.img}.webp`} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" className="block h-auto w-full" />
                </a>
                <figcaption>
                  <h3 className="mt-5 text-xl font-bold leading-[2.2]" style={ur}>{p.title}</h3>
                  <p className="mt-1 leading-[2.4] text-[#47605a]" style={ur}>{p.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 leading-[2.4] text-[#47605a]" style={ur}>اس صفحے کی سب تصویریں نمونے کے حساب کی ہیں، نام اور رقمیں فرضی ہیں۔ بڑا دیکھنے کے لیے بل یا کھاتے پر دبائیں۔</p>
        </div>
      </section>

      <section id="install" className="scroll-mt-4 bg-[#e3efeb]">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>انسٹال کرنے کا طریقہ</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#12403a] text-xl font-extrabold text-white">{["۱", "۲", "۳"][i]}</span>
                <h3 className="mt-3 text-xl font-bold leading-[2.2]" style={ur}>{t}</h3>
                <p className="leading-[2.4] text-[#47605a]" style={ur}>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>عام سوالات</h2>
        <div className="mt-4 divide-y divide-[#d3e2dd]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-3">
              <summary className="cursor-pointer text-lg font-bold leading-[2.4]" style={ur}>{q}</summary>
              <p className="pb-2 leading-[2.4] text-[#47605a]" style={ur}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#12403a] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>اپنے کام میں 2 دن چلا کر دیکھیں</h2>
          <DownloadButton />
          <div className="flex flex-wrap justify-center gap-3">
            <a href={BUY} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>خریدنے یا مدد کے لیے واٹس ایپ کریں</a>
            <a href={SHARE} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>کسی کیٹرنگ والے کو بھیجیں</a>
          </div>
        </div>
      </section>
    </div>
  );
}
