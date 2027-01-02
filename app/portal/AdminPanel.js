"use client";

import { getBatch } from "../../lib/batches";
import { useState } from "react";
import { ROLES } from "../../lib/roles";
import { Avatar, card, Icon, primaryButton, ProgressBar, quietButton, shortDate, whatsAppLink } from "./ui";

// The frame of the admin panel: menu, first screen and student cards.
// The forms of each section and every Firebase call stay in page.js.

const GROUPS = [
  ["Teaching", [
    ["students", "Students", "users", "Homework, certificates, accounts"],
    ["lectures", "Lectures", "play", "Add, edit, practice files"],
    ["questions", "Student questions", "chat", "Read and answer"],
    ["announcements", "Announcements", "megaphone", "Send news to all students"],
  ]],
  ["Tests", [
    ["daily_quiz", "Daily quiz", "bolt", "Set 5 questions for a day"],
    ["mock_test", "Mock test candidates", "target", "See who registered"],
    ["rollno_slips", "Roll number slips", "ticket", "Add slip links"],
  ]],
  ["Academy", [
    ["ai", "Batch 2027 list", "spark", "Old students who want to join"],
    ["staff", "Staff and roles", "shield", "Teachers and admins"],
    ["safety", "Backup and security", "award", "Backup, 2FA, records"],
  ]],
];
const SECTIONS = GROUPS.flatMap(([, items]) => items);
const ROLE_NAMES = { [ROLES.OWNER]: "Owner", [ROLES.ADMIN]: "Admin", [ROLES.TEACHER]: "Teacher", [ROLES.STUDENT]: "Student" };

export function AdminShell({ section, onSection, counts, onPortalView, onSignOut, children }) {
  const go = (id) => {
    onSection(id);
    window.scrollTo({ top: 0 });
  };
  const current = SECTIONS.find(([id]) => id === section);
  const item = ([id, label, icon]) => (
    <button key={id} type="button" aria-current={section === id ? "page" : undefined} onClick={() => go(id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-base font-bold transition ${section === id ? "bg-[#0b4fb3] text-white" : "text-[#2b3b54] hover:bg-[#eef4fc]"}`}>
      <Icon name={icon} className="h-5 w-5" />
      <span className="min-w-0 flex-1">{label}</span>
      {counts[id] > 0 && <span className="rounded-full bg-[#ffd75e] px-2 text-sm font-bold text-[#0a2550]">{counts[id]}</span>}
    </button>
  );

  return (
    <div className="pb-10 text-[#10203a]">
      <header className="bg-[#0a2550] py-3 text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 sm:px-5">
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-extrabold leading-tight sm:text-xl">Admin panel</h1>
            <p className="truncate text-sm text-[#c9d8ee]">HMT Success Academy</p>
          </div>
          <button type="button" onClick={onPortalView} className="rounded-xl bg-white/10 px-3 py-2.5 text-sm font-bold hover:bg-white/20">Student view</button>
          <button type="button" onClick={onSignOut} className="rounded-xl bg-white/10 px-3 py-2.5 text-sm font-bold hover:bg-white/20">Sign out</button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl items-start gap-5 p-3 sm:p-5 lg:grid-cols-[15.5rem_minmax(0,1fr)]">
        <nav aria-label="Admin sections" className={`${card} hidden p-2 lg:sticky lg:top-4 lg:block`}>
          {item(["home", "Overview", "home"])}
          {GROUPS.map(([title, items]) => (
            <div key={title} className="mt-3">
              <p className="px-3 pb-1 text-sm font-semibold text-[#6b7a92]">{title}</p>
              {items.map(item)}
            </div>
          ))}
        </nav>

        <main className="min-w-0 space-y-4">
          {current && (
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => go("home")} aria-label="Back to all sections" className={`${quietButton} px-2.5 lg:hidden`}><Icon name="back" className="h-5 w-5" /></button>
              <h2 className="text-2xl font-extrabold">{current[1]}</h2>
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}

export function AdminHome({ todo, numbers, counts, onSection }) {
  const waiting = todo.filter((item) => item.count > 0);
  return (
    <div className="space-y-5">
      <section aria-label="Needs you" className="rounded-2xl bg-[#0b2c5f] p-4 text-white sm:p-6">
        <h2 className="text-xl font-extrabold sm:text-2xl">{waiting.length ? "Waiting for you" : "Nothing is waiting for you"}</h2>
        {waiting.length === 0 && <p className="mt-1 text-base text-[#c9d8ee]">New homework and questions will show here.</p>}
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {waiting.map((item) => (
            <button key={item.label} type="button" onClick={item.onOpen} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-left text-[#10203a] transition hover:bg-[#eef4fc]">
              <span className="min-w-10 rounded-lg bg-[#ffd75e] px-2 py-1 text-center text-lg font-extrabold text-[#0a2550]">{item.count}</span>
              <span className="flex-1 text-base font-bold">{item.label}</span>
              <Icon name="next" className="h-5 w-5 text-[#7b8ba3]" />
            </button>
          ))}
        </div>
      </section>

      <section aria-label="Numbers" className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {numbers.map((item) => (
          <button key={item.label} type="button" onClick={item.onOpen} className={`${card} p-4 text-left transition hover:border-[#0b4fb3]`}>
            <span className="block text-3xl font-extrabold text-[#0b2c5f]">{item.value}</span>
            <span className="block text-base font-bold">{item.label}</span>
            <span className="block text-sm text-[#51617a]">{item.detail}</span>
          </button>
        ))}
      </section>

      {GROUPS.map(([title, items]) => (
        <section key={title} aria-label={title}>
          <h2 className="mb-2 text-lg font-extrabold">{title}</h2>
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {items.map(([id, label, icon, text]) => (
              <button key={id} type="button" onClick={() => { onSection(id); window.scrollTo({ top: 0 }); }} className={`${card} relative flex flex-col items-start p-4 text-left transition hover:border-[#0b4fb3]`}>
                <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-[#dfeafa] text-[#0b4fb3]"><Icon name={icon} /></span>
                <span className="block text-base font-bold leading-tight">{label}</span>
                <span className="mt-0.5 block text-sm text-[#51617a]">{text}</span>
                {counts[id] > 0 && <span className="absolute right-3 top-3 rounded-full bg-[#ffd75e] px-2.5 text-base font-bold text-[#0a2550]">{counts[id]}</span>}
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const REMINDED_KEY = "hmt_lecture_reminders";
const readReminded = () => {
  try {
    return JSON.parse(localStorage.getItem(REMINDED_KEY)) || {};
  } catch {
    return {};
  }
};

/** Copies before the browser moves to WhatsApp, so it must not wait for a promise first. */
function copyText(text) {
  const box = document.createElement("textarea");
  box.value = text;
  box.setAttribute("readonly", "");
  box.style.cssText = "position:fixed;top:0;left:0;opacity:0";
  document.body.appendChild(box);
  box.select();
  let done = false;
  try {
    done = document.execCommand("copy");
  } catch {
    // The clipboard call below is tried instead.
  }
  box.remove();
  return done ? Promise.resolve() : navigator.clipboard.writeText(text);
}

/** Opens the student's WhatsApp chat with the reminder written. The admin presses send there. */
function ReminderButton({ student, message }) {
  // Remembered on this device only, so the admin can see who was already done.
  const [openedAt, setOpenedAt] = useState(() => readReminded()[student.uid] || "");
  const [copied, setCopied] = useState(false);
  const chat = whatsAppLink(student.phoneNumber);
  const remember = () => {
    const now = new Date().toISOString();
    try {
      localStorage.setItem(REMINDED_KEY, JSON.stringify({ ...readReminded(), [student.uid]: now }));
    } catch {
      // Private browsing: the message still opens.
    }
    setOpenedAt(now);
  };
  // WhatsApp on a computer can drop a long message from the link, so it is always copied too.
  const send = () => {
    remember();
    copyText(message).then(() => setCopied(true)).catch(() => {
      if (!chat) alert("The message could not be copied on this device.");
    });
  };
  const look = `${quietButton} !border-[#9bd3b4] !bg-[#e5f6ec] !text-[#0c5a2f]`;

  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
      {chat
        ? <a href={`${chat}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" onClick={send} className={look}>Send lecture reminder</a>
        : <button type="button" onClick={send} className={look}>Copy lecture reminder</button>}
      {openedAt && <span className="text-sm text-[#51617a]">Opened on {shortDate(openedAt)}</span>}
      {copied && <p role="status" className="basis-full text-sm font-bold text-[#0c5a2f]">Message copied. {chat ? "If the chat box is empty, paste it there" : "Paste it in the chat"} (Ctrl+V on a computer, or press and hold on a phone).</p>}
    </div>
  );
}

/** One student, short by default. "Manage" opens the account and certificate tools. */
export function StudentCard({ student, role, canChangeRole, onRole, stats, total, isMainCourse, certificateId, certificateDate, onCertificateDate, onIssue, onOpenCertificate, onRevoke, onHomework, onResetPassword, onStatus, onDelete, reminder }) {
  const [open, setOpen] = useState(false);
  const percent = total ? Math.round((stats.completed / total) * 100) : 0;
  const finished = total > 0 && stats.completed >= total;
  const status = student.accountStatus === "deactivated" ? "Deactivated" : student.accountStatus === "struckOff" ? "Struck off" : "";
  const chat = whatsAppLink(student.phoneNumber);
  const detail = (label, value) => (
    <div className="min-w-0"><dt className="text-sm text-[#51617a]">{label}</dt><dd className="break-words text-base font-semibold">{value || "Not given"}</dd></div>
  );

  return (
    <article aria-label={student.name} className={`${card} p-4`}>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Avatar person={student} />
          <div className="min-w-0">
            <h3 className="text-base font-bold leading-tight">{student.name || "No name"}</h3>
            <p className="text-sm text-[#51617a]"><span className="font-bold text-[#0b4fb3]">{student.rollNo}</span>{` · Batch ${getBatch(student).id}`}{student.city ? ` · ${student.city}` : ""}</p>
            <p className="mt-1 flex flex-wrap gap-1.5 text-sm font-bold empty:hidden">
              {status && <span className="rounded-full bg-[#fdecec] px-2.5 py-0.5 text-[#8f1a1a]">{status}</span>}
              {role !== ROLES.STUDENT && <span className="rounded-full bg-[#dfeafa] px-2.5 py-0.5 text-[#0b2c5f]">{ROLE_NAMES[role]}</span>}
              {stats.pendingReview > 0 && <span className="rounded-full bg-[#fff0bd] px-2.5 py-0.5 text-[#5f4700]">{stats.pendingReview} homework to check</span>}
              {student.certificateIssued ? <span className="rounded-full bg-[#e5f6ec] px-2.5 py-0.5 text-[#0c5a2f]">Certificate issued</span> : finished && isMainCourse && <span className="rounded-full bg-[#fff0bd] px-2.5 py-0.5 text-[#5f4700]">Ready for certificate</span>}
            </p>
          </div>
        </div>
        <div className="md:w-40">
          <p className="mb-1 text-sm text-[#51617a]">{stats.completed} of {total} lectures</p>
          <ProgressBar percent={percent} label={`Progress of ${student.name}`} className={finished ? "bg-[#128c4b]" : "bg-[#0b4fb3]"} />
        </div>
        <div className="grid grid-cols-3 gap-2 md:flex">
          <button type="button" onClick={onHomework} className={`${quietButton} px-3`}>Homework{stats.submitted ? ` (${stats.submitted})` : ""}</button>
          {chat ? <a href={chat} target="_blank" rel="noreferrer" className={`${quietButton} px-3 !text-[#0e743d]`}>Open chat</a> : <span className={`${quietButton} px-3 opacity-50`}>No phone</span>}
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={`${quietButton} px-3 ${open ? "!bg-[#e3ebf6]" : ""}`}>{open ? "Close" : "Manage"}</button>
        </div>
      </div>

      {reminder && <ReminderButton student={student} message={reminder} />}

      {open && (
        <div className="mt-4 space-y-4 border-t border-[#e3ebf6] pt-4">
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {detail("Email", student.email)}
            {detail("Phone", student.phoneNumber)}
            {detail("Education", student.education)}
            {detail("Visits", `${student.visitCount || 0}${student.lastVisitedAt ? `, last ${shortDate(student.lastVisitedAt)}` : ""}`)}
          </dl>

          <div className="rounded-xl bg-[#fffaea] p-4">
            <h4 className="text-base font-extrabold">Certificate</h4>
            {!isMainCourse ? (
              <p className="mt-1 text-base text-[#5f4700]">Certificates are for the main computer course. Choose that course above.</p>
            ) : student.certificateIssued ? (
              <>
                <p className="mt-1 break-all text-base text-[#5f4700]">{certificateId}, issued {shortDate(student.certificateIssuedAt)}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" onClick={onOpenCertificate} className={primaryButton}>Open certificate</button>
                  <button type="button" onClick={onRevoke} className={`${quietButton} !text-[#8f1a1a]`}>Cancel certificate</button>
                </div>
              </>
            ) : finished ? (
              <>
                <p className="mt-1 text-base text-[#5f4700]">You confirmed {stats.confirmed} of {total} lectures and {stats.approved} homework. Quizzes passed: {stats.quizzesPassed}.</p>
                <div className="mt-3 flex flex-wrap items-end gap-2">
                  <label className="text-sm font-bold">Issue date
                    <input type="date" value={certificateDate} onChange={(event) => onCertificateDate(event.target.value)} className="input mt-1 bg-white" />
                  </label>
                  <button type="button" onClick={onIssue} className={primaryButton}>Issue certificate</button>
                </div>
              </>
            ) : (
              <p className="mt-1 text-base text-[#5f4700]">{total - stats.completed} lectures are left before a certificate can be issued.</p>
            )}
          </div>

          <div className="flex flex-wrap items-end gap-2">
            {canChangeRole && (
              <label className="text-sm font-bold">Role
                <select value={role} onChange={(event) => onRole(event.target.value)} className="input mt-1 bg-white">
                  {[ROLES.STUDENT, ROLES.TEACHER, ROLES.ADMIN].map((value) => <option key={value} value={value}>{ROLE_NAMES[value]}</option>)}
                </select>
              </label>
            )}
            <button type="button" onClick={onResetPassword} className={quietButton}>Send password reset email</button>
            {status && <button type="button" onClick={() => onStatus("active")} className={quietButton}>Make active</button>}
            {student.accountStatus !== "deactivated" && <button type="button" onClick={() => onStatus("deactivated")} className={quietButton}>Deactivate</button>}
            {student.accountStatus !== "struckOff" && <button type="button" onClick={() => onStatus("struckOff")} className={quietButton}>Strike off</button>}
            <button type="button" onClick={onDelete} className={`${quietButton} !border-[#f3c4c4] !text-[#8f1a1a] hover:!bg-[#fdecec]`}>Delete student</button>
          </div>
        </div>
      )}
    </article>
  );
}

/** One click for many decisions: all of them, or only the good ones when some look doubtful. */
function ConfirmMany({ label, title, note, done, allLabel, goodLabel, items, good, saving, undoCount, onConfirm, onUndo }) {
  if (!items.length && !undoCount) return null;
  return (
    <section aria-label={label} className="rounded-2xl border border-[#ecd48a] bg-[#fffaea] p-4">
      {items.length > 0 ? (
        <>
          <p className="text-base font-bold">{title}</p>
          <p className="text-sm text-[#5f4700]">{note}</p>
        </>
      ) : <p className="text-base font-bold text-[#0c5a2f]">{done}</p>}
      <div className="mt-3 flex flex-wrap gap-2 empty:hidden">
        {items.length > 0 && <button type="button" disabled={saving} onClick={() => onConfirm(items)} className={primaryButton}>{saving ? "Saving..." : `${allLabel} (${items.length})`}</button>}
        {good.length > 0 && good.length < items.length && <button type="button" disabled={saving} onClick={() => onConfirm(good)} className={quietButton}>{goodLabel} ({good.length})</button>}
        {undoCount > 0 && <button type="button" disabled={saving} onClick={onUndo} className={quietButton}>Undo last ({undoCount})</button>}
      </div>
    </section>
  );
}

const byWhom = (items, oneStudent) => {
  const students = new Set(items.map((item) => item.uid)).size;
  return oneStudent ? "by this student" : `by ${students} ${students === 1 ? "student" : "students"}`;
};

/** Every lecture that students marked done and the admin has not confirmed. */
export function ConfirmLectures({ oneStudent, ...props }) {
  const { items } = props;
  const good = items.filter((item) => item.watchedEnough);
  return (
    <ConfirmMany
      {...props}
      good={good}
      label="Confirm lectures"
      title={`${items.length} ${items.length === 1 ? "lecture" : "lectures"} marked done ${byWhom(items, oneStudent)}, not confirmed by you yet`}
      note={`${good.length} of ${items.length} ${items.length === 1 ? "has" : "have"} enough watched time saved.`}
      done="All lectures marked done are confirmed."
      allLabel="Confirm all"
      goodLabel="Only those watched enough"
    />
  );
}

/** Every homework that was sent and has no decision yet. */
export function ApproveHomework({ oneStudent, ...props }) {
  const { items } = props;
  const good = items.filter((item) => item.hasFile);
  return (
    <ConfirmMany
      {...props}
      good={good}
      label="Approve homework"
      title={`${items.length} homework sent ${byWhom(items, oneStudent)}, not checked by you yet`}
      note={good.length === items.length ? (oneStudent ? "To look at a file first, open it below." : "To look at a file first, open Homework on the student's card.") : `${items.length - good.length} without a file, because the upload did not work.`}
      done="All homework is checked."
      allLabel="Approve all homework"
      goodLabel="Only those with a file"
    />
  );
}

/** A person in a list: AI course interest, mock test candidates. */
export function PersonRow({ name, id, details, phone, children }) {
  const chat = whatsAppLink(phone);
  return (
    <li className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1">
        <p className="text-base font-bold">{name} <span className="font-semibold text-[#0b4fb3]">{id}</span></p>
        <p className="break-words text-sm text-[#51617a]">{details.filter(Boolean).join(" · ")}</p>
      </div>
      <div className="flex gap-2">
        {chat && <a href={chat} target="_blank" rel="noreferrer" className={`${quietButton} !text-[#0e743d]`}>WhatsApp {phone}</a>}
        {children}
      </div>
    </li>
  );
}
