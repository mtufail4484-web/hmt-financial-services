"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { TEACHING_DEGREES, teachingMerit } from "../../lib/teachingMerit";

const DEGREE_GROUPS = [
  { title: "School and college", ids: ["ssc", "hssc"] },
  { title: "Degree", help: "Fill in BS, or BA and MA.", ids: ["bs", "ba", "ma"] },
  { title: "Teaching degree", help: "Fill in the one you have.", ids: ["bedShort", "bedLong"] },
  { title: "Higher degrees", ids: ["med", "mphil", "phd"], optional: true },
];

function DegreeRow({ degree, row, value, onChange }) {
  return (
    <fieldset className="py-4 first:pt-0 last:pb-0">
      <legend className="sr-only">{degree.label}</legend>
      <div className="mb-2 flex items-baseline justify-between gap-3 text-sm font-bold">
        <span className="text-white">{degree.label}</span>
        <span className={`shrink-0 tabular-nums ${row.counted ? "text-emerald-300" : "text-slate-400"}`}>
          {row.counted ? `${row.marks.toFixed(2)} / ${degree.max}` : `${degree.max} marks`}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[["obt", "Obtained marks"], ["total", "Total marks"]].map(([field, name]) => (
          <label key={field} className="block text-xs font-bold text-slate-400">
            <span className="mb-1 block">{name}</span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={value?.[field] ?? ""}
              onChange={(e) => onChange(degree.id, field, e.target.value)}
              className="h-12 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 text-base font-bold text-white outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30"
            />
          </label>
        ))}
      </div>
      {degree.hint && <p className="mt-2 text-xs leading-relaxed text-slate-400">{degree.hint}</p>}
      {row.note && (
        <p role="status" className="mt-2 rounded-lg bg-amber-500/10 px-3 py-2 text-xs font-bold leading-relaxed text-amber-300">
          {row.note}
        </p>
      )}
    </fieldset>
  );
}

export default function MeritCalculatorPage() {
  const [postType, setPostType] = useState("teaching"); // teaching | computer | custom
  const [copied, setCopied] = useState(false);

  // On phones a small bar keeps the result in view until the result card itself is on screen.
  const resultRef = useRef(null);
  const [resultVisible, setResultVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setResultVisible(entry.isIntersecting));
    observer.observe(resultRef.current);
    return () => observer.disconnect();
  }, []);

  // Teaching post state: marks of each degree, and the ETEA test out of 100
  const [degrees, setDegrees] = useState({});
  const [eteaScore, setEteaScore] = useState("");
  const setDegree = (id, field, value) =>
    setDegrees((d) => ({ ...d, [id]: { ...d[id], [field]: value } }));
  const clearTeaching = () => {
    setDegrees({});
    setEteaScore("");
  };

  // Computer Operator state (Matric 10, FSc 15, DIT 15, Grad 10, Test 50)
  const [compMatricObt, setCompMatricObt] = useState("900");
  const [compMatricTotal, setCompMatricTotal] = useState("1100");
  const [compFscObt, setCompFscObt] = useState("880");
  const [compFscTotal, setCompFscTotal] = useState("1100");
  const [ditObt, setDitObt] = useState("1150");
  const [ditTotal, setDitTotal] = useState("1400");
  const [compGradObt, setCompGradObt] = useState("3.2");
  const [compGradTotal, setCompGradTotal] = useState("4.0");
  const [compTestScore, setCompTestScore] = useState("72");

  // Custom Weightage state
  const [custMatricW, setCustMatricW] = useState("10");
  const [custFscW, setCustFscW] = useState("20");
  const [custGradW, setCustGradW] = useState("20");
  const [custTestW, setCustTestW] = useState("50");
  const [custMatricObt, setCustMatricObt] = useState("900");
  const [custMatricTotal, setCustMatricTotal] = useState("1100");
  const [custFscObt, setCustFscObt] = useState("850");
  const [custFscTotal, setCustFscTotal] = useState("1100");
  const [custGradObt, setCustGradObt] = useState("3.0");
  const [custGradTotal, setCustGradTotal] = useState("4.0");
  const [custTestScore, setCustTestScore] = useState("65");

  const calcPercent = (obt, tot) => {
    const o = parseFloat(obt) || 0;
    const t = parseFloat(tot) || 1;
    if (t <= 0) return 0;
    return Math.min(100, (o / t) * 100);
  };

  // Teaching Calculations (academic 100 + ETEA test 100)
  const teaching = teachingMerit(degrees, eteaScore);
  const hasTest = teaching.test !== null;
  const teachingOutOf = hasTest ? 200 : 100;

  // Computer Operator Calculations
  const compMatricW = (calcPercent(compMatricObt, compMatricTotal) * 10) / 100;
  const compFscW = (calcPercent(compFscObt, compFscTotal) * 15) / 100;
  const compDitW = (calcPercent(ditObt, ditTotal) * 15) / 100;
  const compGradW = (calcPercent(compGradObt, compGradTotal) * 10) / 100;
  const compTestW = ((Math.min(100, Math.max(0, parseFloat(compTestScore) || 0))) * 50) / 100;
  const totalCompMerit = (compMatricW + compFscW + compDitW + compGradW + compTestW).toFixed(2);

  // Custom Calculations
  const cMatW = parseFloat(custMatricW) || 0;
  const cFscW = parseFloat(custFscW) || 0;
  const cGradW = parseFloat(custGradW) || 0;
  const cTestW = parseFloat(custTestW) || 0;
  const customMatricContrib = (calcPercent(custMatricObt, custMatricTotal) * cMatW) / 100;
  const customFscContrib = (calcPercent(custFscObt, custFscTotal) * cFscW) / 100;
  const customGradContrib = (calcPercent(custGradObt, custGradTotal) * cGradW) / 100;
  const customTestContrib = ((Math.min(100, Math.max(0, parseFloat(custTestScore) || 0))) * cTestW) / 100;
  const totalCustomMerit = (customMatricContrib + customFscContrib + customGradContrib + customTestContrib).toFixed(2);

  const activeTotalMerit =
    postType === "teaching"
      ? teaching.total.toFixed(2)
      : postType === "computer"
      ? totalCompMerit
      : totalCustomMerit;

  const outOf = postType === "teaching" ? teachingOutOf : 100;
  const activePercent = (parseFloat(activeTotalMerit) / outOf) * 100;

  const getMeritBadge = (score) => {
    const s = parseFloat(score);
    if (s >= 75) return { label: "🔥 TOP SELECTION BRACKET (EXCELLENT)", color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" };
    if (s >= 65) return { label: "⚡ HIGH COMPETITIVE RANGE", color: "bg-amber-500/20 text-amber-300 border-amber-500/40" };
    if (s >= 55) return { label: "📈 MODERATE CHANCE / AVERAGE RANGE", color: "bg-blue-500/20 text-blue-300 border-blue-500/40" };
    return { label: "📚 KEEP PRACTICING / BOOST TEST SCORE", color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40" };
  };

  const badge =
    postType === "teaching" && !hasTest
      ? { label: "🎓 ACADEMIC MARKS (ADD YOUR ETEA MARKS FOR FULL MERIT)", color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40" }
      : getMeritBadge(activePercent);

  const copyBreakdown = () => {
    const title =
      postType === "teaching"
        ? "ETEA Teaching Post Merit"
        : postType === "computer"
        ? "KPPSC / ETEA Computer Operator Merit"
        : "Custom Weightage Merit";

    const teachingLines =
      postType === "teaching" && hasTest
        ? `Academic: ${teaching.academic.toFixed(2)} / 100\nETEA test: ${teaching.test.toFixed(2)} / 100\n`
        : "";

    const text = `📊 *${title} Report*\nCalculated via HMT Financial Services & Success Academy\n\n🎯 *${postType === "teaching" && !hasTest ? "Academic Marks" : "Total Merit Score"}:* ${activeTotalMerit} / ${outOf}\n${teachingLines}\n🔹 Status: ${badge.label}\n\nCalculate your merit score free at:\nhttps://www.hmtfinancialservices.com/merit-calculator`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between">
      <div>

        {/* HERO BANNER */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#031530] via-slate-900 to-slate-950 py-8 sm:py-12 px-4 text-center border-b border-slate-800">
          <div className="max-w-4xl mx-auto space-y-4">
            <span className="px-4 py-1.5 rounded-full text-xs font-black bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase tracking-widest">
              🧮 New ETEA Teaching Formula 2026
            </span>

            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              ETEA Merit Aggregate Calculator
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Calculate your merit for ETEA PST, CT, DM, PET, CT-IT, AT, TT and Qari posts with the new academic marks, and for KPPSC Computer Operator posts, by <strong className="text-amber-300">Muhammad Tufail</strong>.
            </p>
          </div>
        </section>

        {/* CALCULATOR MAIN SECTION */}
        <section className="max-w-6xl mx-auto px-3 sm:px-4 py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* LEFT FORM */}
          <div className="lg:col-span-7 space-y-6">
            {/* POST PRESET SELECTOR */}
            <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 sm:p-6 space-y-4">
              <h2 className="text-base font-black text-white flex items-center justify-between">
                <span>🎯 Select Target Post Formula</span>
                <span className="text-xs text-amber-400 font-normal">100% Free Tool</span>
              </h2>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                <button
                  type="button"
                  aria-pressed={postType === "teaching"}
                  onClick={() => setPostType("teaching")}
                  className={`p-3 rounded-2xl text-xs font-black border text-left transition flex flex-col gap-1 ${
                    postType === "teaching"
                      ? "bg-amber-500 text-slate-950 border-amber-400 shadow-lg"
                      : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <span>📚 Teaching Posts</span>
                  <span className="hidden text-[11px] opacity-80 sm:block">PST • CT • DM • PET • CT-IT • AT • TT • Qari</span>
                </button>

                <button
                  type="button"
                  aria-pressed={postType === "computer"}
                  onClick={() => setPostType("computer")}
                  className={`p-3 rounded-2xl text-xs font-black border text-left transition flex flex-col gap-1 ${
                    postType === "computer"
                      ? "bg-amber-500 text-slate-950 border-amber-400 shadow-lg"
                      : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <span>💻 Computer Operator</span>
                  <span className="hidden text-[11px] opacity-80 sm:block">KPPSC • ETEA • Clerk</span>
                </button>

                <button
                  type="button"
                  aria-pressed={postType === "custom"}
                  onClick={() => setPostType("custom")}
                  className={`p-3 rounded-2xl text-xs font-black border text-left transition flex flex-col gap-1 ${
                    postType === "custom"
                      ? "bg-amber-500 text-slate-950 border-amber-400 shadow-lg"
                      : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <span>⚙️ Custom Weights</span>
                  <span className="hidden text-[11px] opacity-80 sm:block">Set Your % Ratios</span>
                </button>
              </div>
            </div>

            {/* MARKS FORM */}
            <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 sm:p-6 space-y-5">
              <h2 className="text-lg font-black text-white border-b border-slate-800 pb-3">
                📝 Enter Academic & Test Marks
              </h2>

              {postType === "teaching" && (
                <div className="space-y-4 text-xs">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-slate-300 leading-relaxed">
                      Fill in only the degrees you have and leave the others empty.
                    </p>
                    <button
                      type="button"
                      onClick={clearTeaching}
                      className="shrink-0 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 font-bold text-white hover:bg-slate-700"
                    >
                      Clear all
                    </button>
                  </div>

                  {DEGREE_GROUPS.map((group) => {
                    const rows = (
                      <div className="divide-y divide-slate-800">
                        {TEACHING_DEGREES.filter((d) => group.ids.includes(d.id))
                          .sort((x, y) => group.ids.indexOf(x.id) - group.ids.indexOf(y.id))
                          .map((d) => (
                            <DegreeRow key={d.id} degree={d} row={teaching.rows[d.id]} value={degrees[d.id]} onChange={setDegree} />
                          ))}
                      </div>
                    );
                    return group.optional ? (
                      <details key={group.title} className="group rounded-2xl border border-slate-800 bg-slate-950 p-4">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-black text-amber-300 [&::-webkit-details-marker]:hidden">
                          <span>
                            {group.title}
                            <span className="mt-0.5 block text-xs font-normal text-slate-400">M.Ed, M.Phil, PhD (only if you have them)</span>
                          </span>
                          <span aria-hidden="true" className="text-lg transition group-open:rotate-180">⌄</span>
                        </summary>
                        <div className="mt-4">{rows}</div>
                      </details>
                    ) : (
                      <div key={group.title} className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                        <h3 className="text-sm font-black text-amber-300">{group.title}</h3>
                        {group.help && <p className="mt-0.5 text-xs text-slate-400">{group.help}</p>}
                        <div className="mt-4">{rows}</div>
                      </div>
                    );
                  })}

                  {/* ETEA TEST */}
                  <div className="rounded-2xl border border-amber-500/40 bg-slate-950 p-4">
                    <label className="block text-sm font-black text-amber-300">
                      <span className="mb-2 block">ETEA written test marks (out of 100)</span>
                      <input
                        type="number"
                        inputMode="decimal"
                        max="100"
                        min="0"
                        step="any"
                        value={eteaScore}
                        onChange={(e) => setEteaScore(e.target.value)}
                        className="h-12 w-full rounded-xl border border-amber-500/50 bg-slate-900 px-3 text-base font-black text-amber-300 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30"
                      />
                    </label>
                    <p className="mt-2 text-slate-400">Leave it empty to see only your academic marks out of 100.</p>
                    {teaching.testError && <p className="mt-2 font-bold text-amber-300">Test marks must be from 0 to 100.</p>}
                  </div>

                  <details className="rounded-2xl border border-slate-800 bg-slate-950 p-4 leading-relaxed text-slate-300">
                    <summary className="cursor-pointer text-sm font-black text-white">Rules used in this calculator</summary>
                    <ul className="mt-3 list-disc pl-4 space-y-1">
                      <li>B.Ed (1.5 years) has 20 marks. B.Ed (1 year) and ADE have 15.</li>
                      <li>With B.Ed (1.5 years) and M.Ed, the limit is 20 marks.</li>
                      <li>Only one degree counts from B.Ed and ADE, and only one from B.Ed (1.5 years), MA Education and BS Education.</li>
                      <li>For AT and TT, only one counts from MA Arabic, MA Islamiat and Shahadatul Alamia.</li>
                      <li>BS (4 years) is counted in place of BA and MA, whichever gives you more marks.</li>
                      <li>If your transcript shows only a CGPA, you need a marks equivalence certificate from your university.</li>
                    </ul>
                  </details>
                  <p className="leading-relaxed text-slate-400">This is an estimate. The final merit is decided by the education department, so check the official advertisement for your post.</p>
                </div>
              )}

              {postType === "computer" && (
                <div className="space-y-4 text-xs">
                  {/* MATRIC */}
                  <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950 rounded-2xl border border-slate-800">
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">Matric Obtained (10%)</label>
                      <input
                        type="number"
                        value={compMatricObt}
                        onChange={(e) => setCompMatricObt(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2 text-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">Total Marks</label>
                      <input
                        type="number"
                        value={compMatricTotal}
                        onChange={(e) => setCompMatricTotal(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2 text-white font-bold"
                      />
                    </div>
                  </div>

                  {/* FSC */}
                  <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950 rounded-2xl border border-slate-800">
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">FSc Intermediate (15%)</label>
                      <input
                        type="number"
                        value={compFscObt}
                        onChange={(e) => setCompFscObt(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2 text-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">Total Marks</label>
                      <input
                        type="number"
                        value={compFscTotal}
                        onChange={(e) => setCompFscTotal(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2 text-white font-bold"
                      />
                    </div>
                  </div>

                  {/* DIT DIPLOMA */}
                  <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950 rounded-2xl border border-slate-800">
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">DIT Diploma Marks (15%)</label>
                      <input
                        type="number"
                        value={ditObt}
                        onChange={(e) => setDitObt(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2 text-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">Total DIT Marks</label>
                      <input
                        type="number"
                        value={ditTotal}
                        onChange={(e) => setDitTotal(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2 text-white font-bold"
                      />
                    </div>
                  </div>

                  {/* GRADUATION */}
                  <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950 rounded-2xl border border-slate-800">
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">Graduation / BA / BSc (10%)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={compGradObt}
                        onChange={(e) => setCompGradObt(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2 text-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">Total CGPA / Marks</label>
                      <input
                        type="number"
                        step="0.01"
                        value={compGradTotal}
                        onChange={(e) => setCompGradTotal(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2 text-white font-bold"
                      />
                    </div>
                  </div>

                  {/* SCREENING TEST */}
                  <div className="p-3 bg-slate-950 rounded-2xl border border-amber-500/40">
                    <label className="text-amber-300 block mb-1 font-black text-xs">
                      ⚡ Screening Test Score (Out of 100) — Weight: 50%
                    </label>
                    <input
                      type="number"
                      max="100"
                      min="0"
                      value={compTestScore}
                      onChange={(e) => setCompTestScore(e.target.value)}
                      className="w-full rounded-xl bg-slate-900 border border-amber-500/50 p-2.5 text-amber-300 font-black text-sm"
                    />
                  </div>
                </div>
              )}

              {postType === "custom" && (
                <div className="space-y-4 text-xs">
                  <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-amber-300">
                    💡 Specify percentage weightage for each stage (Total weights should equal 100%).
                  </div>

                  {/* WEIGHTS ROW */}
                  <div className="grid grid-cols-4 gap-2 p-3 bg-slate-950 rounded-2xl border border-slate-800 text-[11px]">
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">Matric %</label>
                      <input
                        type="number"
                        value={custMatricW}
                        onChange={(e) => setCustMatricW(e.target.value)}
                        className="w-full rounded-lg bg-slate-900 border border-slate-800 p-1.5 text-white font-bold text-center"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">FSc %</label>
                      <input
                        type="number"
                        value={custFscW}
                        onChange={(e) => setCustFscW(e.target.value)}
                        className="w-full rounded-lg bg-slate-900 border border-slate-800 p-1.5 text-white font-bold text-center"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">Grad %</label>
                      <input
                        type="number"
                        value={custGradW}
                        onChange={(e) => setCustGradW(e.target.value)}
                        className="w-full rounded-lg bg-slate-900 border border-slate-800 p-1.5 text-white font-bold text-center"
                      />
                    </div>
                    <div>
                      <label className="text-amber-400 block mb-1 font-bold">Test %</label>
                      <input
                        type="number"
                        value={custTestW}
                        onChange={(e) => setCustTestW(e.target.value)}
                        className="w-full rounded-lg bg-slate-900 border border-amber-500/50 p-1.5 text-amber-300 font-bold text-center"
                      />
                    </div>
                  </div>

                  {/* MATRIC MARKS */}
                  <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950 rounded-2xl border border-slate-800">
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">Matric Obtained</label>
                      <input
                        type="number"
                        value={custMatricObt}
                        onChange={(e) => setCustMatricObt(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2 text-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">Total Marks</label>
                      <input
                        type="number"
                        value={custMatricTotal}
                        onChange={(e) => setCustMatricTotal(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2 text-white font-bold"
                      />
                    </div>
                  </div>

                  {/* FSC MARKS */}
                  <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950 rounded-2xl border border-slate-800">
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">FSc Obtained</label>
                      <input
                        type="number"
                        value={custFscObt}
                        onChange={(e) => setCustFscObt(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2 text-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">Total Marks</label>
                      <input
                        type="number"
                        value={custFscTotal}
                        onChange={(e) => setCustFscTotal(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2 text-white font-bold"
                      />
                    </div>
                  </div>

                  {/* GRAD MARKS */}
                  <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950 rounded-2xl border border-slate-800">
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">Graduation Obtained</label>
                      <input
                        type="number"
                        step="0.01"
                        value={custGradObt}
                        onChange={(e) => setCustGradObt(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2 text-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">Total CGPA / Marks</label>
                      <input
                        type="number"
                        step="0.01"
                        value={custGradTotal}
                        onChange={(e) => setCustGradTotal(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2 text-white font-bold"
                      />
                    </div>
                  </div>

                  {/* TEST SCORE */}
                  <div className="p-3 bg-slate-950 rounded-2xl border border-amber-500/40">
                    <label className="text-amber-300 block mb-1 font-black text-xs">
                      ⚡ Written / ETEA Test Score (Out of 100)
                    </label>
                    <input
                      type="number"
                      max="100"
                      min="0"
                      value={custTestScore}
                      onChange={(e) => setCustTestScore(e.target.value)}
                      className="w-full rounded-xl bg-slate-900 border border-amber-500/50 p-2.5 text-amber-300 font-black text-sm"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT RESULT DISPLAY CARD */}
          <div className="lg:col-span-5 space-y-6">
            <div ref={resultRef} className="scroll-mt-24 lg:sticky lg:top-24 rounded-3xl bg-slate-900 border border-amber-500/40 p-6 space-y-6 shadow-2xl text-center">
              <span className={`px-4 py-1.5 rounded-full text-[11px] font-black border block ${badge.color}`}>
                {badge.label}
              </span>

              <div>
                <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">{postType === "teaching" && !hasTest ? "Academic Marks" : "Calculated Merit Aggregate"}</p>
                <div className="text-5xl sm:text-6xl font-black text-amber-400 mt-2 tabular-nums">
                  {activeTotalMerit} <span className="text-2xl text-slate-400 font-normal">/ {outOf}</span>
                </div>
              </div>

              {/* PROGRESS METER */}
              <div className="space-y-1">
                <div className="h-3 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-500"
                    style={{ width: `${Math.min(100, Math.max(0, activePercent))}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>0%</span>
                  <span>50%</span>
                  <span>75% Top Merit</span>
                  <span>100%</span>
                </div>
              </div>

              {/* MERIT WEIGHTS BREAKDOWN TABLE */}
              <div className="bg-slate-950 rounded-2xl p-4 text-xs space-y-2 border border-slate-800 text-left">
                <h3 className="font-black text-white border-b border-slate-800 pb-2">📊 Score Breakdown</h3>
                {postType === "teaching" && (
                  <>
                    {teaching.list.filter((r) => r.entered).map((r) => (
                      <div key={r.id} className={`flex justify-between gap-3 ${r.counted ? "text-slate-300" : "text-slate-500"}`}>
                        <span>{r.label}</span>
                        <span className={`shrink-0 tabular-nums font-bold ${r.counted ? "text-amber-300" : ""}`}>
                          {r.counted ? `${r.marks.toFixed(2)} / ${r.max}` : "not counted"}
                        </span>
                      </div>
                    ))}
                    <div className="flex justify-between text-slate-300 font-bold border-t border-slate-800 pt-1">
                      <span>Academic marks</span>
                      <span className="tabular-nums text-amber-300">{teaching.academic.toFixed(2)} / 100</span>
                    </div>
                    <div className="flex justify-between text-slate-300 font-bold">
                      <span>ETEA test</span>
                      <span className="tabular-nums text-amber-300">{hasTest ? `${teaching.test.toFixed(2)} / 100` : "not entered"}</span>
                    </div>
                  </>
                )}

                {postType === "computer" && (
                  <>
                    <div className="flex justify-between text-slate-300">
                      <span>Matric (10%):</span>
                      <span className="tabular-nums font-bold text-amber-300">{compMatricW.toFixed(2)} / 10</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>FSc Inter (15%):</span>
                      <span className="tabular-nums font-bold text-amber-300">{compFscW.toFixed(2)} / 15</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>DIT Diploma (15%):</span>
                      <span className="tabular-nums font-bold text-amber-300">{compDitW.toFixed(2)} / 15</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Graduation (10%):</span>
                      <span className="tabular-nums font-bold text-amber-300">{compGradW.toFixed(2)} / 10</span>
                    </div>
                    <div className="flex justify-between text-slate-300 font-bold border-t border-slate-800 pt-1">
                      <span className="text-amber-300">Screening Test (50%):</span>
                      <span className="tabular-nums text-amber-300">{compTestW.toFixed(2)} / 50</span>
                    </div>
                  </>
                )}

                {postType === "custom" && (
                  <>
                    <div className="flex justify-between text-slate-300">
                      <span>Matric ({cMatW}%):</span>
                      <span className="tabular-nums font-bold text-amber-300">{customMatricContrib.toFixed(2)} / {cMatW}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>FSc Inter ({cFscW}%):</span>
                      <span className="tabular-nums font-bold text-amber-300">{customFscContrib.toFixed(2)} / {cFscW}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Graduation ({cGradW}%):</span>
                      <span className="tabular-nums font-bold text-amber-300">{customGradContrib.toFixed(2)} / {cGradW}</span>
                    </div>
                    <div className="flex justify-between text-slate-300 font-bold border-t border-slate-800 pt-1">
                      <span className="text-amber-300">Test Score ({cTestW}%):</span>
                      <span className="tabular-nums text-amber-300">{customTestContrib.toFixed(2)} / {cTestW}</span>
                    </div>
                  </>
                )}
              </div>

              {/* ACTION BUTTONS */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={copyBreakdown}
                  className="py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition border border-slate-700 flex items-center justify-center gap-1.5"
                >
                  <span>{copied ? "✅ Copied!" : "📋 Copy Summary"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition shadow-lg flex items-center justify-center gap-1.5"
                >
                  <span>🖨️ Print Report</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-7xl px-4 pb-12 print:hidden">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-black text-white">Raise your ETEA test marks</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">Your academic marks are fixed, but the test is worth 100 of the 200 marks for teaching posts. Practise with questions from real papers, each with the reason in Urdu.</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-bold">
            <Link href="/test-prep/free-mock-test" className="rounded-xl bg-amber-400 px-5 py-3 text-slate-950 hover:bg-amber-300">Free ETEA mock test</Link>
            <Link href="/test-prep/pst-past-papers" className="py-2 text-amber-300 underline underline-offset-4">PST past papers</Link>
            <Link href="/test-prep/ct-past-papers" className="py-2 text-amber-300 underline underline-offset-4">CT past papers</Link>
            <Link href="/test-prep" className="py-2 text-amber-300 underline underline-offset-4">HMT Test Preparation app</Link>
          </div>
        </div>
      </section>

      {/* RESULT BAR ON PHONES (room on the right for the assistant button) */}
      {!resultVisible && (
        <button
          type="button"
          onClick={() => resultRef.current.scrollIntoView({ behavior: "smooth" })}
          className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-amber-500/40 bg-slate-900 py-4 pl-4 pr-24 text-left shadow-2xl lg:hidden print:hidden"
        >
          <span className="text-xs font-bold text-slate-300">
            {postType === "teaching" && !hasTest ? "Academic marks" : "Total merit"}
            <span className="block font-normal text-slate-400">Tap for details</span>
          </span>
          <span className="shrink-0 whitespace-nowrap text-2xl font-black tabular-nums text-amber-400">
            {activeTotalMerit} <span className="text-sm font-normal text-slate-400">/ {outOf}</span>
          </span>
        </button>
      )}

      {/* FOOTER */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8 px-4 text-center text-xs text-slate-400 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} HMT Financial Services & Success Academy. All rights reserved.</p>
          <div className="flex items-center gap-4 text-amber-400 font-bold">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/free-services" className="hover:underline">Free Hub</Link>
            <Link href="/daily-quiz" className="hover:underline">Daily Quiz</Link>
            <Link href="/portal" className="hover:underline">Portal Login</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

