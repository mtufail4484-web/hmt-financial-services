const APK = "/urdu-writer/HMT-Urdu-Writer.apk";
const VIDEO = "BmWl2ttXwtY";
const TRAINING = "GIE3LuhT9kA";
const CHANNEL = "https://whatsapp.com/channel/0029Vb8QglDIHphB2UZcLW3H";
const SHARE = "https://wa.me/?text=" + encodeURIComponent("HMT Urdu Writer: اردو لکھنے، PDF، ایکسل اور روز کے کاموں کی مفت ایپ\nhttps://www.hmtfinancialservices.com/urdu-writer");
const HELP = "https://wa.me/923422981356?text=" + encodeURIComponent("السلام علیکم! مجھے HMT Urdu Writer کے بارے میں مدد چاہیے۔");
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };

const features = [
  {
    img: "write",
    alt: "نستعلیق میں اردو تحریر اور ایپ کا اپنا کی بورڈ",
    title: "خوبصورت نستعلیق میں لکھیں",
    text: "اردو کی بورڈ ایپ کے اندر ہی موجود ہے۔ تحریر اصل صفحے پر نظر آتی ہے، سیدھا یا آڑا، A4 سے A5 تک۔ ٹیبل، تصویر، بارڈر اور صفحہ نمبر بھی لگائیں۔",
  },
  {
    img: "link",
    alt: "تحریر میں لنک لگانے کا خانہ",
    title: "نیا: تحریر میں لنک لگائیں",
    text: "کسی بھی لفظ یا تصویر پر ویب سائٹ، یوٹیوب، واٹس ایپ، فون نمبر یا ای میل کا لنک لگائیں۔ PDF اور Word میں بھی لنک دبانے سے کھلتا ہے۔",
  },
  {
    img: "pdfedit",
    alt: "پی ڈی ایف پر نشان، اردو تحریر اور دستخط",
    title: "PDF میں تبدیلی کریں",
    text: "لکھے ہوئے الفاظ بدلیں، اردو تحریر لکھیں، نشان لگائیں، دستخط اور تصویر ڈالیں۔ صفحے آگے پیچھے کریں یا ہٹائیں، صفحہ نمبر اور واٹر مارک لگائیں۔ اصل فائل نہیں بدلتی۔",
  },
  {
    img: "cover",
    alt: "اردو میں کتاب کا تیار سرورق",
    title: "کتاب کا سرورق اور ڈیزائن",
    text: "نام لکھیں اور سرورق تیار۔ 20 ڈیزائن: کتاب کا سرورق، اسائنمنٹ کا پہلا صفحہ، سند، دعوت نامہ، پوسٹر اور لیٹر ہیڈ۔ رنگ اور الفاظ خود بدلیں۔",
  },
  {
    img: "cv",
    alt: "اردو میں کوائف نامے کا تیار فارمیٹ",
    title: "تیار نمونے، بس خالی جگہ پُر کریں",
    text: "اردو اور انگریزی CV، درخواست، خط، نوٹس، رسید، غزل اور سوالیہ پرچہ۔",
  },
  {
    img: "save",
    alt: "پی ڈی ایف، ورڈ اور تصویر کی صورت میں محفوظ کرنے کا مینو",
    title: "PDF، Word یا تصویر میں محفوظ کریں",
    text: "ایک بٹن دبائیں اور فائل واٹس ایپ پر بھیجنے یا پرنٹ کرنے کے لیے تیار۔",
  },
  {
    img: "rack",
    alt: "موبائل کی پی ڈی ایف کتابیں الماری میں",
    title: "موبائل کی ساری PDF ایک الماری میں",
    text: "ایک بار اجازت دیں، پھر آپ کے فون کی PDF، Word اور Excel فائلیں سرورق کے ساتھ ایک جگہ نظر آئیں گی۔",
  },
  {
    img: "reader",
    alt: "پی ڈی ایف ریڈر میں کھلی ہوئی کتاب",
    title: "آرام سے پڑھیں",
    text: "ایپ یاد رکھتی ہے کہ آپ کس صفحے پر تھے۔ بک مارک، زوم، نائٹ موڈ، اور کئی PDF کو جوڑ کر ایک بنانے کی سہولت۔",
  },
  {
    img: "sheet",
    alt: "ایپ کی اردو ایکسل شیٹ میں خرچ کا حساب اور کل رقم",
    title: "ایکسل شیٹ، اردو میں بھی",
    text: "Excel فائلیں کھولیں یا نئی شیٹ بنائیں، جمع خود ہو جائے گی۔ رزلٹ شیٹ، حاضری، ٹائم ٹیبل، فیس رجسٹر، کھاتہ، بل، ادھار اور گھریلو بجٹ کے نمونے تیار ہیں۔",
  },
  {
    img: "todo",
    alt: "کرنے کے کاموں کی فہرست جس میں ایک کام پر الارم لگا ہے",
    title: "کام کی فہرست اور الارم",
    text: "روز کے کام لکھیں اور وقت لگا دیں، فون الارم یا ہلکی آواز سے یاد دلائے گا۔ فہرست واٹس ایپ پر بھیجیں یا پرنٹ کر لیں۔",
  },
];

const lessons = [
  "ایپ انسٹال کرنا اور اردو کی بورڈ",
  "درخواست اور CV تیار کرنا",
  "PDF بنا کر واٹس ایپ پر بھیجنا",
  "ایکسل شیٹ اور کاموں کے الارم",
  "تصویر سے اردو متن اور بیک اپ",
];

const otherApps = [
  ["pos", "دکان کا حساب", "بل، سٹاک، اُدھار اور روز کا منافع"],
  ["committee", "کمیٹی", "قسطیں، قرعہ اندازی اور ادائیگی"],
  ["doodh", "دودھ کی دکان", "روز کی ترسیل اور ماہانہ بل"],
  ["tuition", "ٹیوشن سینٹر", "فیس، حاضری اور والدین کی رپورٹ"],
  ["ghar", "گھر کا حساب", "دودھ، ماسی، بجلی اور روز کا خرچ"],
  ["darzi", "درزی", "ناپ، آرڈر اور سلائی کی تاریخ"],
];

const steps = [
  ["ڈاؤن لوڈ کریں", "اوپر والا سبز بٹن دبائیں۔ اگر فون پوچھے کہ یہ فائل رکھنی ہے یا نہیں تو Download anyway دبا دیں۔"],
  ["فائل کھولیں", "ڈاؤن لوڈ مکمل ہونے پر فائل کھولیں۔ فون پہلی بار “Install unknown apps” کی اجازت مانگے گا، اسے آن کر دیں۔"],
  ["Install دبائیں", "ایپ لگ جائے تو کھولیں اور لکھنا شروع کریں۔"],
];

const faqs = [
  ["فون خبردار کیوں کرتا ہے؟", "اینڈرائیڈ ہر اُس ایپ پر یہ پیغام دکھاتا ہے جو Play Store کے بجائے کسی ویب سائٹ سے لی جائے۔ ایپ ہمیشہ اسی صفحے سے ڈاؤن لوڈ کریں، کسی اور جگہ سے نہیں۔"],
  ["کیا انٹرنیٹ ضروری ہے؟", "ڈاؤن لوڈ کے علاوہ صرف “Text from photo” کے لیے۔ لکھنا، پڑھنا اور PDF بنانا انٹرنیٹ کے بغیر چلتا ہے، اور آپ کی تحریریں آپ کے فون ہی میں رہتی ہیں۔"],
  ["تصویر سے متن (OCR) کیسے نکالوں؟", "PDF rack میں اوپر اوزار کے نشان پر دبائیں اور “Text from photo” چنیں، پھر صفحے کی صاف تصویر دیں۔ تصویر پڑھنے کے لیے گوگل کو بھیجی جاتی ہے، اس لیے شناختی کارڈ یا نجی کاغذات کی تصویر نہ دیں۔ متن ایک بار خود بھی پڑھ لیں۔"],
  ["فائلوں کی اجازت کیوں مانگتی ہے؟", "تاکہ آپ کے فون کی PDF، Word اور Excel فائلیں الماری میں دکھا سکے۔ اجازت نہ دیں تو بھی لکھنے کا کام چلتا رہے گا۔"],
  ["Excel کی کون سی چیزیں نہیں کھلتیں؟", "عام شیٹیں، فارمولے، رنگ اور بارڈر کھل جاتے ہیں۔ چارٹ، تصویریں، میکرو اور پاس ورڈ والی فائلیں نہیں۔ آپ کی اصل فائل تبدیل نہیں ہوتی، ایپ اس کی کاپی پر کام کرتی ہے۔"],
  ["لنک کیسے لگاؤں؟", "لفظ کو دبا کر چنیں، “Insert” میں “Link” دبائیں اور پتا لکھ دیں۔ پہلے سے بنی PDF میں پنسل والے بٹن سے کھول کر “Link” چنیں اور لفظ پر دبائیں۔ تحریر کو تصویر کی صورت میں بھیجیں تو لنک نہیں کھلتا، اس لیے PDF بھیجیں۔"],
  ["کیا ہر PDF میں الفاظ بدل سکتے ہیں؟", "عام PDF میں جی ہاں: پنسل والے بٹن سے کھولیں، “Change text” چنیں اور سطر پر دبائیں۔ کچھ اردو PDF میں پرانے الفاظ پڑھے نہیں جاتے، وہاں سطر دوبارہ لکھنی پڑتی ہے۔ سکین کی ہوئی PDF میں “Cover” سے پرانا لفظ چھپا کر “Add text” سے نیا لکھیں۔ پاس ورڈ والی یا محفوظ کی گئی PDF نہیں بدلی جا سکتی۔"],
  ["الارم نہیں بجا، کیا کروں؟", "ایپ کو نوٹیفکیشن کی اجازت دیں اور فون کی الارم والی آواز دیکھیں۔ Xiaomi، Infinix، Tecno، Oppo اور Vivo جیسے فون میں ایپ کی بیٹری سیٹنگ کو No restrictions کر دیں۔"],
  ["نیا ورژن کیسے لگاؤں؟", "پرانی ایپ ڈیلیٹ نہ کریں۔ نئی فائل کھول کر Update یا Install دبا دیں، تحریریں محفوظ رہیں گی۔"],
  ["کیا یہ آئی فون پر چلتی ہے؟", "نہیں، یہ ایپ صرف اینڈرائیڈ 7 یا اس سے نئے فون کے لیے ہے۔"],
];

function DownloadButton() {
  return (
    <a href={APK} download="HMT-Urdu-Writer.apk" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#0f6b4f] px-8 py-4 text-white shadow-lg shadow-emerald-900/20 transition hover:bg-[#0a5039]">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 flex-none" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" />
      </svg>
      <span className="text-xl leading-[2]" style={ur}>مفت ڈاؤن لوڈ کریں</span>
    </a>
  );
}

function Phone({ name, alt, eager }) {
  return (
    <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[2rem] border-[7px] border-[#15241d] bg-[#15241d] shadow-2xl">
      <img src={`/urdu-writer/${name}.webp`} alt={alt} width={585} height={1200} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-[1.5rem]" />
    </div>
  );
}

export default function UrduWriterPage() {
  return (
    <div dir="rtl" lang="ur" className="bg-[#f6f8f6] text-right text-[#15241d]">
      <section className="bg-[#e2efe9]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <div className="flex items-center gap-4">
              <img src="/urdu-writer/icon.png" alt="" width={64} height={64} className="h-16 w-16 rounded-2xl" />
              <p dir="ltr" className="text-2xl font-extrabold">HMT Urdu Writer</p>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[2] sm:text-5xl sm:leading-[2]" style={ur}>موبائل پر خوبصورت اردو لکھیں، پڑھیں اور بھیجیں</h1>
            <p className="mt-3 max-w-xl text-lg leading-[2.4]" style={ur}>
              درخواست ہو، CV ہو یا سوالیہ پرچہ، نستعلیق میں لکھیں اور PDF یا Word میں محفوظ کر لیں۔ ایکسل شیٹ بنائیں، تصویر سے اردو متن نکالیں، اور اپنے کاموں پر الارم لگائیں۔ ایپ مفت ہے اور لکھنے پڑھنے کا کام انٹرنیٹ کے بغیر چلتا ہے۔
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DownloadButton />
              <a href="#install" className="px-2 text-lg leading-[2.2] text-[#0f6b4f] underline underline-offset-8" style={ur}>انسٹال کا طریقہ</a>
              <a href="#training" className="px-2 text-lg leading-[2.2] text-[#0f6b4f] underline underline-offset-8" style={ur}>ٹریننگ ویڈیو</a>
            </div>
            <p dir="ltr" className="mt-4 text-right text-sm text-[#4c5f55]">Version 3.0 · 12 MB · Android 7 or newer</p>
          </div>
          <Phone name="write" alt="HMT Urdu Writer میں اردو تحریر" eager />
        </div>
      </section>

      <section id="video" className="mx-auto max-w-4xl scroll-mt-4 px-5 pt-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>تین منٹ میں پوری ایپ دیکھیں</h2>
        <div className="mt-6 aspect-video overflow-hidden rounded-3xl bg-[#0a1f4d] shadow-2xl">
          <iframe src={`https://www.youtube-nocookie.com/embed/${VIDEO}?rel=0`} title="HMT Urdu Writer کا تعارف" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="h-full w-full border-0" />
        </div>
        <a href={`https://youtu.be/${VIDEO}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-lg leading-[2.2] text-[#0f6b4f] underline underline-offset-8" style={ur}>یوٹیوب پر دیکھیں</a>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>اس میں کیا کچھ ہے</h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {features.filter((f) => f.img !== "write").map((f) => (
            <div key={f.img}>
              <Phone name={f.img} alt={f.alt} />
              <h3 className="mt-6 text-xl font-bold leading-[2.2]" style={ur}>{f.title}</h3>
              <p className="mt-1 leading-[2.4] text-[#3c4e45]" style={ur}>{f.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-8 border-t border-[#d3ddd7] pt-8 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-bold leading-[2.2]" style={ur}>{features[0].title}</h3>
            <p className="mt-1 leading-[2.4] text-[#3c4e45]" style={ur}>{features[0].text}</p>
          </div>
          <div>
            <h3 className="text-xl font-bold leading-[2.2]" style={ur}>تصویر سے اردو متن</h3>
            <p className="mt-1 leading-[2.4] text-[#3c4e45]" style={ur}>کتاب یا پرچے کے صفحے کی تصویر دیں، ایپ اس کا متن لکھ دے گی جسے آپ بدل سکتے ہیں۔ نستعلیق بھی پڑھتی ہے۔ اس کے لیے انٹرنیٹ چاہیے۔</p>
          </div>
          <div>
            <h3 className="text-xl font-bold leading-[2.2]" style={ur}>بیک اپ</h3>
            <p className="mt-1 leading-[2.4] text-[#3c4e45]" style={ur}>اپنی تحریریں، شیٹیں اور فہرستیں ایک فائل میں محفوظ کریں، اور نیا فون لینے پر سب کچھ واپس لے آئیں۔</p>
          </div>
        </div>
      </section>

      <section id="training" className="scroll-mt-4 bg-[#e2efe9]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>ویڈیو دیکھ کر پوری ایپ سیکھیں</h2>
            <p className="mt-2 text-lg leading-[2.4] text-[#3c4e45]" style={ur}>تیرہ منٹ کی اردو ٹریننگ، شروع سے آخر تک، ایک ایک بٹن کے ساتھ۔</p>
            <ul className="mt-4 list-disc space-y-1 pr-6 text-lg leading-[2.3] marker:text-[#0f6b4f]" style={ur}>
              {lessons.map((l) => <li key={l}>{l}</li>)}
            </ul>
            <a href={`https://youtu.be/${TRAINING}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-lg leading-[2.2] text-[#0f6b4f] underline underline-offset-8" style={ur}>یوٹیوب پر دیکھیں</a>
          </div>
          <div className="aspect-video overflow-hidden rounded-3xl bg-[#04382a] shadow-2xl">
            <iframe src={`https://www.youtube-nocookie.com/embed/${TRAINING}?rel=0`} title="HMT Urdu Writer کی مکمل ٹریننگ ویڈیو" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="h-full w-full border-0" />
          </div>
        </div>
      </section>

      <section id="install" className="scroll-mt-4 bg-[#0b2c5f] text-white">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>انسٹال کرنے کا طریقہ</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-xl font-extrabold text-[#0b2c5f]">{["۱", "۲", "۳"][i]}</span>
                <h3 className="mt-3 text-xl font-bold leading-[2.2]" style={ur}>{t}</h3>
                <p className="leading-[2.4] text-blue-100" style={ur}>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="apps" className="mx-auto max-w-6xl scroll-mt-4 px-5 pt-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>ہماری دوسری ایپس بھی دیکھیں</h2>
        <a href="/gas-khata" className="mt-6 grid items-center gap-8 rounded-3xl bg-[#0f4c81] p-6 text-white shadow-lg transition hover:bg-[#0c406d] md:grid-cols-[1.1fr_0.9fr] md:p-8">
          <div>
            <div className="flex items-center gap-4">
              <img src="/gas-khata/icon.png" alt="" width={56} height={56} loading="lazy" className="h-14 w-14 rounded-2xl ring-1 ring-white/30" />
              <h3 className="text-2xl font-bold leading-[2.2]" style={ur}>گیس کھاتہ</h3>
            </div>
            <p className="mt-3 text-lg leading-[2.4] text-blue-50" style={ur}>ایل پی جی کی دکان یا ایجنسی کا پورا حساب: گیس کی فروخت، سلنڈر، اُدھار اور منافع۔ آپ کی یا کسی جاننے والے کی گیس کی دکان ہے تو یہ ضرور دیکھیں۔</p>
            <span className="mt-4 inline-block rounded-xl bg-[#1d8a4c] px-6 py-2 text-lg leading-[2.2]" style={ur}>5 دن مفت آزمائیں</span>
          </div>
          <img src="/gas-khata/khata.webp" alt="گیس کھاتہ میں گاہک کے کھاتے کا نمونہ" width={1500} height={1042} loading="lazy" decoding="async" className="h-auto w-full rounded-xl" />
        </a>
        <h3 className="mt-10 text-xl font-bold leading-[2.2]" style={ur}>یہ سب مفت ہیں</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {otherApps.map(([slug, name, text]) => (
            <li key={slug}>
              <a href={`/${slug}`} className="flex h-full items-center gap-4 rounded-2xl border border-[#d3ddd7] bg-white p-4 transition hover:border-[#0f6b4f]">
                <img src={`/${slug}/icon.png`} alt="" width={52} height={52} loading="lazy" className="h-[52px] w-[52px] flex-none rounded-xl" />
                <span>
                  <span className="block text-lg font-bold leading-[2.1]" style={ur}>{name}</span>
                  <span className="block leading-[2.1] text-[#3c4e45]" style={ur}>{text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>عام سوالات</h2>
        <div className="mt-4 divide-y divide-[#d3ddd7]">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-3">
              <summary className="cursor-pointer text-lg font-bold leading-[2.4]" style={ur}>{q}</summary>
              <p className="pb-2 leading-[2.4] text-[#3c4e45]" style={ur}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#e2efe9]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>ایپ لے لیں، پھر کسی دوست کو بھی بھیج دیں</h2>
          <DownloadButton />
          <div className="flex flex-wrap justify-center gap-3">
            <a href={SHARE} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#0f6b4f] px-5 py-2 leading-[2.2] text-[#0f6b4f] transition hover:bg-white" style={ur}>واٹس ایپ پر شیئر کریں</a>
            <a href={CHANNEL} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#0f6b4f] px-5 py-2 leading-[2.2] text-[#0f6b4f] transition hover:bg-white" style={ur}>ہمارا واٹس ایپ چینل فالو کریں</a>
            <a href={HELP} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#0f6b4f] px-5 py-2 leading-[2.2] text-[#0f6b4f] transition hover:bg-white" style={ur}>مدد چاہیے؟</a>
          </div>
        </div>
      </section>
    </div>
  );
}
