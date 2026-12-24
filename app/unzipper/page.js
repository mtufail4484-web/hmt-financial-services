const VERSION = "2.0";
const SIZE = "360 KB";
const APK = "/unzipper/HMT-Unzipper.apk";
const CHANNEL = "https://whatsapp.com/channel/0029Vb8QglDIHphB2UZcLW3H";
const SHARE = "https://wa.me/?text=" + encodeURIComponent("HMT Unzipper: موبائل پر ZIP فائل کھولنے کی مفت ایپ\nhttps://www.hmtfinancialservices.com/unzipper");
const HELP = "https://wa.me/923422981356?text=" + encodeURIComponent("السلام علیکم! مجھے HMT Unzipper کے بارے میں مدد چاہیے۔");
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };

const features = [
  { img: "list", alt: "ZIP کے اندر موجود فائلوں کی فہرست", title: "پہلے دیکھیں، پھر نکالیں", text: "ZIP کھولتے ہی اندر کی ہر فائل کا نام اور سائز نظر آتا ہے۔ صرف وہی چنیں جو چاہیے، باقی چھوڑ دیں۔" },
  { img: "password", alt: "پاس ورڈ لکھنے کی جگہ", title: "پاس ورڈ والی ZIP بھی", text: "جو پاس ورڈ آپ کو دیا گیا ہو وہ لکھیں اور فائلیں نکال لیں۔ پاس ورڈ معلوم نہ ہو تو ایپ اسے نہیں توڑتی۔" },
  { img: "done", alt: "نکالی گئی فائلیں اور کھولنے کا بٹن", title: "وہیں سے کھولیں یا بھیجیں", text: "فائلیں Download کے فولڈر میں الگ جگہ محفوظ ہوتی ہیں۔ نام پر دبا کر کھولیں یا واٹس ایپ پر بھیج دیں۔" },
];

const steps = [
  ["ڈاؤن لوڈ کریں", "اس صفحے کا پیلا بٹن دبائیں۔ فائل بہت چھوٹی ہے، چند سیکنڈ میں آ جائے گی۔"],
  ["انسٹال کریں", "ڈاؤن لوڈ ہوئی فائل کھولیں۔ فون پوچھے تو اپنے براؤزر کو ایپ انسٹال کرنے کی اجازت دیں، پھر Install دبائیں۔"],
  ["ZIP کھولیں", "ایپ میں “ZIP فائل چنیں” دبائیں، یا فائل مینیجر میں ZIP پر دبا کر HMT Unzipper چنیں۔"],
];

const faqs = [
  ["کیا یہ مفت ہے؟", "جی ہاں، بالکل مفت۔ نہ اکاؤنٹ بنانا ہے، نہ اشتہار ہیں۔"],
  ["کیا میری فائلیں کہیں بھیجی جاتی ہیں؟", "نہیں۔ ایپ کے پاس انٹرنیٹ کی اجازت ہی نہیں، اس لیے فائلیں آپ کے فون سے باہر نہیں جا سکتیں۔"],
  ["کیا RAR اور 7z بھی کھلتی ہیں؟", "نہیں، یہ ایپ صرف ZIP فائلیں کھولتی ہے۔ RAR یا 7z دیں تو ایپ صاف بتا دیتی ہے۔"],
  ["فائلیں کہاں محفوظ ہوتی ہیں؟", "فون کے Download فولڈر میں HMT Unzipper کے اندر۔ چاہیں تو “بدلیں” دبا کر کوئی اور فولڈر چن لیں۔ اینڈرائیڈ 9 اور اس سے پرانے فون میں فولڈر آپ خود چنتے ہیں۔"],
  ["فون خبردار کیوں کرتا ہے؟", "اینڈرائیڈ ہر اُس ایپ پر یہ پیغام دکھاتا ہے جو Play Store کے بجائے کسی ویب سائٹ سے لی جائے۔ ایپ ہمیشہ اسی صفحے سے لیں۔"],
  ["میرے پاس پہلے والی Unzipper ایپ ہے، کیا کروں؟", "نئی HMT Unzipper الگ ایپ ہے۔ اسے انسٹال کر کے پرانی کو ڈیلیٹ کر دیں، نکالی ہوئی فائلیں اپنی جگہ رہیں گی۔"],
  ["کیا یہ آئی فون پر چلتی ہے؟", "نہیں، یہ صرف اینڈرائیڈ 7 یا اس سے نئے فون کے لیے ہے۔"],
];

function DownloadButton() {
  return (
    <a href={APK} download="HMT-Unzipper.apk" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#ffc21a] px-8 py-4 text-[#2b1d00] shadow-lg transition hover:bg-[#ffb000]">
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
      <img src={`/unzipper/${name}.webp`} alt={alt} width={585} height={1200} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-[1.5rem]" />
    </div>
  );
}

export default function UnzipperPage() {
  return (
    <div dir="rtl" lang="ur" className="bg-[#f4f6fb] text-right text-[#14202e]">
      <section className="bg-[#102d63] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <div className="flex items-center gap-4">
              <img src="/unzipper/icon.png" alt="" width={64} height={64} className="h-16 w-16 rounded-2xl ring-1 ring-white/30" />
              <p dir="ltr" className="text-2xl font-bold">HMT Unzipper</p>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[2] sm:text-5xl sm:leading-[2]" style={ur}>ZIP فائل اب موبائل پر کھولیں</h1>
            <p className="mt-3 max-w-xl text-lg leading-[2.4] text-blue-50" style={ur}>
              واٹس ایپ یا ای میل پر ZIP آئی ہے؟ دیکھیں اندر کیا ہے، پھر سب کچھ نکالیں یا صرف اپنے کام کی فائلیں۔ اردو اور انگریزی دونوں میں۔
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DownloadButton />
              <a href="#install" className="px-2 text-lg leading-[2.2] underline underline-offset-8" style={ur}>انسٹال کا طریقہ</a>
            </div>
            <p className="mt-4 text-lg leading-[2.2]" style={ur}>اشتہار نہیں، اکاؤنٹ نہیں، انٹرنیٹ نہیں</p>
            <p dir="ltr" className="text-right text-sm text-blue-100">Version {VERSION} · {SIZE} · Android 7 or newer</p>
          </div>
          <Phone name="home" alt="HMT Unzipper کی ہوم سکرین" eager />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>ایپ کیا کرتی ہے</h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.img}>
              <Phone name={f.img} alt={f.alt} />
              <h3 className="mt-6 text-xl font-bold leading-[2.2]" style={ur}>{f.title}</h3>
              <p className="mt-1 leading-[2.4] text-[#41505f]" style={ur}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="install" className="scroll-mt-4 bg-[#e5ebf8]">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>انسٹال کرنے کا طریقہ</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#102d63] text-xl font-extrabold text-white">{["۱", "۲", "۳"][i]}</span>
                <h3 className="mt-3 text-xl font-bold leading-[2.2]" style={ur}>{t}</h3>
                <p className="leading-[2.4] text-[#41505f]" style={ur}>{d}</p>
              </li>
            ))}
          </ol>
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

      <section className="bg-[#102d63] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
          <h2 className="text-3xl font-bold leading-[2.2]" style={ur}>اگلی ZIP فائل کے لیے تیار رہیں</h2>
          <DownloadButton />
          <div className="flex flex-wrap justify-center gap-3">
            <a href={HELP} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>مدد کے لیے واٹس ایپ کریں</a>
            <a href={CHANNEL} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>ہمارا واٹس ایپ چینل فالو کریں</a>
            <a href={SHARE} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/60 px-5 py-2 leading-[2.2] transition hover:bg-white/10" style={ur}>کسی دوست کو بھیجیں</a>
          </div>
        </div>
      </section>
    </div>
  );
}
