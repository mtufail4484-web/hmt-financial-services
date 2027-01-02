"use client";

import Link from "next/link";

export default function FreeServicesPage() {
  const freePortals = [
    {
      title: "HMT Urdu Writer — Free Android App",
      subtitle: "Urdu Nastaleeq • PDF Editor • Book Covers • CV & Paper Formats",
      desc: "Write Urdu on your phone with a built-in keyboard, use ready CV, application and question paper formats, edit and sign PDFs, make book covers and certificates, and save as PDF or Word. Works offline.",
      image: "/urdu-writer/share.png",
      link: "/urdu-writer",
      badge: "✍️ URDU WRITER APP",
      btnText: "📲 Download the App",
      color: "from-emerald-600 to-green-700",
    },
    {
      title: "HMT POS — Free Shop App",
      subtitle: "Bills • Barcode • Stock • Udhaar • Profit",
      desc: "Run your shop from your phone in Urdu or English. For kiryana, clothes, mobile and medical shops. Prints on Bluetooth receipt printers and works offline.",
      image: "/pos/share.png",
      link: "/pos",
      badge: "🧾 SHOP POS APP",
      btnText: "📲 Download the App",
      color: "from-emerald-700 to-green-900",
    },
    {
      title: "HMT Doodh — Free Milk Shop App",
      subtitle: "Counter Sales • Home Delivery • Monthly Bills • Stock",
      desc: "Sell milk, dahi, barfi, ghee and makhan by weight or by money, mark missed days at each house, and send monthly bills on WhatsApp. In Urdu, offline.",
      image: "/doodh/share.png",
      link: "/doodh",
      badge: "🥛 MILK SHOP APP",
      btnText: "📲 Download the App",
      color: "from-orange-800 to-amber-950",
    },
    {
      title: "HMT Darzi — Free Tailor Shop App",
      subtitle: "Measurements • Orders • Delivery Dates • Workers",
      desc: "Keep every customer’s measurements, see how many suits are due each day, pay workers by piece and tell customers on WhatsApp when a suit is ready. In Urdu, offline.",
      image: "/darzi/share.png",
      link: "/darzi",
      badge: "🧵 TAILOR SHOP APP",
      btnText: "📲 Download the App",
      color: "from-sky-900 to-slate-950",
    },
    {
      title: "HMT Repair — Free Repair Shop App",
      subtitle: "Job Slips • Price Approval • Parts • Warranty",
      desc: "Give every phone, laptop, TV or fan a numbered slip, get the price approved on WhatsApp, track parts and warranty, and work out each technician’s share. In Urdu, offline.",
      image: "/repair/share.png",
      link: "/repair",
      badge: "🔧 REPAIR SHOP APP",
      btnText: "📲 Download the App",
      color: "from-slate-700 to-slate-950",
    },
    {
      title: "HMT Qist — Free Instalment Shop App",
      subtitle: "Schedules • Late Dues • Guarantors • Receipts",
      desc: "For shops that sell on instalments. See who owes today and who is late, keep guarantor details and send receipts on WhatsApp. It keeps accounts only; HMT does not sell or lend. In Urdu, offline.",
      image: "/qist/share.png",
      link: "/qist",
      badge: "🧾 INSTALMENT SHOP APP",
      btnText: "📲 Download the App",
      color: "from-purple-900 to-violet-950",
    },
    {
      title: "HMT Ghar — Free Home Register App",
      subtitle: "Milk • Maid • Expenses • Electricity • Udhaar",
      desc: "Mark missed milk days, the maid’s attendance and daily expenses, watch your electricity units and keep track of udhaar. In Urdu, offline.",
      image: "/ghar/share.png",
      link: "/ghar",
      badge: "🏠 HOME REGISTER APP",
      btnText: "📲 Download the App",
      color: "from-teal-800 to-cyan-950",
    },
    {
      title: "HMT Tuition — Free Tuition Centre App",
      subtitle: "Fees • Attendance • Tests • Reports to Parents on WhatsApp",
      desc: "Run your tuition centre or academy from your phone in Urdu. Collect fees, mark attendance, enter test marks and send parents receipts and reports. Works offline.",
      image: "/tuition/share.png",
      link: "/tuition",
      badge: "📒 TUITION APP",
      btnText: "📲 Download the App",
      color: "from-indigo-800 to-indigo-950",
    },
    {
      title: "HMT Committee — Free Committee (BC) App",
      subtitle: "Members • Instalments • Draw • Payouts • WhatsApp Receipts",
      desc: "Run your committee from your phone in Urdu. Mark who has paid, draw a name each month, record the money you hand over and send receipts on WhatsApp. Works offline.",
      image: "/committee/share.png",
      link: "/committee",
      badge: "🤝 COMMITTEE APP",
      btnText: "📲 Download the App",
      color: "from-rose-900 to-pink-950",
    },
    {
      title: "HMT Unzipper — Free ZIP Opener",
      subtitle: "Urdu & English • Password ZIPs • No Ads • Works Offline",
      desc: "Open a ZIP file on your phone, see what is inside, and take out everything or only the files you need. Your files never leave your phone.",
      image: "/unzipper/share.png",
      link: "/unzipper",
      badge: "🗂️ ZIP OPENER APP",
      btnText: "📲 Download the App",
      color: "from-blue-700 to-indigo-800",
    },
    {
      title: "HMT Calculator — Free Shop Calculator",
      subtitle: "Urdu & English • Bills on WhatsApp • Cash Count • Profit",
      desc: "Every number you enter stays on screen. Make a bill and send it on WhatsApp, count your cash, and work out profit, discount, sales tax, weight price and instalments.",
      image: "/calculator/share.png",
      link: "/calculator",
      badge: "🧮 SHOP CALCULATOR",
      btnText: "🧮 Open the Calculator",
      color: "from-amber-500 to-yellow-600",
    },
    {
      title: "HMT Digital Library Portal",
      subtitle: "e-Books • Course Textbooks • Solved PDF Notes",
      desc: "Explore the official HMT Digital Library for downloadable IT e-books, computer course textbooks, ETEA/KPPSC guidebooks, and study references.",
      image: "/hmt-logo-new.png",
      link: "https://library.hmtfinancialservices.com",
      badge: "📖 DIGITAL LIBRARY PORTAL",
      btnText: "📚 Open Digital Library ↗",
      color: "from-purple-600 to-indigo-700",
      isExternal: true,
    },
    {
      title: "Daily MCQ Quiz of the Day",
      subtitle: "5 Fresh Daily MCQs • 🔥 Streak Tracker",
      desc: "Practice 5 fresh competitive exam MCQs daily, build your daily preparation streak, view detailed explanations, and earn score badges.",
      image: "/hmt-logo-new.png",
      link: "/daily-quiz",
      badge: "⚡ DAILY PRACTICE QUIZ",
      btnText: "🔥 Start Today's Quiz",
      color: "from-orange-500 to-red-600",
    },
    {
      title: "ETEA & KPPSC Merit Aggregate Calculator",
      subtitle: "PST • CT • SST • Computer Operator Formula",
      desc: "Instantly calculate your total recruitment merit percentage out of 100 based on official KPK government academic and test formulas.",
      image: "/hmt-logo-new.png",
      link: "/merit-calculator",
      badge: "🧮 MERIT CALCULATOR",
      btnText: "📊 Calculate Your Merit Score",
      color: "from-amber-500 to-yellow-600",
    },
    {
      title: "Roll No Slip & Exam Center Direct Finder",
      subtitle: "ETEA Slips • KPPSC • FPSC • NTS Roll Numbers",
      desc: "Direct official download links for exam roll number slips, test venue locators, and CNIC search guidelines across Pakistan.",
      image: "/hmt-logo-new.png",
      link: "/rollno-slips",
      badge: "📇 ROLL NO SLIP HUB",
      btnText: "📇 Find Your Roll No Slip",
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "Instant ATS Professional CV Builder",
      subtitle: "Free Resume Maker • ATS Templates • PDF Export",
      desc: "Generate clean, modern ATS-friendly resumes online. Ideal for computer course students and job seekers applying for govt & private posts.",
      image: "/Excel Automation.webp",
      link: "/cv-builder",
      badge: "📄 FREE ATS CV BUILDER",
      btnText: "📝 Create Your CV Now",
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Mobile MS Word Alternative & Rich Document to PDF",
      subtitle: "Headings • Paragraphs • Urdu (Jameel Noori) • English (Times New Roman) • Arabic",
      desc: "Work on MS Word style documents on mobile devices without installing Microsoft Word. Format headings, subheadings, rich paragraphs, lists, and convert to crisp PDF files.",
      image: "/Excel Automation.webp",
      link: "/document-editor",
      badge: "📝 MOBILE WORD TO PDF",
      btnText: "📄 Open Document Editor",
      color: "from-blue-600 to-indigo-700",
    },
    {
      title: "School & Madrasa Manager — WhatsApp Posts",
      subtitle: "8 Ready Posts • Urdu • Share in WhatsApp Channels & Groups",
      desc: "Free ready-made Urdu posts showing every feature of HMT School & Madrasa Manager. Open any picture full size, save it and share it with schools and madrasas.",
      image: "/madrasa-manager/HMT-post-2.png",
      link: "/madrasa-manager#posts",
      badge: "📲 WHATSAPP POSTS",
      btnText: "📲 View & Share the Posts",
      color: "from-green-600 to-emerald-700",
    },
    {
      title: "ETEA & Competitive Exam Mock Tests",
      subtitle: "ETEA KP • KPPSC • PPSC • FPSC • CSS",
      desc: "Free real-time timed mock tests with authentic question banks, skip MCQ feature, live progress tracking, and instant scorecard certificates.",
      image: "/hmt-logo-new.png",
      link: "/mock-test",
      badge: "🎯 FREE EXAM PORTAL",
      btnText: "🚀 Start Practice Mock Test",
      color: "from-amber-500 to-orange-600",
    },
    {
      title: "Free Live Computer Course",
      subtitle: "Free lectures • Batch 2027 with AI: Rs 500",
      desc: "Comprehensive computer training including Windows basics, Word, Excel, PowerPoint, CV creation, and office productivity skills with progress tracking.",
      image: "/computer-course.webp",
      link: "/computer-course",
      badge: "🎓 FREE LIVE COURSE",
      btnText: "📚 Enter Course Hub",
      color: "from-cyan-500 to-blue-600",
    },
    {
      title: "Free Student Tools & Office Utilities",
      subtitle: "CV Templates • Office Formulas • Calculators",
      desc: "Free online tools for students and job seekers. Practice MS Office shortcuts and access financial productivity tools.",
      image: "/Excel Automation.webp",
      link: "/tools",
      badge: "🛠️ FREE TOOLS",
      btnText: "⚙️ Access Free Tools",
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Official Student Verification Portal",
      subtitle: "QR Verification • Student IDs • Certificates",
      desc: "Public verification system to authenticate student enrollment, roll numbers, course completion certificates, and digital ID cards.",
      image: "/hmt-logo-new.png",
      link: "/verify",
      badge: "🔍 VERIFICATION PORTAL",
      btnText: "✅ Verify Certificate",
      color: "from-purple-500 to-indigo-600",
    },
    {
      title: "HMT Student Academy Portal",
      subtitle: "Lecture Progress • Assignments • Roll No Login",
      desc: "Dedicated student portal for watching course lectures, submitting assignments, tracking attendance, and communicating with academy instructors.",
      image: "/logo.webp",
      link: "/portal",
      badge: "💻 ACADEMY PORTAL",
      btnText: "🔑 Student Login Portal",
      color: "from-rose-500 to-pink-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between">
      <div>

        {/* HERO BANNER */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#031530] via-slate-900 to-slate-950 py-16 px-4 text-center border-b border-slate-800">
          <div className="max-w-4xl mx-auto space-y-4">
            <span className="px-4 py-1.5 rounded-full text-xs font-black bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase tracking-widest">
              🎁 100% Free Educational Resources
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              HMT Free Services & Student Resources Hub
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Empowering students and job candidates across Pakistan with free digital library textbooks, competitive exam mock tests, live computer courses, CV creation tools, and official certificate verification.
            </p>
          </div>
        </section>

        {/* PORTALS & SERVICES GRID */}
        <section className="max-w-7xl mx-auto px-4 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {freePortals.map((item, idx) => {
              if (item.isExternal) {
                return (
                  <a
                    key={idx}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden rounded-[2.5rem] bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-amber-400/60 hover:shadow-amber-500/20"
                  >
                    <div>
                      {/* Top Badge & Header */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="text-[11px] font-black px-3 py-1 rounded-full bg-slate-950 text-amber-300 border border-amber-500/30">
                          {item.badge}
                        </span>
                        <span className="text-xs text-emerald-400 font-bold">100% FREE</span>
                      </div>

                      {/* Image Display */}
                      <div className="h-44 w-full rounded-2xl overflow-hidden bg-slate-950 mb-5 flex items-center justify-center p-3">
                        <img
                          src={item.image} loading="lazy" decoding="async"
                          alt={item.title}
                          className="h-full w-full object-contain group-hover:scale-105 transition-all duration-500"
                        />
                      </div>

                      <h2 className="text-xl font-black text-white group-hover:text-amber-300 transition-colors">
                        {item.title}
                      </h2>
                      <p className="text-xs font-semibold text-amber-400/90 mt-1">
                        {item.subtitle}
                      </p>

                      <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-6">
                      <div className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black text-xs text-center shadow-lg group-hover:shadow-amber-400/30 transition-all duration-300 flex items-center justify-center gap-2">
                        <span>{item.btnText}</span>
                        <span className="text-sm">→</span>
                      </div>
                    </div>
                  </a>
                );
              }

              return (
                <Link
                  key={idx}
                  href={item.link}
                  className="group relative overflow-hidden rounded-[2.5rem] bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-amber-400/60 hover:shadow-amber-500/20"
                >
                  <div>
                    {/* Top Badge & Header */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[11px] font-black px-3 py-1 rounded-full bg-slate-950 text-amber-300 border border-amber-500/30">
                        {item.badge}
                      </span>
                      <span className="text-xs text-emerald-400 font-bold">100% FREE</span>
                    </div>

                    {/* Image Display */}
                    <div className="h-44 w-full rounded-2xl overflow-hidden bg-slate-950 mb-5 flex items-center justify-center p-3">
                      <img
                        src={item.image} loading="lazy" decoding="async"
                        alt={item.title}
                        className="h-full w-full object-contain group-hover:scale-105 transition-all duration-500"
                      />
                    </div>

                    <h2 className="text-xl font-black text-white group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-xs font-semibold text-amber-400/90 mt-1">
                      {item.subtitle}
                    </p>

                    <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-6">
                    <div className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black text-xs text-center shadow-lg group-hover:shadow-amber-400/30 transition-all duration-300 flex items-center justify-center gap-2">
                      <span>{item.btnText}</span>
                      <span className="text-sm">→</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8 px-4 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} HMT Financial Services & Success Academy. All rights reserved.</p>
          <div className="flex items-center gap-4 text-amber-400 font-bold">
            <Link href="/" className="hover:underline">Home (Commercial Services)</Link>
            <Link href="/mock-test" className="hover:underline">Mock Tests</Link>
            <Link href="/computer-course" className="hover:underline">Computer Course</Link>
            <Link href="/portal" className="hover:underline">Student Portal</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
