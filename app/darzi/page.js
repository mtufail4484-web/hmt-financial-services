const VERSION = "1.1";
const SIZE = "10 MB";
const APK = "/darzi/HMT-Darzi.apk";
const CHANNEL = "https://whatsapp.com/channel/0029Vb8QglDIHphB2UZcLW3H";
const SHARE = "https://wa.me/?text=" + encodeURIComponent("HMT Darzi: درزی کی دکان کے ناپ، آرڈر اور تاریخوں کا حساب، مفت موبائل ایپ\nhttps://www.hmtfinancialservices.com/darzi");
const HELP = "https://wa.me/923422981356?text=" + encodeURIComponent("السلام علیکم! مجھے HMT Darzi ایپ کے بارے میں بات کرنی ہے۔");
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };

const features = [
  { img: "naap", alt: "گاہک کے ناپ کا فارم", title: "ناپ ایک بار، ہمیشہ کے لیے", text: "گھر کے ہر فرد کا ناپ الگ۔ کالر، بین اور جیب کے سٹائل صرف بٹن دبا کر۔" },
  { img: "order", alt: "آرڈر، ناپ اور کام کی حالت", title: "ہر سوٹ کی حالت سامنے", text: "سلنا باقی، کٹ گیا یا تیار۔ تیار ہوتے ہی گاہک کو واٹس ایپ پر اطلاع بھیجیں۔" },
  { img: "wk", alt: "کاریگر کا کام اور مزدوری", title: "کاریگر کی مزدوری", text: "کس کے پاس کون سا سوٹ ہے اور کتنی رقم بنی، پیشگی نکال کر۔" },
  { img: "acc", alt: "ماہانہ وصولی اور بچت", title: "مہینے کا حساب", text: "کتنی رقم آئی، کتنی مزدوری اور خرچ گیا، اور گاہکوں سے کتنا لینا ہے۔" },
];

const steps = [
  ["ڈاؤن لوڈ کریں", "اس صفحے کا پیلا بٹن دبائیں۔ فائل تقریباً 10 MB ہے۔"],
  ["انسٹال کریں", "ڈاؤن لوڈ ہوئی فائل کھولیں۔ فون پوچھے تو اپنے براؤزر کو ایپ انسٹال کرنے کی اجازت دیں، پھر Install دبائیں۔"],
  ["دکان بنائیں", "نام اور سلائی کے ریٹ لکھیں، پھر پہلا آرڈر درج کریں۔"],
];

const faqs = [
  ["کیا یہ واقعی مفت ہے؟", "جی ہاں۔ نہ لائسنس، نہ ماہانہ فیس، نہ اشتہار۔"],
  ["ایک دن میں زیادہ آرڈر آ جائیں تو؟", "اپنی روز کی گنجائش لکھ دیں۔ اس سے زیادہ سوٹ لینے پر ایپ پہلے ہی خبردار کر دے گی۔"],
  ["ناپ بدل جائے تو پرانے آرڈر کا کیا ہوگا؟", "پرانے آرڈر میں وہی ناپ رہتا ہے جس پر سوٹ سلا تھا۔"],
  ["کیا زنانہ سوٹ اور ویسکوٹ بھی ہیں؟", "جی ہاں۔ مردانہ، زنانہ، ویسکوٹ، پینٹ، کوٹ اور بچوں کے سوٹ موجود ہیں، اور اپنی قسم بھی بنا سکتے ہیں۔"],
  ["کپڑے کی تصویر بیک اپ میں جاتی ہے؟", "نہیں، تصویریں صرف اسی فون میں رہتی ہیں۔"],
  ["میرا حساب کہاں رہتا ہے؟", "آپ کے اپنے فون میں۔ آپ کے گاہکوں کے ناپ اور نمبر ہمارے پاس نہیں آتے، اس لیے ایپ سے باقاعدہ بیک اپ لے کر گوگل ڈرائیو پر رکھ لیں۔ نئے فون میں وہی فائل چنیں، سارا حساب واپس آ جائے گا۔"],
  ["کیا دو فون ایک ساتھ چلیں گے؟", "نہیں، ہر فون کا حساب الگ ہے۔"],
  ["فون خبردار کیوں کرتا ہے؟", "اینڈرائیڈ ہر اُس ایپ پر یہ پیغام دکھاتا ہے جو Play Store کے بجائے کسی ویب سائٹ سے لی جائے۔ ایپ ہمیشہ اسی صفحے سے لیں۔"],
  ["نیا ورژن کیسے لگاؤں؟", "پہلے بیک اپ لیں۔ پرانی ایپ ڈیلیٹ نہ کریں، نئی فائل کھول کر Update دبا دیں، حساب محفوظ رہے گا۔"],
  ["کیا یہ آئی فون پر چلتی ہے؟", "نہیں، یہ صرف اینڈرائیڈ 7 یا اس سے نئے فون کے لیے ہے۔"],
];

function DownloadButton() {
  return (
    <a href={APK} download="HMT-Darzi.apk" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#ffc21a] px-8 py-4 text-[#2b1d00] shadow-lg transition hover:bg-[#ffb000]">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 flex-none" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" />
      </svg>
      <span className="text-xl leading-[2]" style={ur}>مفت ڈاؤن لوڈ کریں</span>
    </a>
  );
}

function Phone({ name, alt, eager }) {
  return (
    <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[2rem] border-[7px] border-[#16202b] bg-[#16202b] shadow-2xl">
      <img src={`/darzi/${name}.webp`} alt={alt} width={585} height={1200} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-[1.5rem]" />
    </div>
  );
}

export default function DarziPage() {
  return (
    <div dir="rtl" lang="ur" className="bg-[#fbfaf6] text-right text-[#16202b]">
      <section className="bg-[#27496d] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <div className="flex items-center gap-4">
              <img src="/darzi/icon.png" alt="" width={64} height={64} className="h-16 w-16 rounded-2xl ring-1 ring-white/30" />
              <p dir="ltr" className="text-2xl font-bold">HMT Darzi</p>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[2] sm:text-5xl sm:leading-[2]" style={ur}>درزی کی دکان کا پورا کام موبائل پر</h1>
            <p className="mt-3 max-w-xl text-lg leading-[2.4] text-white/90" style={ur}>
              گاہکوں کے ناپ، آرڈر، دینے کی تاریخیں، کاریگروں کی مزدوری اور باقی رقم۔ سب کچھ اردو میں، انٹرنیٹ کے بغیر۔
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DownloadButton />
              <a href="#install" className="px-2 text-lg leading-[2.2] underline underline-offset-8" style={ur}>انسٹال کا طریقہ</a>
            </div>
            <p className="mt-4 text-lg leading-[2.2]" style={ur}>بالکل مفت، نہ لائسنس نہ ماہانہ فیس</p>
            <p dir="ltr" className="text-right text-sm text-white/80">Version {VERSION} · {SIZE} · Android 7 or newer</p>
          </div>
          <Phone name="home" alt="HMT Darzi کا پہلا صفحہ، دینے کی تاریخوں کا کیلنڈر" eager />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>ایپ کیا کرتی ہے</h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.img}>
              <Phone name={f.img} alt={f.alt} />
              <h3 className="mt-6 text-xl font-bold leading-[2.2]" style={ur}>{f.title}</h3>
              <p className="mt-1 leading-[2.4] text-[#4a525e]" style={ur}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="install" className="scroll-mt-4 bg-[#f6f3ea]">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>انسٹال کرنے کا طریقہ</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#27496d] text-xl font-extrabold text-white">{["۱", "۲", "۳"][i]}</span>
                <h3 className="mt-3 text-xl font-bold leading-[2.2]" style={ur}>{t}</h3>
                <p className="leading-[2.4] text-[#4a525e]" style={ur}>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>عام سوالات</h2>
        <div className="mt-4 divide-y divide-[#ddd8ca]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-3">
              <summary className="cursor-pointer text-lg font-bold leading-[2.4]" style={ur}>{q}</summary>
              <p className="pb-2 leading-[2.4] text-[#4a525e]" style={ur}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#27496d] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>عید کے رش سے پہلے اپنی کاپی موبائل پر لائیں</h2>
          <DownloadButton />
          <div className="flex flex-wrap justify-center gap-3">
            <a href={HELP} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>مدد کے لیے واٹس ایپ کریں</a>
            <a href={CHANNEL} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>ہمارا واٹس ایپ چینل فالو کریں</a>
            <a href={SHARE} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>کسی درزی کو بھیجیں</a>
          </div>
        </div>
      </section>
    </div>
  );
}
