"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Text } from "../text";

const SIZE = 20;
const MINUTES = 18;

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Shares out 20 questions by the marks of each subject, largest remainder first.
function shares(subjects) {
  const total = subjects.reduce((n, s) => n + s.marks, 0);
  const list = subjects.map((s) => ({ name: s.name, exact: (s.marks * SIZE) / total }));
  list.forEach((s) => { s.count = Math.floor(s.exact); });
  let left = SIZE - list.reduce((n, s) => n + s.count, 0);
  for (const s of [...list].sort((a, b) => b.exact - b.count - (a.exact - a.count))) if (left-- > 0) s.count++;
  return list;
}

function draw(post, questions) {
  const picked = shares(post.subjects).flatMap((s) => shuffle(questions.filter((q) => q.subject === s.name)).slice(0, s.count));
  if (picked.length < SIZE) {
    const names = post.subjects.map((s) => s.name);
    picked.push(...shuffle(questions.filter((q) => names.includes(q.subject) && !picked.includes(q))).slice(0, SIZE - picked.length));
  }
  return picked;
}

const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function MockTest({ posts, questions }) {
  const [post, setPost] = useState(null);
  const [test, setTest] = useState([]);
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);
  const [left, setLeft] = useState(MINUTES * 60);
  const top = useRef(null);

  useEffect(() => {
    if (!post || done) return;
    const end = Date.now() + MINUTES * 60000;
    const t = setInterval(() => {
      const s = Math.max(0, Math.round((end - Date.now()) / 1000));
      setLeft(s);
      if (!s) setDone(true);
    }, 500);
    return () => clearInterval(t);
  }, [post, done]);

  useEffect(() => {
    if (post) top.current?.scrollIntoView({ block: "start" });
  }, [post, done]);

  const start = (p) => {
    setTest(draw(p, questions));
    setAnswers({});
    setLeft(MINUTES * 60);
    setDone(false);
    setPost(p);
  };

  if (!post) {
    return (
      <section>
        <h2 className="text-2xl font-bold">Choose your post</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {posts.map((p) => (
            <li key={p.code}>
              <button type="button" onClick={() => start(p)} className="w-full rounded-xl border-2 border-[#17463b] bg-white px-5 py-3.5 text-left transition hover:bg-[#dcebe3]">
                <b className="text-xl">{p.code}</b> <span className="block text-[#4b6056]">{p.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <noscript><p className="mt-4">The test needs JavaScript. You can read the solved questions on the pages below without it.</p></noscript>
      </section>
    );
  }

  const answered = Object.keys(answers).length;
  const score = test.filter((q, i) => answers[i] === q.answer).length;
  const bySubject = shares(post.subjects).map((s) => {
    const mine = test.map((q, i) => ({ q, i })).filter(({ q }) => q.subject === s.name);
    return { name: s.name, all: mine.length, right: mine.filter(({ q, i }) => answers[i] === q.answer).length };
  }).filter((s) => s.all);

  return (
    <section ref={top} className="scroll-mt-4">
      {done ? (
        <div className="rounded-2xl bg-white p-6" role="status">
          <h2 className="text-2xl font-bold">{post.code} test: {score} out of {test.length}</h2>
          <p className="mt-1">You answered {answered} of {test.length} questions.</p>
          <ul className="mt-4 max-w-md">{bySubject.map((s) => <li key={s.name} className="flex justify-between border-b border-[#cddad2] py-2"><span>{s.name}</span><b>{s.right} of {s.all}</b></li>)}</ul>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" onClick={() => start(post)} className="rounded-xl bg-[#ffd75e] px-6 py-3 text-lg font-bold hover:bg-[#ffe28a]">New {post.code} test</button>
            <button type="button" onClick={() => setPost(null)} className="py-2 underline underline-offset-4">Choose another post</button>
            <Link href={`/test-prep/${post.slug}`} className="py-2 underline underline-offset-4">{post.code} syllabus and solved questions</Link>
          </div>
          <p className="mt-5">The answers and reasons are below.</p>
        </div>
      ) : (
        <div className="sticky top-0 z-10 -mx-5 flex items-center justify-between gap-4 bg-[#17463b] px-5 py-3 text-white">
          <span><b>{post.code}</b> {answered} of {test.length} answered</span>
          <span className="text-xl font-bold tabular-nums" role="timer" aria-label="Time left">{clock(left)}</span>
        </div>
      )}

      <ol>
        {test.map((q, i) => (
          <li key={q.q} className="border-b border-[#cddad2] py-6">
            <fieldset disabled={done}>
              <legend className="flex w-full gap-3 text-lg font-semibold"><span className="flex-none text-[#8a5a24]">{i + 1}.</span><Text className="flex-1">{q.q}</Text></legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((o, k) => {
                  const mine = answers[i] === k;
                  const look = done ? (k === q.answer ? "border-[#1c7a4d] bg-[#d5efe0]" : mine ? "border-[#b3372b] bg-[#f8dedb]" : "border-[#cddad2] bg-white") : mine ? "border-[#17463b] bg-[#dcebe3]" : "border-[#cddad2] bg-white";
                  return (
                    <label key={o} className={`flex items-center gap-3 rounded-xl border-2 px-4 py-2.5 ${look} ${done ? "" : "cursor-pointer"}`}>
                      <input type="radio" name={`q${i}`} checked={mine} onChange={() => setAnswers((a) => ({ ...a, [i]: k }))} className="h-4 w-4 flex-none accent-[#17463b]" />
                      <Text className="!text-left">{o}</Text>
                      {done && k === q.answer && <b className="ml-auto text-sm">Right answer</b>}
                      {done && mine && k !== q.answer && <b className="ml-auto text-sm">Your answer</b>}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            {done && (
              <div className="mt-3 rounded-xl bg-[#dcebe3] p-4">
                {q.note.map((line) => <Text key={line} as="p">{line}</Text>)}
                <p className="mt-1 text-sm text-[#4b6056]">{q.from.length ? `Asked in: ${q.from.join("; ")}` : "Practice question written by HMT"}</p>
              </div>
            )}
          </li>
        ))}
      </ol>
      {!done && <button type="button" onClick={() => setDone(true)} className="mt-6 rounded-xl bg-[#ffd75e] px-8 py-3.5 text-lg font-bold hover:bg-[#ffe28a]">Finish and see the result</button>}
    </section>
  );
}
