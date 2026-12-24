const VERSION = "1.1";
const SIZE = "10 MB";
const APK = "/doodh/HMT-Doodh.apk";
const CHANNEL = "https://whatsapp.com/channel/0029Vb8QglDIHphB2UZcLW3H";
const SHARE = "https://wa.me/?text=" + encodeURIComponent("HMT Doodh: دودھ کی دکان، گھر گھر ترسیل اور ماہانہ بل کا حساب، مفت موبائل ایپ\nhttps://www.hmtfinancialservices.com/doodh");
const HELP = "https://wa.me/923422981356?text=" + encodeURIComponent("السلام علیکم! مجھے HMT Doodh ایپ کے بارے میں بات کرنی ہے۔");
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };

const features = [
  { img: "ghar", alt: "گھر گھر ترسیل کی فہرست", title: "گھر گھر، گلی کے حساب سے", text: "صبح اور شام کی الگ فہرست، کتنا دودھ ساتھ لے جانا ہے، اور ناغہ ایک بٹن سے۔" },
  { img: "bill", alt: "واٹس ایپ پر ماہانہ بل", title: "ماہانہ بل واٹس ایپ پر", text: "ناغے خود نکل جاتے ہیں۔ بل میں مقدار، قیمت اور بقایا سب لکھا ہوتا ہے۔" },
  { img: "stock", alt: "گوالوں کا دودھ اور سٹاک", title: "دودھ سے دہی اور برفی تک", text: "دودھ سے کوئی چیز بنے تو دودھ کا سٹاک کم اور اس چیز کا بڑھ جاتا ہے۔" },
  { img: "acc", alt: "آج گلے کی رقم اور ماہانہ نفع", title: "آج گلے میں کتنے ہیں", text: "نقد، وصولی، گوالوں کو ادائیگی اور خرچ، اور مہینے کا تقریبی نفع۔" },
];

const steps = [
  ["ڈاؤن لوڈ کریں", "اس صفحے کا پیلا بٹن دبائیں۔ فائل تقریباً 10 MB ہے۔"],
  ["انسٹال کریں", "ڈاؤن لوڈ ہوئی فائل کھولیں۔ فون پوچھے تو اپنے براؤزر کو ایپ انسٹال کرنے کی اجازت دیں، پھر Install دبائیں۔"],
  ["دکان بنائیں", "نام اور چیزوں کی قیمتیں لکھیں، پھر گاہکوں کی روز کی مقدار اور گوالے شامل کریں۔"],
];

const faqs = [
  ["کیا یہ واقعی مفت ہے؟", "جی ہاں۔ نہ لائسنس، نہ ماہانہ فیس، نہ اشتہار۔"],
  ["آدھا کلو یا 100 روپے کا سودا کیسے لکھوں؟", "چیز کا بٹن دبائیں، پھر وزن یا رقم میں سے جو گاہک کہے وہ چنیں۔ دوسرا حساب ایپ خود لگا لیتی ہے۔"],
  ["دودھ کی قیمت بڑھ جائے تو پرانا بل بدلے گا؟", "نہیں۔ نئی قیمت اسی تاریخ سے لگتی ہے جو آپ چنیں۔"],
  ["کسی گاہک کا الگ ریٹ ہو تو؟", "گاہک کے کھاتے میں اس کی خاص قیمت لکھ دیں۔"],
  ["میرا حساب کہاں رہتا ہے؟", "آپ کے اپنے فون میں۔ آپ کے گاہکوں کے نام اور نمبر ہمارے پاس نہیں آتے، اس لیے ایپ سے باقاعدہ بیک اپ لے کر گوگل ڈرائیو پر رکھ لیں۔ نئے فون میں وہی فائل چنیں، سارا حساب واپس آ جائے گا۔"],
  ["کیا دو فون ایک ساتھ چلیں گے؟", "نہیں، ہر فون کا حساب الگ ہے۔"],
  ["فون خبردار کیوں کرتا ہے؟", "اینڈرائیڈ ہر اُس ایپ پر یہ پیغام دکھاتا ہے جو Play Store کے بجائے کسی ویب سائٹ سے لی جائے۔ ایپ ہمیشہ اسی صفحے سے لیں۔"],
  ["نیا ورژن کیسے لگاؤں؟", "پہلے بیک اپ لیں۔ پرانی ایپ ڈیلیٹ نہ کریں، نئی فائل کھول کر Update دبا دیں، حساب محفوظ رہے گا۔"],
  ["کیا یہ آئی فون پر چلتی ہے؟", "نہیں، یہ صرف اینڈرائیڈ 7 یا اس سے نئے فون کے لیے ہے۔"],
];

function DownloadButton() {
  return (
    <a href={APK} download="HMT-Doodh.apk" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#ffc21a] px-8 py-4 text-[#2b1d00] shadow-lg transition hover:bg-[#ffb000]">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 flex-none" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" />
      </svg>
      <span className="text-xl leading-[2]" style={ur}>مفت ڈاؤن لوڈ کریں</span>
    </a>
  );
}

function Phone({ name, alt, eager }) {
  return (
    <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[2rem] border-[7px] border-[#2b1710] bg-[#2b1710] shadow-2xl">
      <img src={`/doodh/${name}.webp`} alt={alt} width={585} height={1200} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-[1.5rem]" />
    </div>
  );
}

export default function DoodhPage() {
  return (
    <div dir="rtl" lang="ur" className="bg-[#fdfaf8] text-right text-[#2b1710]">
      <section className="bg-[#8f3a1c] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <div className="flex items-center gap-4">
              <img src="/doodh/icon.png" alt="" width={64} height={64} className="h-16 w-16 rounded-2xl ring-1 ring-white/30" />
              <p dir="ltr" className="text-2xl font-bold">HMT Doodh</p>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[2] sm:text-5xl sm:leading-[2]" style={ur}>دودھ کی دکان کا پورا حساب موبائل پر</h1>
            <p className="mt-3 max-w-xl text-lg leading-[2.4] text-white/90" style={ur}>
              دکان کی فروخت، گھر گھر کی ترسیل، گوالوں کی خرید اور دہی، برفی، گھی، مکھن کا سٹاک۔ سب کچھ اردو میں، انٹرنیٹ کے بغیر۔
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DownloadButton />
              <a href="#install" className="px-2 text-lg leading-[2.2] underline underline-offset-8" style={ur}>انسٹال کا طریقہ</a>
            </div>
            <p className="mt-4 text-lg leading-[2.2]" style={ur}>بالکل مفت، نہ لائسنس نہ ماہانہ فیس</p>
            <p dir="ltr" className="text-right text-sm text-white/80">Version {VERSION} · {SIZE} · Android 7 or newer</p>
          </div>
          <Phone name="home" alt="HMT Doodh کا پہلا صفحہ، دودھ، دہی، برفی، گھی اور مکھن کے بٹن" eager />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>ایپ کیا کرتی ہے</h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.img}>
              <Phone name={f.img} alt={f.alt} />
              <h3 className="mt-6 text-xl font-bold leading-[2.2]" style={ur}>{f.title}</h3>
              <p className="mt-1 leading-[2.4] text-[#5f473d]" style={ur}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="install" className="scroll-mt-4 bg-[#faf1ec]">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>انسٹال کرنے کا طریقہ</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#8f3a1c] text-xl font-extrabold text-white">{["۱", "۲", "۳"][i]}</span>
                <h3 className="mt-3 text-xl font-bold leading-[2.2]" style={ur}>{t}</h3>
                <p className="leading-[2.4] text-[#5f473d]" style={ur}>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>عام سوالات</h2>
        <div className="mt-4 divide-y divide-[#ead7cd]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-3">
              <summary className="cursor-pointer text-lg font-bold leading-[2.4]" style={ur}>{q}</summary>
              <p className="pb-2 leading-[2.4] text-[#5f473d]" style={ur}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#8f3a1c] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>آج ہی اپنی دکان کی کاپی موبائل پر لائیں</h2>
          <DownloadButton />
          <div className="flex flex-wrap justify-center gap-3">
            <a href={HELP} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>مدد کے لیے واٹس ایپ کریں</a>
            <a href={CHANNEL} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>ہمارا واٹس ایپ چینل فالو کریں</a>
            <a href={SHARE} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>دودھ والے کو بھیجیں</a>
          </div>
        </div>
      </section>
    </div>
  );
}
