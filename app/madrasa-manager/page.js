import Image from "next/image";

const WA = "https://wa.me/923422981356?text=" + encodeURIComponent("Assalam o Alaikum, I want the 5-day free trial of HMT School & Madrasa Manager.");
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };

const problems = [
  "کس نے فیس دی، کس کی باقی ہے؟ یاد ہی نہیں رہتا",
  "حاضری رجسٹر گم ہوا تو پورے سال کا ریکارڈ ختم",
  "رزلٹ کارڈ بنانے میں کئی کئی دن لگ جاتے ہیں",
  "حفظ کا سبق، سبقی اور منزل کاغذوں میں بکھرا ہوا",
  "والدین کو بار بار فون کر کے یاد دلانا پڑتا ہے",
];

const groups = [
  {
    title: "Students & attendance",
    urdu: "طلبہ اور حاضری",
    items: ["Admission form with photo, auto roll numbers", "Admission enquiries with follow-up reminders", "ID cards with barcode, certificates", "Class attendance in one minute, on mobile too", "WhatsApp message to absent students' parents", "Holiday calendar for Eid and vacations"],
  },
  {
    title: "Hifz, exams & timetable",
    urdu: "حفظ، امتحانات اور ٹائم ٹیبل",
    items: ["Daily sabaq, sabqi and manzil record", "Targets: see who is behind", "Huffaz list and Hifz completion certificate", "Datesheet, roll number slips, marks and positions", "Colour result cards and annual combined result", "Convert marks (100 → 20), timetable clash check"],
  },
  {
    title: "Fees, accounts & salaries",
    urdu: "فیس، حساب اور تنخواہیں",
    items: ["Fee vouchers, receipts and quick collection", "Old dues remembered, defaulters list", "WhatsApp fee reminders to all parents", "Sibling discount, late fine, extra charges", "Cash book, income, expenses, month and year closing", "Staff attendance, automatic salary and slips"],
  },
  {
    title: "Whole campus",
    urdu: "پورا کیمپس",
    items: ["Many office computers and teachers' phones on one data, no internet", "Boys and girls campuses, combined reports", "Transport: routes, van fee, driver lists", "Library: issue, return and fines", "Hostel: rooms, night attendance, gate pass", "Kitchen: daily meals, ration stock, monthly cost"],
  },
  {
    title: "Safe & easy",
    urdu: "محفوظ اور آسان",
    items: ["Separate logins: admin, teacher, accountant", "Automatic daily backup, password-locked backup on WhatsApp", "PDF of every report in one click", "Your logo and letterhead on every print", "18 ready reports and your own custom report", "14 ready announcements: Eid, exams, admissions"],
  },
  {
    title: "Your language, your computer",
    urdu: "آپ کی زبان، آپ کا کمپیوٹر",
    items: ["Urdu and English with one tap", "Works fully offline, no monthly internet bill", "Computer and mobile", "Your data stays with you", "Urdu installation guide included", "Setup help and staff training"],
  },
];

const packages = [
  { name: "Basic", desc: "Students, attendance, exams, fees, staff, reports" },
  { name: "Madrasa", desc: "Basic + Hifz, hostel, kitchen, library, ID cards, timetable" },
  { name: "School", desc: "Basic + timetable, datesheet, payroll, transport, library" },
  { name: "Pro", desc: "Everything in Madrasa and School", best: true },
];

const posts = [
  "Is your institution still on registers?",
  "One app — the whole institution",
  "Students & attendance",
  "Hifz, exams & result cards",
  "Fees, accounts & salaries",
  "Network, campuses & services",
  "Safe, easy, in your language",
  "5-day free trial",
];

function Tick() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-1 h-5 w-5 flex-none">
      <circle cx="12" cy="12" r="11" fill="#0b5d3b" />
      <path d="m7 12.5 3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function MadrasaManagerPage() {
  return (
    <div className="min-h-screen bg-[#fbfaf6] text-[#17221c]">
      <main>
        {/* Hero */}
        <section className="bg-[#073d27] text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:py-16">
            <div>
              <p className="text-sm font-bold tracking-wide text-[#e8b94a]">HMT SCHOOL &amp; MADRASA MANAGER</p>
              <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">One app for your school &amp; madrasa.</h1>
              <p dir="rtl" className="mt-4 text-3xl leading-[1.9] text-[#e8b94a] sm:text-4xl" style={ur}>
                اسکول اور مدرسے کا پورا نظام — ایک ہی ایپ میں
              </p>
              <p className="mt-3 max-w-xl text-lg text-emerald-50">
                Admissions, attendance, Hifz, exams, fees, salaries, campuses and more. Urdu and English, on computer and mobile, without internet.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={WA} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-[#25d366] px-6 py-3.5 text-base font-extrabold text-[#06301b] shadow-lg transition hover:bg-[#3be37a]">
                  Get 5-day free trial on WhatsApp
                </a>
                <a href="#features" className="rounded-xl border border-white/30 px-6 py-3.5 text-base font-bold transition hover:bg-white/10">
                  See all features
                </a>
              </div>
              <p className="mt-4 text-sm text-emerald-100">WhatsApp / Call: <b className="text-white">0342-2981356</b> · Setup help and training included</p>
            </div>
            <div className="mx-auto w-full max-w-sm">
              <Image src="/madrasa-manager/HMT-post-2.png" alt="HMT School & Madrasa Manager dashboard and main promises" width={1080} height={1350} priority className="h-auto w-full rounded-3xl shadow-2xl ring-1 ring-white/10" />
            </div>
          </div>
        </section>

        {/* Problems */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div dir="rtl" className="text-right">
              <h2 className="text-4xl leading-[1.9] text-[#0b5d3b] sm:text-5xl" style={ur}>کیا آپ کا ادارہ آج بھی رجسٹروں پر چل رہا ہے؟</h2>
              <ul className="mt-4 space-y-1">
                {problems.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-2xl leading-[2]" style={ur}>
                    <span aria-hidden="true" className="mt-3 inline-grid h-6 w-6 flex-none place-items-center rounded-full bg-[#c0392b] text-sm font-bold text-white" style={{ fontFamily: "Arial" }}>✕</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-[#e3e0d6]">
              <p className="text-sm font-bold tracking-wide text-[#0b5d3b]">THE SOLUTION</p>
              <p className="mt-2 text-2xl font-extrabold">Everything in one place, saved safely on your own computer.</p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-center">
                {[["312", "Students"], ["96%", "Present today"], ["Rs 4.2L", "Fee collected"], ["Rs 38k", "Old dues"]].map(([v, l]) => (
                  <div key={l} className="rounded-2xl bg-[#eef6f1] p-4">
                    <div className="text-2xl font-extrabold text-[#0b5d3b]">{v}</div>
                    <div className="text-sm text-slate-600">{l}</div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-500">Sample figures</p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-3xl font-extrabold">All features at a glance</h2>
            <p dir="rtl" className="text-2xl leading-[1.9] text-[#0b5d3b]" style={ur}>تمام سہولیات ایک نظر میں</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {groups.map((g) => (
                <div key={g.title} className="rounded-2xl bg-[#fbfaf6] p-6 ring-1 ring-[#e3e0d6]">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-extrabold text-[#0b5d3b]">{g.title}</h3>
                    <span dir="rtl" className="text-xl leading-[1.8] text-slate-600" style={ur}>{g.urdu}</span>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {g.items.map((it) => (
                      <li key={it} className="flex gap-2.5 text-[15px] leading-6"><Tick /><span>{it}</span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Posts gallery */}
        <section id="posts" className="mx-auto max-w-6xl scroll-mt-4 px-4 py-12 sm:px-6">
          <h2 className="text-3xl font-extrabold">See it in 8 pictures</h2>
          <p className="mt-1 text-slate-600">Tap a picture to open it full size. Share them with other madrasas and schools on WhatsApp.</p>
          <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 md:grid md:grid-cols-4 md:overflow-visible">
            {posts.map((t, i) => (
              <a key={t} href={`/madrasa-manager/HMT-post-${i + 1}.png`} target="_blank" rel="noopener" className="w-[72%] flex-none snap-start sm:w-[45%] md:w-auto">
                <Image src={`/madrasa-manager/HMT-post-${i + 1}.png`} alt={`Post ${i + 1}: ${t}`} width={1080} height={1350} className="h-auto w-full rounded-2xl shadow-md ring-1 ring-[#e3e0d6] transition hover:shadow-xl" />
                <span className="mt-2 block text-sm font-semibold">{i + 1}. {t}</span>
              </a>
            ))}
          </div>
        </section>

        {/* Packages + steps */}
        <section className="bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-3xl font-extrabold">Choose your package</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {packages.map((p) => (
                <div key={p.name} className={`flex flex-col rounded-2xl p-6 ${p.best ? "bg-[#0b5d3b] text-white" : "bg-[#fbfaf6] ring-1 ring-[#e3e0d6]"}`}>
                  <div className="flex items-center gap-2 text-xl font-extrabold">
                    {p.name}
                    {p.best && <span className="rounded-full bg-[#e8b94a] px-2.5 py-0.5 text-xs font-bold text-[#17221c]">BEST</span>}
                  </div>
                  <p className={`mt-2 flex-1 text-sm leading-6 ${p.best ? "text-emerald-50" : "text-slate-600"}`}>{p.desc}</p>
                  <a href={WA} target="_blank" rel="noopener noreferrer" className={`mt-4 text-sm font-bold underline ${p.best ? "text-[#e8b94a]" : "text-[#0b5d3b]"}`}>Ask price on WhatsApp</a>
                </div>
              ))}
            </div>

            <h2 className="mt-12 text-3xl font-extrabold">Start in 3 easy steps</h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {[["Message us on WhatsApp", "Get your free 5-day trial file."], ["Open it and follow the setup", "Add your name, logo, classes and fees."], ["Like it? Get your licence", "All your trial data stays."]].map(([a, b], i) => (
                <li key={a} className="flex gap-4 rounded-2xl bg-[#fbfaf6] p-5 ring-1 ring-[#e3e0d6]">
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-[#e8b94a] text-lg font-extrabold">{i + 1}</span>
                  <span><b className="block">{a}</b><span className="text-sm text-slate-600">{b}</span></span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Guide + final CTA */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 ring-1 ring-[#e3e0d6]">
              <h2 className="text-2xl font-extrabold">Urdu installation guide</h2>
              <p dir="rtl" className="mt-1 text-xl leading-[1.9] text-[#0b5d3b]" style={ur}>اردو انسٹالیشن گائیڈ — ایک کمپیوٹر سے پورے نیٹ ورک تک</p>
              <p className="mt-2 text-sm text-slate-600">One computer, office network, teachers&apos; phones, campuses, licence, moving to a new computer and common problems. 11 pages, A4.</p>
              <a href="/madrasa-manager/HMT-Installation-Guide-Urdu.pdf" target="_blank" rel="noopener" className="mt-4 inline-block rounded-xl bg-[#0b5d3b] px-5 py-3 font-bold text-white transition hover:bg-[#08482d]">Open the guide (PDF)</a>
            </div>
            <div className="rounded-2xl bg-[#073d27] p-6 text-white">
              <p className="text-sm font-bold tracking-wide text-[#e8b94a]">FREE 5-DAY TRIAL</p>
              <h2 className="mt-1 text-2xl font-extrabold">Try it with your own students today.</h2>
              <p dir="rtl" className="mt-1 text-xl leading-[1.9] text-emerald-50" style={ur}>سیٹ اپ اور تربیت شامل · اردو اور انگلش میں سپورٹ</p>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-xl bg-[#25d366] px-5 py-3 font-extrabold text-[#06301b] transition hover:bg-[#3be37a]">WhatsApp 0342-2981356</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
