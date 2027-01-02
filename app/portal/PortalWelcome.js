"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { APPS_INFO } from "../../lib/apps";
import { ADMISSION_BATCH, BATCHES } from "../../lib/batches";
import { validateDateOfBirth, validateEmail, validateName, validatePassword, validatePhone } from "../../lib/validation";

// What a visitor sees at /portal before signing in: the sign in and new student
// forms, and free lectures, apps and tools that need no account.
// The form values and the Firebase calls stay in page.js.

const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };
const EDUCATION = ["Below Matric", "Matric", "Intermediate (FA, FSc, ICS)", "Diploma (DAE)", "Bachelor (BA, BSc, BS)", "Master or higher", "Madrasa", "Other"];
const FREE_TOOLS = [
  ["/test-prep/free-mock-test", "Free ETEA mock test", "20 questions with answers explained in Urdu"],
  ["/merit-calculator", "Merit calculator", "Work out your ETEA and KPPSC merit"],
  ["/cv-builder", "CV builder", "Make your CV on this website"],
  ["/document-editor", "Document editor", "Write a document and save it as PDF"],
  ["/rollno-slips", "Roll number slips", "Links for test roll number slips"],
  ["/tools", "All student tools", "More free tools in one place"],
];

const paidApps = APPS_INFO.filter((a) => a.trial !== "Free" && a.price !== 0);
const freeApps = APPS_INFO.filter((a) => !paidApps.includes(a));
const buyLink = (name) => `https://wa.me/923422981356?text=${encodeURIComponent(`Assalam o Alaikum, I want to buy ${name}. Please tell me the price and how to pay.`)}`;
const shortTitle = (title) => title.replace(/^Lecture \d+:\s*/, "");

const inputClass = "block w-full rounded-xl border bg-white px-4 py-3 text-base text-[#10203a] placeholder:text-[#6b7a92] focus:border-[#1d5fbf] focus:outline-none focus:ring-4 focus:ring-[#1d5fbf]/15";
const primaryButton = "w-full rounded-xl bg-[#0b4fb3] px-5 py-3.5 text-base font-bold text-white transition hover:bg-[#093f90] disabled:cursor-wait disabled:opacity-60";

function Field({ id, label, hint, error, as: Tag = "input", children, ...props }) {
  const note = error || hint;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-[#10203a]">{label}</label>
      <Tag id={id} aria-invalid={error ? true : undefined} aria-describedby={note ? `${id}-note` : undefined} className={`${inputClass} ${error ? "border-[#c62828]" : "border-[#b8c6da]"}`} {...props}>{children}</Tag>
      {note && <p id={`${id}-note`} className={`mt-1.5 text-sm ${error ? "font-semibold text-[#b01f1f]" : "text-[#51617a]"}`}>{note}</p>}
    </div>
  );
}

function PasswordField({ show, onToggle, ...props }) {
  return (
    <div className="relative">
      <Field type={show ? "text" : "password"} style={{ paddingRight: "4.75rem" }} {...props} />
      <button type="button" onClick={onToggle} aria-label={show ? "Hide password" : "Show password"} className="absolute right-1.5 top-[2.05rem] rounded-lg px-3 py-2.5 text-sm font-bold text-[#0b4fb3] hover:bg-[#eaf1fb]">
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}

function AuthCard({ form, set, isSignUp, setIsSignUp, error, notice, clearMessages, loading, onSubmit, onResetPassword, onResendVerification }) {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [problems, setProblems] = useState({});
  const messageRef = useRef(null);
  const formRef = useRef(null);
  const message = error || notice;

  useEffect(() => {
    if (message) messageRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [message]);

  // The two steps differ in height, so bring the top of the new one into view
  const goToStep = (n) => {
    setProblems({});
    setStep(n);
    requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const bind = (name) => ({
    id: `portal-${name}`,
    name,
    value: form[name],
    error: problems[name],
    onChange: (e) => {
      set[name](e.target.value);
      if (problems[name]) setProblems((p) => ({ ...p, [name]: undefined }));
    },
  });

  const switchTo = (signUp) => {
    setIsSignUp(signUp);
    setProblems({});
    setStep(1);
    clearMessages();
  };

  const checkStep = (n) => {
    const found = {};
    if (n === 1) {
      if (!validateName(form.fullName)) found.fullName = "Write your full name.";
      if (!validateName(form.fatherName)) found.fatherName = "Write your father's name.";
      if (!validatePhone(form.phone)) found.phone = "Write the full number, such as 0300 1234567.";
      if (!validateEmail(form.email)) found.email = "Write a correct email, such as ali@gmail.com.";
      if (!validatePassword(form.password).isValid) found.password = "Use 8 or more characters, with one capital letter and one number.";
    } else {
      if (!validateDateOfBirth(form.dob)) found.dob = "Choose your date of birth. Students must be 10 or older.";
      if (!form.education) found.education = "Choose your education.";
      if (form.city.trim().length < 2) found.city = "Write your city or village.";
    }
    setProblems(found);
    const first = Object.keys(found)[0];
    if (first) formRef.current?.querySelector(`[name="${first}"]`)?.focus();
    return !first;
  };

  const submitSignUp = async (e) => {
    e.preventDefault();
    clearMessages();
    if (!checkStep(step)) return;
    if (step === 1) {
      goToStep(2);
      return;
    }
    await onSubmit(e, true);
  };

  const tab = (signUp, label) => (
    <button type="button" aria-pressed={isSignUp === signUp} onClick={() => switchTo(signUp)} className={`flex-1 rounded-lg px-3 py-2.5 text-base font-bold transition ${isSignUp === signUp ? "bg-white text-[#0b2c5f] shadow-sm" : "text-[#43536c] hover:text-[#0b2c5f]"}`}>{label}</button>
  );

  return (
    <div>
      <div className="flex gap-1 rounded-xl bg-[#e3ebf6] p-1">
        {tab(false, "Sign in")}
        {tab(true, "New student")}
      </div>

      <div ref={messageRef} role={error ? "alert" : "status"}>
        {message && (
          <p className={`mt-4 whitespace-pre-line rounded-xl px-4 py-3 text-[0.95rem] font-semibold leading-relaxed ${error ? "bg-[#fdecec] text-[#8f1a1a]" : "bg-[#e5f6ec] text-[#0c5a2f]"}`}>{message}</p>
        )}
      </div>

      {!isSignUp ? (
        <form onSubmit={(e) => onSubmit(e, false)} className="mt-5 space-y-4">
          <Field label="Email" type="email" autoComplete="email" required {...bind("email")} />
          <PasswordField label="Password" autoComplete="current-password" required show={showPassword} onToggle={() => setShowPassword((s) => !s)} {...bind("password")} />
          <button type="submit" disabled={loading} className={primaryButton}>{loading ? "Please wait..." : "Sign in"}</button>
          <div className="flex flex-wrap justify-between gap-x-4 text-sm font-bold text-[#0b4fb3]">
            <button type="button" onClick={onResetPassword} className="py-2 hover:underline">Forgot password?</button>
            <button type="button" onClick={onResendVerification} className="py-2 hover:underline">Send verification email again</button>
          </div>
        </form>
      ) : (
        <form ref={formRef} noValidate onSubmit={submitSignUp} className="mt-5 scroll-mt-5 space-y-4">
          <p className="text-sm font-semibold text-[#43536c]">{step === 1 ? "Step 1 of 2: your name and sign in details" : "Step 2 of 2: a little about you"}</p>
          {step === 1 ? (
            <>
              <Field as="select" label="Admission for batch" hint={BATCHES.find((b) => b.id === form.batch)?.hint} {...bind("batch")}>
                {BATCHES.map((b) => <option key={b.id} value={b.id}>{b.option}</option>)}
              </Field>
              <Field label="Full name" type="text" autoComplete="name" {...bind("fullName")} />
              <Field label="Father's name" type="text" autoComplete="off" {...bind("fatherName")} />
              <Field label="WhatsApp number" type="tel" autoComplete="tel" placeholder="0300 1234567" {...bind("phone")} />
              <Field label="Email" type="email" autoComplete="email" hint="We send a verification link here." {...bind("email")} />
              <PasswordField label="Make a password" autoComplete="new-password" hint="8 or more characters, with one capital letter and one number." show={showPassword} onToggle={() => setShowPassword((s) => !s)} {...bind("password")} />
              <button type="submit" className={primaryButton}>Next</button>
            </>
          ) : (
            <>
              <Field label="Date of birth" type="date" autoComplete="bday" {...bind("dob")} />
              <Field as="select" label="Education" {...bind("education")}>
                <option value="">Choose</option>
                {EDUCATION.map((e) => <option key={e} value={e}>{e}</option>)}
              </Field>
              <Field label="City or village" type="text" autoComplete="address-level2" {...bind("city")} />
              <Field as="select" label="What will you learn on?" {...bind("device")}>
                <option value="Mobile">Mobile</option>
                <option value="Laptop/PC">Laptop or PC</option>
              </Field>
              <details className="rounded-xl border border-[#d3deec] px-4 py-3">
                <summary className="cursor-pointer text-sm font-bold text-[#10203a]">Photo and other details (optional)</summary>
                <div className="mt-4 space-y-4">
                  <Field id="portal-photo" label="Your photo" type="file" accept="image/*" onChange={(e) => set.photo(e.target.files?.[0] || null)} />
                  <Field label="How did you hear about us?" type="text" {...bind("heardAboutUs")} />
                </div>
              </details>
              <button type="submit" disabled={loading} className={primaryButton}>{loading ? "Creating your account..." : "Send admission form"}</button>
              <button type="button" disabled={loading} onClick={() => goToStep(1)} className="w-full py-2 text-sm font-bold text-[#0b4fb3] hover:underline">Back to step 1</button>
            </>
          )}
          <p className="text-sm leading-relaxed text-[#51617a]">
            By joining you accept our <Link href="/terms" className="font-semibold underline">terms</Link> and <Link href="/privacy" className="font-semibold underline">privacy policy</Link>.
          </p>
        </form>
      )}
    </div>
  );
}

function Lectures({ lectures, playlistUrl, onJoin }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const playerRef = useRef(null);
  const lecture = lectures[index];

  const choose = (i) => {
    setIndex(i);
    setPlaying(true);
    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <div className="mt-7 grid gap-7 lg:grid-cols-[1.6fr_1fr]">
      <div>
        <div ref={playerRef} className="relative aspect-video scroll-mt-4 overflow-hidden rounded-2xl bg-[#0b2c5f]">
          {playing ? (
            <iframe key={lecture.videoId} src={`https://www.youtube-nocookie.com/embed/${lecture.videoId}?rel=0&autoplay=1&playsinline=1`} title={lecture.title} allow="autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="h-full w-full border-0" />
          ) : (
            <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${lecture.title}`} className="group block h-full w-full cursor-pointer bg-cover bg-center" style={{ backgroundImage: `url(https://i.ytimg.com/vi/${lecture.videoId}/hqdefault.jpg)` }}>
              <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#e8432f] shadow-xl ring-4 ring-white transition group-hover:scale-105">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 h-9 w-9" fill="#fff"><path d="M7 4.5v15l12-7.5z" /></svg>
              </span>
            </button>
          )}
        </div>
        <h3 className="mt-4 text-xl font-bold">{lecture.title}</h3>
        <p className="mt-1 leading-relaxed text-[#43536c]">{lecture.notes}</p>
        <p className="mt-3 leading-relaxed text-[#43536c]">
          Want to save your progress and send homework? <button type="button" onClick={onJoin} className="font-bold text-[#0b4fb3] underline underline-offset-4">Make a free account</button>
        </p>
      </div>
      <div>
        <ol className="divide-y divide-[#d3deec] border-y border-[#d3deec] lg:max-h-[27rem] lg:overflow-y-auto">
          {lectures.map((l, i) => (
            <li key={l.videoId} className={i > 4 && !showAll ? "hidden lg:block" : ""}>
              <button type="button" onClick={() => choose(i)} aria-current={i === index ? "true" : undefined} className={`flex w-full items-baseline gap-3 px-3 py-3 text-left transition ${i === index ? "bg-[#dfeafa] font-bold text-[#0b2c5f]" : "font-semibold hover:bg-white"}`}>
                <span className="w-6 flex-none text-right tabular-nums text-[#51617a]">{i + 1}</span>
                <span>{shortTitle(l.title)}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-3 flex flex-wrap gap-x-6 px-3 font-bold text-[#0b4fb3]">
          {!showAll && <button type="button" onClick={() => setShowAll(true)} className="py-2 hover:underline lg:hidden">Show all {lectures.length}</button>}
          <a href={playlistUrl} target="_blank" rel="noopener noreferrer" className="py-2 hover:underline">Full playlist on YouTube</a>
        </div>
      </div>
    </div>
  );
}

function AppIcon({ app, size }) {
  return app.icon
    ? <img src={app.icon} alt="" width={64} height={64} loading="lazy" className={`${size} flex-none rounded-xl`} />
    : <span aria-hidden="true" className={`${size} grid flex-none place-items-center rounded-xl bg-[#073d27] text-sm font-bold text-[#e8b94a]`}>HMT</span>;
}

export default function PortalWelcome({ checking, logo, lectures, playlistUrl, channels, setIsSignUp, clearMessages, ...auth }) {
  const cardRef = useRef(null);
  // Links such as /portal?admission=2027 open the new student form
  useEffect(() => {
    if (checking || !new URLSearchParams(window.location.search).has("admission")) return;
    setIsSignUp(true);
    cardRef.current?.scrollIntoView({ block: "start" });
  }, [checking, setIsSignUp]);

  const join = () => {
    setIsSignUp(true);
    clearMessages();
    cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="bg-[#f4f7fb] text-[#10203a]">
      <section className="bg-[#0a2550] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-9 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-14">
          <div>
            <div className="flex items-center gap-3">
              <img src={logo} alt="" width={56} height={56} className="h-14 w-14 rounded-xl bg-white object-contain p-1" />
              <p className="text-lg font-bold">HMT Success Academy</p>
            </div>
            <h1 className="mt-6 max-w-xl text-3xl font-bold leading-tight sm:text-5xl sm:leading-[1.12]">Learn computer free, from the first lesson</h1>
            <p lang="ur" dir="rtl" className="mt-4 max-w-xl text-right text-2xl leading-[2.1] text-[#ffd75e] lg:text-left" style={ur}>مفت کمپیوٹر کورس، گھر بیٹھے سیکھیں</p>
            <button type="button" onClick={join} className="mt-5 block w-full max-w-lg rounded-xl bg-[#ffd75e] px-5 py-3.5 text-left text-[#0a2550] transition hover:bg-[#ffe28a]">
              <span className="block text-sm font-bold">New admission open</span>
              <span className="block text-xl font-extrabold leading-snug">Batch 2027: Computer Course with AI</span>
              <span className="mt-1 block font-semibold">{ADMISSION_BATCH.hint}</span>
            </button>
            <ul className="mt-5 hidden max-w-lg space-y-3 text-lg leading-relaxed text-[#d5e2f5] lg:block">
              <li>Word, Excel, PowerPoint and CV making on video</li>
              <li>Your progress is saved after every lecture</li>
              <li>Send your homework and ask questions</li>
              <li>Your own roll number and student card</li>
            </ul>
            <a href="#watch" className="mt-5 inline-block rounded-xl border-2 border-[#ffd75e] px-5 py-3 font-bold text-[#ffd75e] transition hover:bg-[#ffd75e] hover:text-[#0a2550] lg:mt-8">Watch without an account</a>
          </div>
          <div ref={cardRef} className="scroll-mt-4 self-start rounded-2xl bg-white p-5 text-[#10203a] shadow-2xl sm:p-7">
            {checking ? (
              <div role="status" className="grid min-h-[21rem] place-items-center text-center">
                <div>
                  <span aria-hidden="true" className="mx-auto block h-9 w-9 animate-spin rounded-full border-4 border-[#d3deec] border-t-[#0b4fb3]" />
                  <p className="mt-4 font-semibold text-[#43536c]">Opening the portal...</p>
                </div>
              </div>
            ) : (
              <AuthCard {...auth} setIsSignUp={setIsSignUp} clearMessages={clearMessages} />
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pb-28">
        <section id="watch" className="scroll-mt-4 pt-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Watch a lecture now</h2>
          <p className="mt-2 text-lg text-[#43536c]">Free, and you do not need to sign in.</p>
          <Lectures lectures={lectures} playlistUrl={playlistUrl} onJoin={join} />
        </section>

        <section className="pt-16">
          <h2 className="text-2xl font-bold sm:text-3xl">Try our apps before you buy</h2>
          <p className="mt-2 text-lg text-[#43536c]">Use the full app free for a few days. Buy it only if it helps you.</p>
          <ul className="mt-7 grid gap-5 lg:grid-cols-3">
            {paidApps.map((a) => (
              <li key={a.slug} className="flex flex-col rounded-2xl border border-[#d3deec] bg-white p-5">
                <div className="flex items-center gap-4">
                  <AppIcon app={a} size="h-14 w-14" />
                  <h3 className="text-lg font-bold leading-snug">{a.name}</h3>
                </div>
                <p className="mt-4 leading-relaxed text-[#43536c]">{a.line}</p>
                <p className="mb-5 mt-2 font-bold">{a.trial}</p>
                <div className="mt-auto flex flex-wrap gap-2">
                  <Link href={`/${a.slug}`} aria-label={`Try ${a.name} free`} className="flex-1 whitespace-nowrap rounded-xl bg-[#ffd75e] px-4 py-3 text-center font-bold text-[#0a2550] transition hover:bg-[#ffe28a]">Try free</Link>
                  <a href={buyLink(a.name)} target="_blank" rel="noopener noreferrer" aria-label={`Buy ${a.name} on WhatsApp`} className="flex-1 whitespace-nowrap rounded-xl border-2 border-[#128c4b] px-4 py-2.5 text-center font-bold text-[#0d6b39] transition hover:bg-[#e5f6ec]">Buy on WhatsApp</a>
                </div>
              </li>
            ))}
          </ul>

          <h3 className="mt-12 text-xl font-bold">Free apps</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3 lg:grid-cols-4">
            {freeApps.map((a) => (
              <li key={a.slug}>
                <Link href={`/${a.slug}`} className="flex items-center gap-3 rounded-xl p-2 font-semibold leading-snug transition hover:bg-white">
                  <AppIcon app={a} size="h-11 w-11" />
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-16">
          <h2 className="text-2xl font-bold sm:text-3xl">Free tools for students</h2>
          <ul className="mt-5 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {FREE_TOOLS.map(([href, name, line]) => (
              <li key={href} className="border-b border-[#d3deec]">
                <Link href={href} className="group block py-4">
                  <span className="block text-lg font-bold text-[#0b4fb3] group-hover:underline">{name}</span>
                  <span className="block text-[#43536c]">{line}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 rounded-2xl bg-[#0a2550] px-6 py-7 text-white lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div>
            <h2 className="text-xl font-bold">Follow us for new lectures and apps</h2>
            <p className="mt-1 text-[#d5e2f5]">Need help with the portal? Write to us on WhatsApp.</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 lg:mt-0">
            {channels.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-white/10 px-4 py-3 font-bold transition hover:bg-white/20">{label}</a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
