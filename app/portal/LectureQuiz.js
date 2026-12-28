"use client";

import { useState } from "react";

export const QUIZ_PASS_RATIO = 0.6;

/** A short check after a lecture. It never blocks completing the lecture. */
export default function LectureQuiz({ questions, bestScore, onFinish }) {
  const [step, setStep] = useState(-1); // -1: not started, questions.length: finished
  const [chosen, setChosen] = useState(null);
  const [score, setScore] = useState(0);

  const total = questions.length;
  const current = questions[step];
  const start = () => {
    setStep(0);
    setChosen(null);
    setScore(0);
  };
  const choose = (index) => {
    setChosen(index);
    if (index === current.answer) setScore(score + 1);
  };
  const next = () => {
    setChosen(null);
    setStep(step + 1);
    if (step + 1 === total) onFinish(score, total);
  };

  return (
    <section aria-label="Lecture quiz" className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-black text-slate-900">Quick quiz</h3>
        <span className="text-xs font-bold text-slate-600">
          {current ? `Question ${step + 1} of ${total}` : bestScore !== null ? `Best score: ${bestScore}/${total}` : `${total} questions`}
        </span>
      </div>

      {step === -1 && (
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-slate-600">Check what you learned. You can try again as many times as you like.</p>
          <button type="button" onClick={start} className="shrink-0 rounded-2xl bg-slate-900 px-5 py-3 text-xs font-black text-white transition hover:bg-black">
            {bestScore !== null ? "Try again" : "Start quiz"}
          </button>
        </div>
      )}

      {current && (
        <div className="mt-3">
          <p className="text-sm font-black leading-relaxed text-slate-900">{current.question}</p>
          <div className="mt-3 grid gap-2">
            {current.options.map((option, index) => {
              const state =
                chosen === null
                  ? "border-slate-300 bg-white text-slate-800 hover:border-blue-500 hover:bg-blue-50"
                  : index === current.answer
                  ? "border-green-500 bg-green-50 text-green-900"
                  : index === chosen
                  ? "border-red-400 bg-red-50 text-red-900"
                  : "border-slate-200 bg-white text-slate-500";
              return (
                <button key={option} type="button" disabled={chosen !== null} onClick={() => choose(index)} className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${state}`}>
                  <span>{option}</span>
                  {chosen !== null && index === current.answer && <span className="shrink-0 text-xs font-black">Correct</span>}
                  {chosen === index && index !== current.answer && <span className="shrink-0 text-xs font-black">Your answer</span>}
                </button>
              );
            })}
          </div>
          <div aria-live="polite">
            {chosen !== null && (
              <>
                <p className="mt-3 rounded-2xl bg-slate-50 p-3 text-xs font-semibold leading-relaxed text-slate-700">{current.why}</p>
                <button type="button" onClick={next} className="mt-3 w-full rounded-2xl bg-slate-900 py-3 text-xs font-black text-white transition hover:bg-black">
                  {step + 1 === total ? "See my score" : "Next question"}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {step === total && (
        <div className="mt-3 text-center" role="status">
          <p className="text-3xl font-black text-slate-900">{score}/{total}</p>
          <p className="mt-1 text-xs font-semibold text-slate-600">
            {score / total >= QUIZ_PASS_RATIO ? "Well done. Your best score is saved." : "Watch the lecture again, then try once more."}
          </p>
          <button type="button" onClick={start} className="mt-3 rounded-2xl border border-slate-300 px-5 py-2.5 text-xs font-black text-slate-800">Try again</button>
        </div>
      )}
    </section>
  );
}
