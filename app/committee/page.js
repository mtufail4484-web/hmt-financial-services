const VERSION = "1.0";
const SIZE = "10 MB";
const APK = "/committee/HMT-Committee.apk";
const CHANNEL = "https://whatsapp.com/channel/0029Vb8QglDIHphB2UZcLW3H";
const SHARE = "https://wa.me/?text=" + encodeURIComponent("HMT Committee: کمیٹی کی قسطیں، قرعہ اور ادائیگی کا حساب، مفت موبائل ایپ\nhttps://www.hmtfinancialservices.com/committee");
const HELP = "https://wa.me/923422981356?text=" + encodeURIComponent("السلام علیکم! مجھے HMT Committee ایپ کے بارے میں مدد چاہیے۔");
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };

const features = [
  { img: "pay", alt: "ارکان کی فہرست، ادا اور باقی قسطیں", title: "قسط ایک بٹن سے درج", text: "ادا کرنے والے کے آگے بٹن دبائیں۔ آدھی رقم آئے تو وہ بھی لکھیں، اور باقی والوں کو واٹس ایپ پر یاد دہانی بھیجیں۔" },
  { img: "draw", alt: "قرعہ کا نتیجہ، ایک رکن کا نام", title: "قرعہ سب کے سامنے", text: "صرف وہ نام شامل ہوتے ہیں جن کی قسط ادا ہے اور باری ابھی نہیں آئی۔ چاہیں تو سب کی رضامندی سے نام خود بھی چن سکتے ہیں۔" },
  { img: "acc", alt: "کمیٹی کا حساب، وصول، ادا اور ہاتھ میں رقم", title: "رقم کا صاف حساب", text: "کتنی رقم آئی، کتنی دی گئی اور کتنی ہاتھ میں ہے۔ ادائیگی اسی بار ہو یا اگلی کمیٹی پر، قسطوں میں ہو یا اکٹھی۔" },
  { img: "member", alt: "ایک رکن کی تمام قسطوں کا ریکارڈ", title: "ہر رکن کا پورا ریکارڈ", text: "کون سی قسط کب آئی، ایک نظر میں۔ ایک رکن کے ایک سے زیادہ حصے بھی ہو سکتے ہیں، اور رسید واٹس ایپ پر جاتی ہے۔" },
];

const steps = [
  ["ڈاؤن لوڈ کریں", "اس صفحے کا پیلا بٹن دبائیں۔ فائل تقریباً 10 MB ہے۔"],
  ["انسٹال کریں", "ڈاؤن لوڈ ہوئی فائل کھولیں۔ فون پوچھے تو اپنے براؤزر کو ایپ انسٹال کرنے کی اجازت دیں، پھر Install دبائیں۔"],
  ["کمیٹی بنائیں", "نام، قسط کی رقم اور پہلی تاریخ لکھیں، پھر ارکان شامل کریں یا پوری فہرست ایک ساتھ چسپاں کر دیں۔"],
];

const faqs = [
  ["کیا یہ واقعی مفت ہے؟", "جی ہاں۔ نہ لائسنس، نہ ماہانہ فیس، نہ اشتہار۔"],
  ["کیا HMT کمیٹی کی رقم لیتی یا رکھتی ہے؟", "نہیں۔ ایپ صرف حساب رکھتی ہے۔ رقم کمیٹی چلانے والا خود لیتا اور دیتا ہے۔ ہم کوئی کمیٹی نہیں چلاتے اور کسی کمیٹی کی ضمانت نہیں دیتے، اس لیے کمیٹی صرف جاننے والوں کے ساتھ ڈالیں۔"],
  ["میری کمیٹی پہلے سے چل رہی ہے، کیا کروں؟", "پہلی کمیٹی کی پرانی تاریخ لکھیں۔ پھر ہر پرانی کمیٹی پر جا کر سب کی قسط ادا درج کریں، اور جسے مل چکی ہے اس کا نام قرعہ کے بغیر چن لیں۔"],
  ["کمیٹی کتنی بار چلے گی؟", "جتنے حصے ہوں گے اتنی بار۔ اگر ہر بار دو نام نکلتے ہیں تو آدھی بار۔ ہر حصے کی باری ایک ہی دفعہ آتی ہے۔"],
  ["جس نے قسط نہ دی ہو، کیا اس کا نام نکل سکتا ہے؟", "عام طور پر نہیں۔ چاہیں تو کمیٹی کی ترتیب میں یہ شرط ختم کر سکتے ہیں۔"],
  ["کیا کمیٹی کے بیچ میں رکن بدل سکتا ہے؟", "جی ہاں، پرانے رکن کا نام اور نمبر بدل کر نئے شخص کا لکھ دیں۔ پہلا نام نکلنے کے بعد حصے کم یا زیادہ نہیں ہو سکتے، تاکہ سب کی رقم برابر رہے۔"],
  ["میرا حساب کہاں رہتا ہے؟", "آپ کے اپنے فون میں۔ یہ ہمارے پاس نہیں آتا، اس لیے ہر ماہ ایپ سے بیک اپ لے کر گوگل ڈرائیو یا واٹس ایپ پر رکھ لیں۔ نئے فون میں وہی فائل چنیں، سارا حساب واپس آ جائے گا۔"],
  ["کیا دو فون ایک ساتھ چلیں گے؟", "نہیں، ہر فون کا حساب الگ ہے۔"],
  ["فون خبردار کیوں کرتا ہے؟", "اینڈرائیڈ ہر اُس ایپ پر یہ پیغام دکھاتا ہے جو Play Store کے بجائے کسی ویب سائٹ سے لی جائے۔ ایپ ہمیشہ اسی صفحے سے لیں۔"],
  ["نیا ورژن کیسے لگاؤں؟", "پہلے بیک اپ لیں۔ پرانی ایپ ڈیلیٹ نہ کریں، نئی فائل کھول کر Update دبا دیں، حساب محفوظ رہے گا۔"],
  ["کیا یہ آئی فون پر چلتی ہے؟", "نہیں، یہ صرف اینڈرائیڈ 7 یا اس سے نئے فون کے لیے ہے۔"],
];

function DownloadButton() {
  return (
    <a href={APK} download="HMT-Committee.apk" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#ffc21a] px-8 py-4 text-[#2b1d00] shadow-lg transition hover:bg-[#ffb000]">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 flex-none" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" />
      </svg>
      <span className="text-xl leading-[2]" style={ur}>مفت ڈاؤن لوڈ کریں</span>
    </a>
  );
}

function Phone({ name, alt, eager }) {
  return (
    <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[2rem] border-[7px] border-[#2a121b] bg-[#2a121b] shadow-2xl">
      <img src={`/committee/${name}.webp`} alt={alt} width={585} height={1200} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-[1.5rem]" />
    </div>
  );
}

export default function CommitteePage() {
  return (
    <div dir="rtl" lang="ur" className="bg-[#fdf9fa] text-right text-[#2a121b]">
      <section className="bg-[#6e1a3a] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <div className="flex items-center gap-4">
              <img src="/committee/icon.png" alt="" width={64} height={64} className="h-16 w-16 rounded-2xl ring-1 ring-white/30" />
              <p dir="ltr" className="text-2xl font-bold">HMT Committee</p>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[2] sm:text-5xl sm:leading-[2]" style={ur}>کمیٹی کا پورا حساب موبائل پر</h1>
            <p className="mt-3 max-w-xl text-lg leading-[2.4] text-rose-50" style={ur}>
              کس نے قسط دی، کس کی باقی ہے، کس کا نام نکلا اور کسے کتنی رقم ملی۔ سب کچھ اردو میں، انٹرنیٹ کے بغیر۔
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DownloadButton />
              <a href="#install" className="px-2 text-lg leading-[2.2] underline underline-offset-8" style={ur}>انسٹال کا طریقہ</a>
            </div>
            <p className="mt-4 text-lg leading-[2.2]" style={ur}>بالکل مفت، نہ لائسنس نہ ماہانہ فیس</p>
            <p dir="ltr" className="text-right text-sm text-rose-100">Version {VERSION} · {SIZE} · Android 7 or newer</p>
          </div>
          <Phone name="home" alt="HMT Committee کا پہلا صفحہ، ارکان کا حلقہ" eager />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>ایپ کیا کرتی ہے</h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.img}>
              <Phone name={f.img} alt={f.alt} />
              <h3 className="mt-6 text-xl font-bold leading-[2.2]" style={ur}>{f.title}</h3>
              <p className="mt-1 leading-[2.4] text-[#5d4650]" style={ur}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="install" className="scroll-mt-4 bg-[#f6eef0]">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>انسٹال کرنے کا طریقہ</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#6e1a3a] text-xl font-extrabold text-white">{["۱", "۲", "۳"][i]}</span>
                <h3 className="mt-3 text-xl font-bold leading-[2.2]" style={ur}>{t}</h3>
                <p className="leading-[2.4] text-[#5d4650]" style={ur}>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>عام سوالات</h2>
        <div className="mt-4 divide-y divide-[#e2d2d8]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-3">
              <summary className="cursor-pointer text-lg font-bold leading-[2.4]" style={ur}>{q}</summary>
              <p className="pb-2 leading-[2.4] text-[#5d4650]" style={ur}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#6e1a3a] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>آج ہی اپنی کمیٹی کاپی سے موبائل پر لائیں</h2>
          <DownloadButton />
          <div className="flex flex-wrap justify-center gap-3">
            <a href={HELP} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>مدد کے لیے واٹس ایپ کریں</a>
            <a href={CHANNEL} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>ہمارا واٹس ایپ چینل فالو کریں</a>
            <a href={SHARE} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>کمیٹی والے کو بھیجیں</a>
          </div>
        </div>
      </section>
    </div>
  );
}
