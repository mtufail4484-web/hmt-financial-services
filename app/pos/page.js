const VERSION = "1.1";
const SIZE = "500 KB";
const APK = "/pos/HMT-POS.apk";
const CHANNEL = "https://whatsapp.com/channel/0029Vb8QglDIHphB2UZcLW3H";
const SHARE = "https://wa.me/?text=" + encodeURIComponent("HMT POS: دکان کا بل، سٹاک، اُدھار اور منافع، مفت موبائل ایپ\nhttps://www.hmtfinancialservices.com/pos");
const HELP = "https://wa.me/923422981356?text=" + encodeURIComponent("السلام علیکم! مجھے HMT POS کے بارے میں مدد چاہیے۔");
const SETUP = "https://wa.me/923422981356?text=" + encodeURIComponent("السلام علیکم! مجھے اپنی دکان میں HMT POS سیٹ کروانا ہے۔ دکان کی قسم اور شہر: ");
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };

const features = [
  { img: "pay", alt: "رقم لینے کا صفحہ، نقد، آن لائن اور اُدھار", title: "بل چند سیکنڈ میں", text: "چیز دبائیں یا کیمرے سے بارکوڈ سکین کریں۔ نقد، ایزی پیسہ، جاز کیش، بینک یا اُدھار، سب ایک ہی بل میں۔ واپس دینے والی رقم خود نکل آتی ہے۔" },
  { img: "bill", alt: "اردو میں دکان کا بل", title: "اردو یا انگریزی رسید", text: "بلوٹوتھ رسید پرنٹر پر چھاپیں یا بل کی تصویر گاہک کو واٹس ایپ کر دیں۔ دکان کا نام، پتہ اور لوگو آپ کا اپنا۔" },
  { img: "stock", alt: "سٹاک کی فہرست", title: "سٹاک خود گھٹتا بڑھتا ہے", text: "کون سی چیز ختم ہو رہی ہے اور کس کی میعاد قریب ہے، ایپ خود بتاتی ہے۔ Excel کی فہرست بھی لا سکتے ہیں۔" },
  { img: "khata", alt: "گاہکوں کا اُدھار کھاتہ", title: "اُدھار کا پکا حساب", text: "گاہک اور سپلائر کا الگ کھاتہ۔ واٹس ایپ پر یاد دہانی اور پورا حساب ایک بٹن سے بھیجیں۔" },
  { img: "rep", alt: "فروخت اور منافع کی رپورٹ", title: "روز کا اصل منافع", text: "فروخت، خرچہ، منافع اور زیادہ بکنے والی چیزیں۔ شام کو گلہ گن کر دن بند کریں، فرق فوراً نظر آ جائے گا۔" },
];

const shops = [
  ["کریانہ اور جنرل سٹور", "کلو یا روپے کے حساب سے بیچیں۔ کارٹن اور درجن کی الگ قیمت۔"],
  ["کپڑے اور جوتے", "ہر سائز اور رنگ کا الگ سٹاک۔ واپسی کا حساب۔"],
  ["موبائل اور الیکٹرانکس", "IMEI یا سیریل نمبر اور وارنٹی بل پر۔ IMEI سے پرانا بل ڈھونڈیں۔"],
  ["میڈیکل سٹور", "بیچ اور میعاد۔ جو دوا پہلے ختم ہو رہی ہو وہی پہلے نکلتی ہے۔"],
];

const steps = [
  ["ڈاؤن لوڈ کریں", "اس صفحے کا پیلا بٹن دبائیں۔ فائل بہت چھوٹی ہے، چند سیکنڈ میں آ جائے گی۔"],
  ["انسٹال کریں", "ڈاؤن لوڈ ہوئی فائل کھولیں۔ فون پوچھے تو اپنے براؤزر کو ایپ انسٹال کرنے کی اجازت دیں، پھر Install دبائیں۔"],
  ["دکان بنائیں", "دکان کا نام لکھیں، دکان کی قسم چنیں، پہلی چیز شامل کریں اور بیچنا شروع کریں۔"],
];

const faqs = [
  ["کیا یہ واقعی مفت ہے؟", "جی ہاں۔ نہ لائسنس، نہ ماہانہ فیس، نہ اشتہار۔"],
  ["میرا حساب کہاں رہتا ہے؟", "صرف آپ کے فون میں۔ ایپ کے پاس انٹرنیٹ کی اجازت نہیں، اس لیے آپ کا حساب ہم بھی نہیں دیکھ سکتے۔ اسی لیے بیک اپ لینا آپ کی ذمہ داری ہے۔"],
  ["فون گم یا خراب ہو جائے تو؟", "ہر ہفتے ایپ سے بیک اپ اپنے واٹس ایپ یا ای میل پر بھیج دیں۔ نئے فون میں ایپ لگا کر وہی فائل چنیں، سارا حساب واپس آ جائے گا۔"],
  ["کون سا پرنٹر چلے گا؟", "بلوٹوتھ والا عام رسید پرنٹر، 58 یا 80 ملی میٹر (ESC/POS)۔ خریدنے سے پہلے دکاندار کے پاس ایپ سے ایک ٹیسٹ پرنٹ نکال کر دیکھ لیں۔ پرنٹر کے بغیر بھی بل واٹس ایپ پر بھیج سکتے ہیں۔"],
  ["کیا سیلز مین منافع دیکھ سکتا ہے؟", "مالک کا پن لگا دیں تو سیلز مین صرف بیچ سکتا ہے۔ لاگت، منافع اور رپورٹ چھپ جاتی ہے۔"],
  ["کیا دو فون ایک ساتھ چلیں گے؟", "نہیں، ہر فون کا حساب الگ ہے۔ کئی کاؤنٹر یا برانچ ہوں تو ہم سے واٹس ایپ پر بات کریں۔"],
  ["کیا یہ FBR سے جڑی ہے؟", "نہیں، یہ ایپ FBR کے نظام سے منسلک نہیں۔ جس دکان پر FBR انوائس لازم ہو وہ اس کا الگ انتظام کرے۔"],
  ["فون خبردار کیوں کرتا ہے؟", "اینڈرائیڈ ہر اُس ایپ پر یہ پیغام دکھاتا ہے جو Play Store کے بجائے کسی ویب سائٹ سے لی جائے۔ ایپ ہمیشہ اسی صفحے سے لیں۔"],
  ["نیا ورژن کیسے لگاؤں؟", "پہلے بیک اپ لیں۔ پرانی ایپ ڈیلیٹ نہ کریں، نئی فائل کھول کر Update دبا دیں، حساب محفوظ رہے گا۔"],
  ["کیا یہ آئی فون پر چلتی ہے؟", "نہیں، یہ صرف اینڈرائیڈ 7 یا اس سے نئے فون کے لیے ہے۔"],
];

function DownloadButton() {
  return (
    <a href={APK} download="HMT-POS.apk" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#ffc21a] px-8 py-4 text-[#2b1d00] shadow-lg transition hover:bg-[#ffb000]">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 flex-none" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" />
      </svg>
      <span className="text-xl leading-[2]" style={ur}>مفت ڈاؤن لوڈ کریں</span>
    </a>
  );
}

function Phone({ name, alt, eager }) {
  return (
    <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[2rem] border-[7px] border-[#14202e] bg-[#14202e] shadow-2xl">
      <img src={`/pos/${name}.webp`} alt={alt} width={585} height={1200} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-[1.5rem]" />
    </div>
  );
}

export default function PosPage() {
  return (
    <div dir="rtl" lang="ur" className="bg-[#f4f9f6] text-right text-[#14202e]">
      <section className="bg-[#0b5c3f] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <div className="flex items-center gap-4">
              <img src="/pos/icon.png" alt="" width={64} height={64} className="h-16 w-16 rounded-2xl ring-1 ring-white/30" />
              <p dir="ltr" className="text-2xl font-bold">HMT POS</p>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[2] sm:text-5xl sm:leading-[2]" style={ur}>دکان کا پورا حساب موبائل پر</h1>
            <p className="mt-3 max-w-xl text-lg leading-[2.4] text-blue-50" style={ur}>
              بل بنائیں، سٹاک گنیں، اُدھار لکھیں اور روز کا منافع دیکھیں۔ اردو اور انگریزی میں، انٹرنیٹ کے بغیر۔
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DownloadButton />
              <a href="#install" className="px-2 text-lg leading-[2.2] underline underline-offset-8" style={ur}>انسٹال کا طریقہ</a>
            </div>
            <p className="mt-4 text-lg leading-[2.2]" style={ur}>بالکل مفت، نہ لائسنس نہ ماہانہ فیس</p>
            <p dir="ltr" className="text-right text-sm text-blue-100">Version {VERSION} · {SIZE} · Android 7 or newer</p>
          </div>
          <Phone name="sell" alt="HMT POS میں فروخت کا صفحہ" eager />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>ایپ کیا کرتی ہے</h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.img}>
              <Phone name={f.img} alt={f.alt} />
              <h3 className="mt-6 text-xl font-bold leading-[2.2]" style={ur}>{f.title}</h3>
              <p className="mt-1 leading-[2.4] text-[#41505f]" style={ur}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>کن دکانوں کے لیے</h2>
        <dl className="mt-4 grid gap-x-10 sm:grid-cols-2">
          {shops.map(([t, d]) => (
            <div key={t} className="border-t border-[#cfe0d7] py-4">
              <dt className="text-xl font-bold leading-[2.2]" style={ur}>{t}</dt>
              <dd className="leading-[2.4] text-[#41505f]" style={ur}>{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="install" className="scroll-mt-4 bg-[#e2f1ea]">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>انسٹال کرنے کا طریقہ</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#0b5c3f] text-xl font-extrabold text-white">{["۱", "۲", "۳"][i]}</span>
                <h3 className="mt-3 text-xl font-bold leading-[2.2]" style={ur}>{t}</h3>
                <p className="leading-[2.4] text-[#41505f]" style={ur}>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-14">
        <div className="rounded-3xl bg-[#ffc21a] px-6 py-8 text-[#2b1d00] sm:flex sm:items-center sm:justify-between sm:gap-8">
          <div>
            <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>وقت نہیں؟ دکان ہم سیٹ کر دیں</h2>
            <p className="max-w-xl leading-[2.4]" style={ur}>آپ کی چیزیں درج کرنا، پرنٹر جوڑنا اور عملے کو سکھانا۔ ایپ مفت ہی رہے گی، صرف اس سروس کی فیس ہے جو کام دیکھ کر پہلے بتا دی جاتی ہے۔</p>
          </div>
          <a href={SETUP} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block shrink-0 rounded-2xl bg-[#0b5c3f] px-7 py-3 text-lg font-bold leading-[2.2] text-white transition hover:bg-[#084630] sm:mt-0" style={ur}>میری دکان سیٹ کر دیں</a>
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

      <section className="bg-[#0b5c3f] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>آج ہی اپنی دکان کا پہلا بل بنائیں</h2>
          <DownloadButton />
          <div className="flex flex-wrap justify-center gap-3">
            <a href={HELP} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>مدد کے لیے واٹس ایپ کریں</a>
            <a href={CHANNEL} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>ہمارا واٹس ایپ چینل فالو کریں</a>
            <a href={SHARE} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>کسی دکاندار کو بھیجیں</a>
          </div>
        </div>
      </section>
    </div>
  );
}
