const VERSION = "1.1";
const SIZE = "10 MB";
const APK = "/repair/HMT-Repair.apk";
const CHANNEL = "https://whatsapp.com/channel/0029Vb8QglDIHphB2UZcLW3H";
const SHARE = "https://wa.me/?text=" + encodeURIComponent("HMT Repair: موبائل اور الیکٹرانکس کی مرمت کی پرچی، پرزے اور حساب، مفت موبائل ایپ\nhttps://www.hmtfinancialservices.com/repair");
const HELP = "https://wa.me/923422981356?text=" + encodeURIComponent("السلام علیکم! مجھے HMT Repair ایپ کے بارے میں بات کرنی ہے۔");
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };

const features = [
  { img: "job", alt: "ایک چیز کی پرچی اور حالت", title: "ہر چیز کی پکی پرچی", text: "خرابی، IMEI، پہلے سے نقص اور ساتھ دیا ہوا سامان، تاکہ بعد میں جھگڑا نہ ہو۔" },
  { img: "quote", alt: "گاہک کو ریٹ بتانے کا فارم", title: "پہلے ریٹ کی منظوری", text: "واٹس ایپ پر رقم بھیجیں اور گاہک کی ہاں کے بعد کام شروع کریں۔" },
  { img: "stock", alt: "پرزے اور سامان کی فہرست", title: "پرزے اور سامان", text: "مرمت میں لگے یا بکے تو گنتی خود کم ہوتی ہے، ختم ہونے سے پہلے خبر ملتی ہے۔" },
  { img: "acc", alt: "آج گلے کی رقم اور ماہانہ نفع", title: "اصل نفع کتنا ہوا", text: "پرزے کی لاگت اور کاریگر کا حصہ نکال کر مہینے کا نفع۔" },
];

const steps = [
  ["ڈاؤن لوڈ کریں", "اس صفحے کا پیلا بٹن دبائیں۔ فائل تقریباً 10 MB ہے۔"],
  ["انسٹال کریں", "ڈاؤن لوڈ ہوئی فائل کھولیں۔ فون پوچھے تو اپنے براؤزر کو ایپ انسٹال کرنے کی اجازت دیں، پھر Install دبائیں۔"],
  ["دکان بنائیں", "نام لکھیں، چنیں کہ آپ کیا ٹھیک کرتے ہیں، پھر پہلی چیز کی پرچی بنائیں۔"],
];

const faqs = [
  ["کیا یہ واقعی مفت ہے؟", "جی ہاں۔ نہ لائسنس، نہ ماہانہ فیس، نہ اشتہار۔"],
  ["وارنٹی کا حساب کیسے رہتا ہے؟", "چیز دیتے ہی وارنٹی کی آخری تاریخ پرچی پر آ جاتی ہے۔ واپس آئے تو اسی پرچی سے مفت کام کھل جاتا ہے۔"],
  ["کیا فون کا لاک کوڈ لکھنا چاہیے؟", "نہیں۔ بہتر ہے گاہک خود لاک ہٹا کر دے۔"],
  ["کاریگر کا حصہ کیسے لگتا ہے؟", "کل رقم سے پرزے کی لاگت نکال کر جو بچے، اس کا اتنا فیصد جو آپ لکھیں۔"],
  ["تصویر بیک اپ میں جاتی ہے؟", "نہیں، تصویریں صرف اسی فون میں رہتی ہیں۔"],
  ["میرا حساب کہاں رہتا ہے؟", "آپ کے اپنے فون میں۔ آپ کے گاہکوں کے نام اور نمبر ہمارے پاس نہیں آتے، اس لیے ایپ سے باقاعدہ بیک اپ لے کر گوگل ڈرائیو پر رکھ لیں۔ نئے فون میں وہی فائل چنیں، سارا حساب واپس آ جائے گا۔"],
  ["کیا دو فون ایک ساتھ چلیں گے؟", "نہیں، ہر فون کا حساب الگ ہے۔"],
  ["فون خبردار کیوں کرتا ہے؟", "اینڈرائیڈ ہر اُس ایپ پر یہ پیغام دکھاتا ہے جو Play Store کے بجائے کسی ویب سائٹ سے لی جائے۔ ایپ ہمیشہ اسی صفحے سے لیں۔"],
  ["نیا ورژن کیسے لگاؤں؟", "پہلے بیک اپ لیں۔ پرانی ایپ ڈیلیٹ نہ کریں، نئی فائل کھول کر Update دبا دیں، حساب محفوظ رہے گا۔"],
  ["کیا یہ آئی فون پر چلتی ہے؟", "نہیں، یہ صرف اینڈرائیڈ 7 یا اس سے نئے فون کے لیے ہے۔"],
];

function DownloadButton() {
  return (
    <a href={APK} download="HMT-Repair.apk" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#ffc21a] px-8 py-4 text-[#2b1d00] shadow-lg transition hover:bg-[#ffb000]">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 flex-none" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" />
      </svg>
      <span className="text-xl leading-[2]" style={ur}>مفت ڈاؤن لوڈ کریں</span>
    </a>
  );
}

function Phone({ name, alt, eager }) {
  return (
    <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[2rem] border-[7px] border-[#1f222b] bg-[#1f222b] shadow-2xl">
      <img src={`/repair/${name}.webp`} alt={alt} width={585} height={1200} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-[1.5rem]" />
    </div>
  );
}

export default function RepairPage() {
  return (
    <div dir="rtl" lang="ur" className="bg-[#fbfaf9] text-right text-[#1f222b]">
      <section className="bg-[#363b49] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <div className="flex items-center gap-4">
              <img src="/repair/icon.png" alt="" width={64} height={64} className="h-16 w-16 rounded-2xl ring-1 ring-white/30" />
              <p dir="ltr" className="text-2xl font-bold">HMT Repair</p>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[2] sm:text-5xl sm:leading-[2]" style={ur}>مرمت کی دکان کا پورا حساب موبائل پر</h1>
            <p className="mt-3 max-w-xl text-lg leading-[2.4] text-white/90" style={ur}>
              موبائل، لیپ ٹاپ، ٹی وی، پنکھا یا فریج، ہر چیز کی پرچی، پرزے، وارنٹی اور کاریگر کا حصہ۔ سب کچھ اردو میں، انٹرنیٹ کے بغیر۔
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DownloadButton />
              <a href="#install" className="px-2 text-lg leading-[2.2] underline underline-offset-8" style={ur}>انسٹال کا طریقہ</a>
            </div>
            <p className="mt-4 text-lg leading-[2.2]" style={ur}>بالکل مفت، نہ لائسنس نہ ماہانہ فیس</p>
            <p dir="ltr" className="text-right text-sm text-white/80">Version {VERSION} · {SIZE} · Android 7 or newer</p>
          </div>
          <Phone name="home" alt="HMT Repair کا پہلا صفحہ، دکان کا ریک، ہر چیز اپنے نمبر کے ساتھ" eager />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>ایپ کیا کرتی ہے</h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.img}>
              <Phone name={f.img} alt={f.alt} />
              <h3 className="mt-6 text-xl font-bold leading-[2.2]" style={ur}>{f.title}</h3>
              <p className="mt-1 leading-[2.4] text-[#4e535f]" style={ur}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="install" className="scroll-mt-4 bg-[#f4f1ee]">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>انسٹال کرنے کا طریقہ</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#363b49] text-xl font-extrabold text-white">{["۱", "۲", "۳"][i]}</span>
                <h3 className="mt-3 text-xl font-bold leading-[2.2]" style={ur}>{t}</h3>
                <p className="leading-[2.4] text-[#4e535f]" style={ur}>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>عام سوالات</h2>
        <div className="mt-4 divide-y divide-[#dcd6d0]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-3">
              <summary className="cursor-pointer text-lg font-bold leading-[2.4]" style={ur}>{q}</summary>
              <p className="pb-2 leading-[2.4] text-[#4e535f]" style={ur}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#363b49] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>آج ہی اپنی پہلی پرچی موبائل پر بنائیں</h2>
          <DownloadButton />
          <div className="flex flex-wrap justify-center gap-3">
            <a href={HELP} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>مدد کے لیے واٹس ایپ کریں</a>
            <a href={CHANNEL} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>ہمارا واٹس ایپ چینل فالو کریں</a>
            <a href={SHARE} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>کسی مکینک کو بھیجیں</a>
          </div>
        </div>
      </section>
    </div>
  );
}
