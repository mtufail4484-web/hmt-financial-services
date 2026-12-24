const VERSION = "1.0";
const SIZE = "10 MB";
const APK = "/qist/HMT-Qist.apk";
const CHANNEL = "https://whatsapp.com/channel/0029Vb8QglDIHphB2UZcLW3H";
const SHARE = "https://wa.me/?text=" + encodeURIComponent("HMT Qist: قسطوں پر سامان بیچنے والوں کے لیے وصولی اور کھاتوں کا حساب، مفت موبائل ایپ\nhttps://www.hmtfinancialservices.com/qist");
const HELP = "https://wa.me/923422981356?text=" + encodeURIComponent("السلام علیکم! مجھے HMT Qist ایپ کے بارے میں بات کرنی ہے۔");
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };

const features = [
  { img: "new", alt: "قسطوں پر نئی فروخت", title: "قسطیں خود بن جاتی ہیں", text: "قیمت، پیشگی اور مہینے لکھیں۔ ہر قسط کی رقم اور آخری تاریخ فوراً سامنے۔" },
  { img: "acct", alt: "ایک کھاتے کی تمام قسطیں", title: "ہر کھاتہ ایک نظر میں", text: "کون سی قسط ادا ہے، کون سی لیٹ، اور کتنی رقم باقی۔ ضامن کا نمبر بھی ساتھ۔" },
  { img: "receipt", alt: "وصولی کی رسید", title: "رسید واٹس ایپ پر", text: "رقم ملتے ہی رسید تیار، باقی رقم اور اگلی قسط کی تاریخ کے ساتھ۔" },
  { img: "acc", alt: "ماہانہ وصولی اور نفع", title: "مہینے کا نفع", text: "کتنی قسطیں بنتی تھیں، کتنی آئیں، اور وصول شدہ رقم پر کتنا نفع ہوا۔" },
];

const steps = [
  ["ڈاؤن لوڈ کریں", "اس صفحے کا پیلا بٹن دبائیں۔ فائل تقریباً 10 MB ہے۔"],
  ["انسٹال کریں", "ڈاؤن لوڈ ہوئی فائل کھولیں۔ فون پوچھے تو اپنے براؤزر کو ایپ انسٹال کرنے کی اجازت دیں، پھر Install دبائیں۔"],
  ["دکان بنائیں", "نام لکھیں، پھر گاہک اور ضامن کے ساتھ پہلی فروخت درج کریں۔"],
];

const faqs = [
  ["کیا یہ واقعی مفت ہے؟", "جی ہاں۔ نہ لائسنس، نہ ماہانہ فیس، نہ اشتہار۔"],
  ["کیا HMT قسطوں پر سامان یا قرض دیتی ہے؟", "نہیں۔ یہ صرف دکانداروں کے حساب کی ایپ ہے۔ ہم نہ سامان بیچتے ہیں، نہ قرض دیتے ہیں، نہ کسی کی قسط لیتے ہیں۔"],
  ["کیا ایپ لیٹ ہونے پر جرمانہ یا سود لگاتی ہے؟", "نہیں۔ قیمت شروع میں طے ہوتی ہے اور ایپ اس میں کچھ نہیں بڑھاتی۔"],
  ["پرانے چلتے کھاتے کیسے لکھوں؟", "پرانی تاریخ کے ساتھ فروخت درج کریں اور لکھ دیں کہ کتنی قسطیں پہلے آ چکی ہیں۔"],
  ["گاہک تھوڑی رقم دے تو؟", "جتنی رقم ملے لکھ دیں۔ وہ سب سے پرانی باقی قسط میں جاتی ہے۔"],
  ["گاہکوں کی ذاتی تفصیل محفوظ کیسے رکھوں؟", "فون پر لاک لگائیں اور بیک اپ کی فائل کسی گروپ میں نہ بھیجیں۔"],
  ["میرا حساب کہاں رہتا ہے؟", "آپ کے اپنے فون میں۔ آپ کے گاہکوں اور ضامنوں کی تفصیل ہمارے پاس نہیں آتے، اس لیے ایپ سے باقاعدہ بیک اپ لے کر گوگل ڈرائیو پر رکھ لیں۔ نئے فون میں وہی فائل چنیں، سارا حساب واپس آ جائے گا۔"],
  ["کیا دو فون ایک ساتھ چلیں گے؟", "نہیں، ہر فون کا حساب الگ ہے۔"],
  ["فون خبردار کیوں کرتا ہے؟", "اینڈرائیڈ ہر اُس ایپ پر یہ پیغام دکھاتا ہے جو Play Store کے بجائے کسی ویب سائٹ سے لی جائے۔ ایپ ہمیشہ اسی صفحے سے لیں۔"],
  ["نیا ورژن کیسے لگاؤں؟", "پہلے بیک اپ لیں۔ پرانی ایپ ڈیلیٹ نہ کریں، نئی فائل کھول کر Update دبا دیں، حساب محفوظ رہے گا۔"],
  ["کیا یہ آئی فون پر چلتی ہے؟", "نہیں، یہ صرف اینڈرائیڈ 7 یا اس سے نئے فون کے لیے ہے۔"],
];

function DownloadButton() {
  return (
    <a href={APK} download="HMT-Qist.apk" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#ffc21a] px-8 py-4 text-[#2b1d00] shadow-lg transition hover:bg-[#ffb000]">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 flex-none" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" />
      </svg>
      <span className="text-xl leading-[2]" style={ur}>مفت ڈاؤن لوڈ کریں</span>
    </a>
  );
}

function Phone({ name, alt, eager }) {
  return (
    <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[2rem] border-[7px] border-[#221631] bg-[#221631] shadow-2xl">
      <img src={`/qist/${name}.webp`} alt={alt} width={585} height={1200} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-[1.5rem]" />
    </div>
  );
}

export default function QistPage() {
  return (
    <div dir="rtl" lang="ur" className="bg-[#fcfafd] text-right text-[#221631]">
      <section className="bg-[#55307d] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <div className="flex items-center gap-4">
              <img src="/qist/icon.png" alt="" width={64} height={64} className="h-16 w-16 rounded-2xl ring-1 ring-white/30" />
              <p dir="ltr" className="text-2xl font-bold">HMT Qist</p>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[2] sm:text-5xl sm:leading-[2]" style={ur}>قسطوں کی دکان کا پورا حساب موبائل پر</h1>
            <p className="mt-3 max-w-xl text-lg leading-[2.4] text-white/90" style={ur}>
              آج کس سے کتنا لینا ہے، کون کتنے دن لیٹ ہے اور مارکیٹ میں کل کتنی رقم ہے۔ سب کچھ اردو میں، انٹرنیٹ کے بغیر۔
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DownloadButton />
              <a href="#install" className="px-2 text-lg leading-[2.2] underline underline-offset-8" style={ur}>انسٹال کا طریقہ</a>
            </div>
            <p className="mt-4 text-lg leading-[2.2]" style={ur}>بالکل مفت، نہ لائسنس نہ ماہانہ فیس</p>
            <p dir="ltr" className="text-right text-sm text-white/80">Version {VERSION} · {SIZE} · Android 7 or newer</p>
          </div>
          <Phone name="home" alt="HMT Qist کا پہلا صفحہ، آج کی وصولی اور لیٹ قسطیں" eager />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>ایپ کیا کرتی ہے</h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.img}>
              <Phone name={f.img} alt={f.alt} />
              <h3 className="mt-6 text-xl font-bold leading-[2.2]" style={ur}>{f.title}</h3>
              <p className="mt-1 leading-[2.4] text-[#574a66]" style={ur}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="install" className="scroll-mt-4 bg-[#f5f1f8]">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>انسٹال کرنے کا طریقہ</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#55307d] text-xl font-extrabold text-white">{["۱", "۲", "۳"][i]}</span>
                <h3 className="mt-3 text-xl font-bold leading-[2.2]" style={ur}>{t}</h3>
                <p className="leading-[2.4] text-[#574a66]" style={ur}>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>عام سوالات</h2>
        <div className="mt-4 divide-y divide-[#ded3e7]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-3">
              <summary className="cursor-pointer text-lg font-bold leading-[2.4]" style={ur}>{q}</summary>
              <p className="pb-2 leading-[2.4] text-[#574a66]" style={ur}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#55307d] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>آج ہی اپنے کھاتے موبائل پر لائیں</h2>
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
