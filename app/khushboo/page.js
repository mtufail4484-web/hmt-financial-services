const APK = "/khushboo/HMT-Khushboo.apk";
const VERSION = "0.2.2";
const SIZE = "655 KB";
const BUY = "https://wa.me/923422981356?text=" + encodeURIComponent("السلام علیکم! مجھے HMT Khushboo ایپ خریدنی ہے، مدد چاہیے۔");
const SHARE = "https://wa.me/?text=" + encodeURIComponent("عطر اور پرفیوم کی دکان کا پورا حساب موبائل میں\nhttps://www.hmtfinancialservices.com/khushboo");
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };

const features = [
  { img: "mix", alt: "پرفیوم بنانے کی سکرین جس میں ہر عطر اور سپرٹ کی مقدار لکھی ہے", title: "کتنا عطر، کتنی سپرٹ", text: "خوشبو، بوتل کا سائز اور فیصد چنیں۔ ایپ بتا دے گی کہ ہر عطر کتنے ملی لیٹر ڈالنا ہے۔ گاہک کا نسخہ محفوظ کر لیں، اگلی بار وہی خوشبو بنے گی۔" },
  { img: "stock", alt: "مال کی فہرست جس میں ہر عطر کی باقی مقدار اور تولے کا ریٹ ہے", title: "تولہ، ملی لیٹر اور بوتلیں", text: "عطر تولے یا کلو میں خریدیں اور ملی لیٹر میں بیچیں، باقی مال ایپ خود نکالتی ہے۔ خالی بوتلیں، بخور اور تیار پرفیوم بھی اسی فہرست میں۔ مال کم ہو تو پہلے خبر مل جاتی ہے۔" },
  { img: "discount", alt: "بل کی سکرین جس میں فیصد کے حساب سے رعایت لگی ہے", title: "رعایت روپوں یا فیصد میں", text: "پورے بل پر رعایت دیں، یا پرانے گاہک کی مستقل رعایت ایک بار لکھ دیں۔ ملازم کتنی رعایت دے سکتا ہے، یہ حد آپ مقرر کریں۔" },
  { img: "khata", alt: "گاہک کا کھاتہ جس میں بل، وصولی اور بقایا کے خانے ہیں", title: "گاہک اور سپلائر کا کھاتہ", text: "ہر بل، ہر وصولی اور ہر لائن کے ساتھ بقایا۔ واٹس ایپ پر یاد دہانی ایک بٹن سے چلی جاتی ہے۔" },
  { img: "report", alt: "منافع اور رپورٹ کی سکرین", title: "اصل منافع، خرچ نکال کر", text: "مال کی لاگت، ٹیسٹر، ضائع عطر اور دکان کے خرچے نکال کر جو بچے وہی منافع۔ کون سی خوشبو زیادہ کماتی ہے، یہ بھی سامنے۔" },
  { img: "logo", alt: "سیٹنگ کی سکرین جہاں دکان کا لوگو اور نام لگتا ہے", title: "آپ کا لوگو، آپ کا نام", text: "دکان کا لوگو، نام، فون اور پتہ لگائیں۔ یہ ایپ میں، ہر بل پر اور ہر کھاتے پر نظر آتا ہے۔" },
];

const papers = [
  { img: "bill", w: 1100, h: 998, alt: "بل کا نمونہ جس میں خوشبو، مقدار، رعایت، وصول رقم اور بقایا لکھا ہے", title: "ہر فروخت کا بل", text: "تصویر یا PDF، واٹس ایپ پر بھیجنے کے لیے تیار۔ رعایت، وصول رقم اور بقایا الگ الگ لکھا ہوتا ہے۔" },
  { img: "khata-page", w: 1100, h: 998, alt: "گاہک کے A4 کھاتے کا اوپر والا حصہ", title: "گاہک کا پورا کھاتہ", text: "A4 صفحے پر PDF، پرنٹ کے لیے۔ پورا کھاتہ، یہ مہینہ یا پچھلے تین مہینے چن سکتے ہیں۔" },
];

const steps = [
  ["ڈاؤن لوڈ کریں", "اس صفحے کا سنہرا بٹن دبائیں۔ فون پوچھے کہ یہ فائل رکھنی ہے یا نہیں تو “Download anyway” دبا دیں۔"],
  ["انسٹال کریں", "فائل کھولیں۔ فون پہلی بار “Install unknown apps” کی اجازت مانگے گا، اسے آن کر کے “Install” دبائیں۔"],
  ["دکان کا نام لکھیں", "پہلی بار انٹرنیٹ کھلا رکھیں، تاکہ دو مفت دن شروع ہو جائیں۔ صرف دیکھنا ہو تو نمونے کی دکان کھول لیں۔"],
];

const faqs = [
  ["کیا یہ مفت ہے؟", "پہلے 2 دن مفت ہیں اور سب کچھ کھلا ہوتا ہے۔ اس کے بعد قیمت 1,500 روپے ہے، ایک فون کے لیے، صرف ایک بار۔ رقم بھیجنے کے اکاؤنٹ ایپ میں “مکمل ایپ” والے صفحے پر لکھے ہیں۔ رسید اور فون کا کوڈ واٹس ایپ پر بھیجیں، چابی وہیں ملتی ہے۔"],
  ["دو دن بعد میرے حساب کا کیا ہو گا؟", "آپ کا حساب محفوظ رہتا ہے۔ پرانے بل، کھاتے اور رپورٹ دیکھ سکتے ہیں اور بیک اپ بھی لے سکتے ہیں۔ نیا بل اور نیا اندراج چابی لگانے پر کھلتا ہے۔"],
  ["چابی کتنے فون پر چلتی ہے؟", "ایک چابی ایک فون کے لیے ہے۔ اسی فون پر ایپ دوبارہ لگائیں تو وہی چابی پھر چلے گی۔"],
  ["کیا انٹرنیٹ ضروری ہے؟", "صرف پہلی بار، مفت دن شروع کرنے کے لیے۔ اس کے بعد سارا کام انٹرنیٹ کے بغیر ہوتا ہے۔ بل واٹس ایپ پر بھیجنے کے لیے انٹرنیٹ چاہیے۔"],
  ["ایک تولہ کتنے ملی لیٹر گنا جاتا ہے؟", "شروع میں 12 ملی لیٹر۔ آپ کی دکان کا رواج الگ ہو تو سیٹنگ میں 11.66 یا 10 چن لیں۔"],
  ["کیا ملازم منافع دیکھ سکتا ہے؟", "مالک کا پن لگا دیں تو ملازم صرف بل بنا سکتا ہے۔ لاگت، منافع اور خریداری اس سے چھپ جاتی ہے۔"],
  ["فون گم یا خراب ہو جائے تو؟", "حساب صرف آپ کے فون میں ہوتا ہے، اس لیے ہر ہفتے بیک اپ اپنے واٹس ایپ یا گوگل ڈرائیو پر رکھیں۔ نئے فون میں وہی فائل کھولنے سے سارا حساب واپس آ جاتا ہے۔ نئے فون کے لیے نئی چابی چاہیے ہو گی۔"],
  ["فون خبردار کیوں کرتا ہے؟", "اینڈرائیڈ ہر اُس ایپ پر یہ پیغام دکھاتا ہے جو Play Store کے بجائے کسی ویب سائٹ سے لی جائے۔ ایپ ہمیشہ اسی صفحے سے لیں۔"],
  ["کیا یہ آئی فون پر چلتی ہے؟", "نہیں، یہ صرف اینڈرائیڈ 7 یا اس سے نئے فون کے لیے ہے۔"],
];

function DownloadButton() {
  return (
    <a href={APK} download="HMT-Khushboo.apk" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#e0a03a] px-8 py-4 text-[#2c0f1e] shadow-lg transition hover:bg-[#eab054]">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 flex-none" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" />
      </svg>
      <span className="text-xl leading-[2]" style={ur}>ایپ ڈاؤن لوڈ کریں</span>
    </a>
  );
}

function Phone({ name, alt, eager }) {
  return (
    <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[2rem] border-[7px] border-[#1d0a14] bg-[#1d0a14] shadow-2xl">
      <img src={`/khushboo/${name}.webp`} alt={alt} width={585} height={1266} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-[1.5rem]" />
    </div>
  );
}

export default function KhushbooPage() {
  return (
    <div dir="rtl" lang="ur" className="bg-[#faf6f8] text-right text-[#2c1521]">
      <section className="bg-[#4a1f35] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <div className="flex items-center gap-4">
              <img src="/khushboo/icon.png" alt="" width={64} height={64} className="h-16 w-16 rounded-2xl ring-1 ring-white/30" />
              <p dir="ltr" className="text-2xl font-bold">HMT Khushboo</p>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[2] sm:text-5xl sm:leading-[2]" style={ur}>عطر اور پرفیوم کی دکان کا پورا حساب</h1>
            <p className="mt-3 max-w-xl text-lg leading-[2.4] text-[#f6e6ee]" style={ur}>
              تولے کا عطر ہو یا سپرے پرفیوم، بل بنائیں، خوشبو ملائیں، مال گنیں، اُدھار لکھیں اور روز کا منافع دیکھیں۔ اردو اور انگریزی میں۔
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DownloadButton />
              <a href="#install" className="px-2 text-lg leading-[2.2] underline underline-offset-8" style={ur}>انسٹال کا طریقہ</a>
            </div>
            <p className="mt-4 text-lg leading-[2.2]" style={ur}>2 دن مفت آزمائیں، پھر 1,500 روپے صرف ایک بار</p>
            <p dir="ltr" className="text-right text-sm text-[#f0d9e4]">Version {VERSION} · {SIZE} · Android 7 or newer</p>
          </div>
          <Phone name="home" alt="ہوم سکرین جس میں آج کی فروخت، منافع، نقد اور اُدھار ہے" eager />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>خوشبو کی دکان کے لیے بنی ہوئی</h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.img}>
              <Phone name={f.img} alt={f.alt} />
              <h3 className="mt-6 text-xl font-bold leading-[2.2]" style={ur}>{f.title}</h3>
              <p className="mt-1 leading-[2.4] text-[#5f4653]" style={ur}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="bill" className="scroll-mt-4 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>بل اور کھاتہ آپ کی دکان کے نام سے</h2>
          <div className="mt-8 grid items-start gap-x-10 gap-y-12 md:grid-cols-2">
            {papers.map((p) => (
              <figure key={p.img}>
                <a href={`/khushboo/${p.img}.webp`} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl shadow-lg ring-1 ring-[#e6d6de]">
                  <img src={`/khushboo/${p.img}.webp`} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" className="block h-auto w-full" />
                </a>
                <figcaption>
                  <h3 className="mt-5 text-xl font-bold leading-[2.2]" style={ur}>{p.title}</h3>
                  <p className="mt-1 leading-[2.4] text-[#5f4653]" style={ur}>{p.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 leading-[2.4] text-[#5f4653]" style={ur}>اس صفحے کی سب تصویریں نمونے کی دکان کی ہیں، نام اور رقمیں فرضی ہیں۔ بڑا دیکھنے کے لیے بل یا کھاتے پر دبائیں۔</p>
        </div>
      </section>

      <section id="install" className="scroll-mt-4 bg-[#f3e6ec]">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>انسٹال کرنے کا طریقہ</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#4a1f35] text-xl font-extrabold text-white">{["۱", "۲", "۳"][i]}</span>
                <h3 className="mt-3 text-xl font-bold leading-[2.2]" style={ur}>{t}</h3>
                <p className="leading-[2.4] text-[#5f4653]" style={ur}>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>عام سوالات</h2>
        <div className="mt-4 divide-y divide-[#e6d6de]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-3">
              <summary className="cursor-pointer text-lg font-bold leading-[2.4]" style={ur}>{q}</summary>
              <p className="pb-2 leading-[2.4] text-[#5f4653]" style={ur}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#4a1f35] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>اپنی دکان پر 2 دن چلا کر دیکھیں</h2>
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
