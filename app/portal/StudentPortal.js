"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import LectureQuiz from "./LectureQuiz";
import { Avatar, card, Icon, primaryButton, ProgressBar, quietButton, shortDate, shortTitle, ur } from "./ui";

// What a student sees after signing in. Four screens: Home, Lectures, Messages, Account.
// All state that is saved, and every Firebase call, stays in page.js.

const TABS = [
  ["home", "Home", "home"],
  ["learn", "Lectures", "play"],
  ["messages", "Messages", "chat"],
  ["account", "Account", "user"],
];
const NOTICE_TONES = {
  green: "border-[#b5dfc5] bg-[#e5f6ec] text-[#0c5a2f]",
  red: "border-[#f3c4c4] bg-[#fdecec] text-[#8f1a1a]",
  amber: "border-[#f0dc9a] bg-[#fff8e0] text-[#5f4700]",
  blue: "border-[#c3d6f0] bg-[#eaf1fb] text-[#0b2c5f]",
};
const LIBRARY_URL = "https://library.hmtfinancialservices.com";

const readTime = (minutes) => (minutes >= 60 ? `${Math.floor(minutes / 60)} h ${minutes % 60} min` : `${minutes || 0} min`);

function ProgressRing({ percent }) {
  const round = 2 * Math.PI * 42;
  return (
    <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28" role="img" aria-label={`Course ${percent}% complete`}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r="42" fill="none" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="9" />
        <circle cx="50" cy="50" r="42" fill="none" stroke="#ffd75e" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${(round * percent) / 100} ${round}`} opacity={percent ? 1 : 0} />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xl font-extrabold text-white sm:text-2xl">{percent}%</span>
    </div>
  );
}

function RowLink({ icon, title, text, href, onClick, disabled }) {
  const inside = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#dfeafa] text-[#0b4fb3]"><Icon name={icon} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-base font-bold text-[#10203a]">{title}</span>
        {text && <span className="block text-sm text-[#51617a]">{text}</span>}
      </span>
      {!disabled && <Icon name="next" className="h-5 w-5 text-[#7b8ba3]" />}
    </>
  );
  const look = "flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-[#f4f7fb] disabled:hover:bg-transparent";
  if (!href) return <button type="button" onClick={onClick} disabled={disabled} className={look}>{inside}</button>;
  if (href.startsWith("/")) return <Link href={href} prefetch={false} className={look}>{inside}</Link>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={look}>{inside}</a>;
}

export default function StudentPortal(props) {
  const {
    user, tab, onTab, onSignOut, onBackToAdmin,
    courseCatalog, selectedCourseId, onChooseCourse, courseVideos, completedCount, progressPercent, nextToWatch,
    activeVideo, activeLectureIndex, nextLecture, openLecture, isDone, getProgress,
    playerReady, youtubeEmbedUrl, isLectureDone, watchDone, watchSeconds, watchPercent, requiredWatchSeconds, formatTime, videoNotSeen, watchNotSaved,
    onComplete, canComplete, saving, onAsk, openYouTube,
    lectureQuiz, currentProgress, onQuizFinished,
    homeworkDone, selectedFile, onChooseFile, uploading, onUpload,
    notices,
    announcements, questions, replyTexts, onReplyText, onReply,
    watchMinutes, hasCertificate, canOpenCertificate, certificateRecordId, onOpenCertificate, onOpenCard, onEditProfile, onInstall,
    nextCourse, aiInterest, aiSaving, onAiInterest, officeUrl, links,
  } = props;
  const [showList, setShowList] = useState(false); // phones show the lecture or the list
  const [filter, setFilter] = useState("all");

  const total = courseVideos.length;
  const left = Math.max(0, total - completedCount);
  const firstName = (user.name || "Student").trim().split(/\s+/)[0];
  const lectureNumber = (video) => courseVideos.findIndex((item) => item.id === video.id) + 1;
  const open = (video) => {
    setShowList(false);
    openLecture(video);
  };
  const listed = courseVideos.filter((video) => filter === "all" || isDone(video) === (filter === "done"));
  const newMessages = notices.filter((notice) => notice.id).length;
  const latest = announcements[0];

  const tabButton = ([value, label, icon], phone) => {
    const active = tab === value;
    const badge = value === "messages" && newMessages > 0;
    return (
      <button
        key={value}
        type="button"
        aria-current={active ? "page" : undefined}
        onClick={() => {
          onTab(value);
          window.scrollTo({ top: 0 });
        }}
        className={phone
          ? `relative flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-xs font-bold ${active ? "bg-[#e3ebf6] text-[#0b4fb3]" : "text-[#51617a]"}`
          : `relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-base font-bold transition ${active ? "bg-white text-[#0b2c5f]" : "text-white/85 hover:bg-white/10"}`}
      >
        <Icon name={icon} className={phone ? "h-6 w-6" : "h-5 w-5"} />
        {label}
        {badge && <span className={`h-2.5 w-2.5 rounded-full bg-[#d93025] ${phone ? "absolute right-[calc(50%-1.1rem)] top-1" : ""}`}><span className="sr-only">New messages</span></span>}
      </button>
    );
  };

  return (
    <div className="pb-24 text-[#10203a] lg:pb-10">
      <header className="bg-[#0a2550] py-3 text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-3 sm:px-5">
          <button type="button" onClick={() => onTab("account")} aria-label="Open my account" className="rounded-full ring-2 ring-[#ffd75e]"><Avatar person={user} className="h-11 w-11 text-lg" /></button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-lg font-extrabold leading-tight">Assalam o Alaikum, {firstName}</p>
            <p className="truncate text-sm text-[#c9d8ee]">Roll No {user.rollNo}</p>
          </div>
          <nav aria-label="Portal" className="hidden gap-1 lg:flex">{TABS.map((item) => tabButton(item, false))}</nav>
          {onBackToAdmin && <button type="button" onClick={onBackToAdmin} className="shrink-0 rounded-xl bg-[#ffd75e] px-3 py-2.5 text-sm font-bold text-[#0a2550] hover:bg-[#ffe186]">Admin panel</button>}
        </div>
      </header>

      <nav aria-label="Portal" className="fixed inset-x-0 bottom-0 z-40 flex gap-1 border-t border-[#d3deec] bg-white px-2 pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-1.5 lg:hidden print:hidden">
        {TABS.map((item) => tabButton(item, true))}
      </nav>

      <main className="mx-auto max-w-6xl p-3 sm:p-5">
        {tab === "home" && (
          <div className="space-y-4">
            <section aria-label="Continue learning" className="rounded-2xl bg-[#0b2c5f] p-4 text-white sm:p-6">
              <div className="flex items-center gap-4 sm:gap-6">
                <ProgressRing percent={progressPercent} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#c9d8ee]">{completedCount} of {total} lectures done</p>
                  <h1 className="mt-1 text-lg font-extrabold leading-snug sm:text-2xl">
                    {nextToWatch ? `Lecture ${lectureNumber(nextToWatch)}: ${shortTitle(nextToWatch.title)}` : "You finished every lecture"}
                  </h1>
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <button type="button" onClick={() => open(nextToWatch || courseVideos[0])} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#ffd75e] px-6 py-3.5 text-base font-extrabold text-[#0a2550] transition hover:bg-[#ffe186] sm:w-auto">
                <Icon name="play" />
                {!nextToWatch ? "Watch the lectures again" : completedCount ? "Continue learning" : "Start the first lecture"}
              </button>
              {nextToWatch && <p dir="rtl" lang="ur" style={ur} className="text-center text-lg leading-[2] text-[#dbe6f6]">اپنا اگلا سبق یہاں سے شروع کریں۔</p>}
              </div>
            </section>

            {notices.length > 0 && (
              <section aria-label="Notices" className="space-y-2">
                {notices.slice(0, 3).map((notice) => (
                  <div key={`${notice.id || ""}${notice.title}`} className={`flex items-center gap-3 rounded-2xl border px-4 py-3 ${NOTICE_TONES[notice.tone]}`}>
                    <div className="min-w-0 flex-1">
                      <p className="text-base font-bold">{notice.title}</p>
                      <p className="line-clamp-2 text-sm">{notice.text}</p>
                    </div>
                    <button type="button" onClick={() => onTab(notice.go)} className="shrink-0 rounded-xl bg-white px-4 py-2 text-sm font-bold text-[#0b2c5f]">Open</button>
                  </div>
                ))}
              </section>
            )}

            <section aria-label="Practice and help" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                ["bolt", "Daily quiz", "5 new questions today", "/daily-quiz"],
                ["target", "Mock test", "Practise for ETEA, KPPSC", "/mock-test"],
                ["chat", "Ask a question", "The academy will answer", onAsk],
                ["card", "My student card", "Open and save it", onOpenCard],
              ].map(([icon, title, text, action]) => {
                const look = `${card} flex flex-col items-start gap-2 p-4 text-left transition hover:border-[#0b4fb3]`;
                const inside = (
                  <>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#dfeafa] text-[#0b4fb3]"><Icon name={icon} /></span>
                    <span className="text-base font-bold leading-tight">{title}</span>
                    <span className="text-sm leading-snug text-[#51617a]">{text}</span>
                  </>
                );
                return typeof action === "string"
                  ? <Link key={title} href={action} prefetch={false} className={look}>{inside}</Link>
                  : <button key={title} type="button" onClick={action} className={look}>{inside}</button>;
              })}
            </section>

            <div className="grid gap-4 lg:grid-cols-2">
              <CertificateCard {...{ hasCertificate, canOpenCertificate, certificateRecordId, onOpenCertificate, completedCount, total, left, progressPercent }} />
              <section className={`${card} p-4 sm:p-5`}>
                <h2 className="text-lg font-extrabold">Latest from the academy</h2>
                {latest ? (
                  <>
                    <p className="mt-2 text-base font-bold">{latest.title}</p>
                    <p className="mt-1 line-clamp-3 whitespace-pre-line text-base text-[#43536c]">{latest.message}</p>
                    <button type="button" onClick={() => onTab("messages")} className="mt-3 text-base font-bold text-[#0b4fb3] hover:underline">See all messages</button>
                  </>
                ) : <p className="mt-2 text-base text-[#51617a]">No announcements yet.</p>}
              </section>
            </div>
          </div>
        )}

        {/* Hidden, not removed, so that the YouTube player keeps its place */}
        <div className={tab === "learn" ? "" : "hidden"}>
          {courseCatalog.length > 1 && (
            <div className="mb-3 flex items-center gap-3">
              <label htmlFor="student-course-selector" className="shrink-0 text-base font-bold">My course</label>
              <select id="student-course-selector" value={selectedCourseId} onChange={(event) => { setFilter("all"); onChooseCourse(event.target.value); }} className="input min-w-0 flex-1 bg-white font-bold">
                {courseCatalog.map((course) => <option key={course.id} value={course.id}>{course.name}</option>)}
              </select>
            </div>
          )}

          <div className="mb-3 flex gap-1 rounded-xl bg-[#e3ebf6] p-1 lg:hidden">
            {[[false, "This lecture"], [true, `All lectures (${total})`]].map(([value, label]) => (
              <button key={label} type="button" aria-pressed={showList === value} onClick={() => setShowList(value)} className={`flex-1 rounded-lg px-2 py-2.5 text-base font-bold transition ${showList === value ? "bg-white text-[#0b2c5f] shadow-sm" : "text-[#43536c]"}`}>{label}</button>
            ))}
          </div>

          <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_21rem]">
            <div className={`min-w-0 space-y-4 ${showList ? "hidden lg:block" : ""}`}>
              <section id="current-lecture" aria-label="Current lecture" className={`${card} scroll-mt-20 overflow-hidden`}>
                <div className="px-4 py-3 sm:px-5 sm:py-4">
                  <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#0b4fb3]">
                    Lecture {activeLectureIndex + 1} of {total}
                    {isLectureDone && <span className="inline-flex items-center gap-1 rounded-full bg-[#e5f6ec] px-2.5 py-0.5 text-[#0c5a2f]"><Icon name="check" className="h-4 w-4" />Completed</span>}
                  </p>
                  <h1 className="mt-1 text-lg font-extrabold leading-snug sm:text-2xl">{shortTitle(activeVideo.title)}</h1>
                </div>

                <div className="relative aspect-video w-full bg-black">
                  {playerReady && (
                    <iframe
                      key={activeVideo.id}
                      id="hmt-youtube-player"
                      src={youtubeEmbedUrl}
                      title={activeVideo.title}
                      className="absolute inset-0 h-full w-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  )}
                </div>

                <div className="space-y-3 p-4 sm:p-5">
                  {!isLectureDone && videoNotSeen && <VideoNotSeen />}
                  {!isLectureDone && watchNotSaved && (
                    <p role="alert" className={`rounded-xl border px-4 py-3 text-base font-semibold ${NOTICE_TONES.red}`}>Your watched time is not saved yet. Check your internet and keep this page open.</p>
                  )}
                  {!isLectureDone && (
                    <div>
                      <div className="mb-2 flex flex-wrap justify-between gap-x-3 text-sm">
                        <span className="font-bold">{watchDone ? "Well done. You can complete this lecture now." : `Watch ${formatTime(requiredWatchSeconds)} to complete this lecture`}</span>
                        <span className="text-[#51617a]">{formatTime(watchSeconds)} watched</span>
                      </div>
                      <ProgressBar percent={watchPercent} label="Lecture watched" className={watchDone ? "bg-[#128c4b]" : "bg-[#0b4fb3]"} />
                    </div>
                  )}
                  {isLectureDone && nextLecture ? (
                    <button type="button" onClick={() => open(nextLecture)} className={`${primaryButton} w-full`}>Next lecture<Icon name="next" className="h-5 w-5" /></button>
                  ) : (
                    <button type="button" onClick={onComplete} disabled={!canComplete || saving} className="inline-flex w-full items-center justify-center rounded-xl bg-[#128c4b] px-5 py-3.5 text-base font-bold text-white transition hover:bg-[#0e743d] disabled:cursor-not-allowed disabled:bg-[#dbe3ee] disabled:text-[#43536c]">
                      {saving ? "Saving..." : isLectureDone ? "Lecture completed" : watchDone ? "Complete this lecture" : "Watch 60% to complete"}
                    </button>
                  )}
                  <div className="grid grid-cols-2 gap-2">
                    <button type="button" onClick={onAsk} className={quietButton}>Ask a question</button>
                    <button type="button" onClick={openYouTube} className={quietButton}>Open in YouTube</button>
                  </div>
                  {!isLectureDone && !watchDone && <p className="text-sm text-[#51617a]">Watch here on this page. Time in the YouTube app or website is not counted.</p>}
                  {activeVideo.practiceFileURL && (
                    <a href={activeVideo.practiceFileURL} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 rounded-xl bg-[#fff8e0] px-4 py-3 text-base font-bold text-[#5f4700] hover:bg-[#ffefb5]">
                      <span className="min-w-0"><span className="block">Download the practice file</span>{activeVideo.practiceFileName && <span className="block truncate text-sm font-medium">{activeVideo.practiceFileName}</span>}</span>
                      <Icon name="next" className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </section>

              {lectureQuiz && <LectureQuiz key={activeVideo.id} questions={lectureQuiz} bestScore={currentProgress.quizTotal ? currentProgress.quizScore : null} onFinish={onQuizFinished} />}

              <section aria-label="Homework" className={`${card} p-4 sm:p-5`}>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-extrabold">Homework</h2>
                  <span className="rounded-full bg-[#e3ebf6] px-3 py-1 text-sm font-bold text-[#43536c]">Optional</span>
                </div>
                <p className="mt-2 whitespace-pre-line text-base leading-relaxed text-[#43536c]">{activeVideo.assignment}</p>

                {currentProgress.homeworkRejected && <p className={`mt-3 rounded-xl border px-4 py-3 text-base font-semibold ${NOTICE_TONES.red}`}>Your homework needs a correction. Please send it again.</p>}
                {currentProgress.homeworkFeedback && (
                  <p className={`mt-3 rounded-xl border px-4 py-3 text-base ${NOTICE_TONES[currentProgress.homeworkApproved ? "green" : currentProgress.homeworkRejected ? "red" : "blue"]}`}><b>Teacher:</b> {currentProgress.homeworkFeedback}</p>
                )}

                {homeworkDone ? (
                  <p className={`mt-3 rounded-xl border px-4 py-3 text-base font-semibold ${currentProgress.homeworkApproved ? NOTICE_TONES.green : NOTICE_TONES.blue}`}>{currentProgress.homeworkApproved ? "Homework approved" : "Homework sent, waiting for review"}</p>
                ) : (
                  <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                    <label className={`${quietButton} min-w-0 cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-[#0b4fb3]`}>
                      <span className="truncate">{selectedFile ? selectedFile.name : "Choose a PDF, Word file or photo"}</span>
                      <input type="file" className="sr-only" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onChange={(event) => onChooseFile(event.target.files?.[0] || null)} />
                    </label>
                    {selectedFile && <button type="button" onClick={onUpload} disabled={uploading} className={primaryButton}>{uploading ? "Sending..." : "Send homework"}</button>}
                  </div>
                )}
              </section>
            </div>

            <section aria-label="All lectures" className={`${card} p-3 lg:sticky lg:top-4 ${showList ? "" : "hidden lg:block"}`}>
              <div className="px-1">
                <div className="mb-2 flex items-center justify-between text-base">
                  <h2 className="font-extrabold">All lectures</h2>
                  <span className="text-sm text-[#51617a]">{completedCount} of {total} done</span>
                </div>
                <ProgressBar percent={progressPercent} label="Course progress" className="bg-[#128c4b]" />
              </div>
              <div className="mt-3 flex gap-1 rounded-xl bg-[#e3ebf6] p-1">
                {[["all", "All"], ["todo", "To do"], ["done", "Done"]].map(([value, label]) => (
                  <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className={`flex-1 rounded-lg py-2 text-sm font-bold ${filter === value ? "bg-white text-[#0b2c5f] shadow-sm" : "text-[#43536c]"}`}>{label}</button>
                ))}
              </div>
              <ul className="mt-2 lg:max-h-[68vh] lg:overflow-y-auto">
                {listed.map((video) => {
                  const done = isDone(video);
                  const progress = getProgress(video);
                  const active = video.id === activeVideo.id;
                  const extra = [progress.quizTotal ? `Quiz ${progress.quizScore}/${progress.quizTotal}` : "", progress.homeworkRejected ? "Homework to correct" : progress.homeworkApproved ? "Homework approved" : progress.homeworkDone ? "Homework sent" : ""].filter(Boolean).join(" · ");
                  return (
                    <li key={video.id}>
                      <button type="button" aria-current={active ? "true" : undefined} onClick={() => open(video)} className={`flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transition ${active ? "bg-[#dfeafa]" : "hover:bg-[#f4f7fb]"}`}>
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-bold ${done ? "bg-[#128c4b] text-white" : active ? "bg-[#0b4fb3] text-white" : "bg-[#e3ebf6] text-[#0b2c5f]"}`}>
                          {done ? <Icon name="check" className="h-5 w-5" /> : lectureNumber(video)}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm text-[#51617a]">Lecture {lectureNumber(video)} · {done ? "Done" : `${video.duration || 30} min`}</span>
                          <span className="line-clamp-2 text-base font-bold leading-snug">{shortTitle(video.title)}</span>
                          {extra && <span className="block text-sm text-[#51617a]">{extra}</span>}
                        </span>
                      </button>
                    </li>
                  );
                })}
                {listed.length === 0 && <li className="px-2 py-6 text-center text-base text-[#51617a]">{filter === "done" ? "No lecture is done yet." : "Every lecture is done."}</li>}
              </ul>
            </section>
          </div>
        </div>

        {tab === "messages" && (
          <div className="mx-auto max-w-3xl space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h1 className="text-2xl font-extrabold">Messages</h1>
              <button type="button" onClick={onAsk} className={primaryButton}>Ask a question</button>
            </div>

            <section aria-label="My questions" className={`${card} p-4 sm:p-5`}>
              <h2 className="text-lg font-extrabold">My questions</h2>
              {questions.filter((item) => !item.announcementId).length === 0 && <p className="mt-2 text-base text-[#51617a]">You have not asked anything yet. The academy answers here.</p>}
              <div className="mt-1 divide-y divide-[#e3ebf6]">
                {questions.filter((item) => !item.announcementId).map((item) => (
                  <div key={item.id} className="py-3">
                    <p className="text-sm text-[#51617a]">{[shortTitle(item.lectureTitle), shortDate(item.createdAt)].filter(Boolean).join(" · ")}</p>
                    <p className="mt-1 text-base font-semibold">{item.question}</p>
                    {item.reply ? <p className={`mt-2 rounded-xl border px-4 py-3 text-base ${NOTICE_TONES.green}`}><b>Academy:</b> {item.reply}</p> : <p className="mt-1 text-sm font-semibold text-[#7a5a00]">Waiting for an answer</p>}
                  </div>
                ))}
              </div>
            </section>

            <h2 className="pt-1 text-lg font-extrabold">From the academy</h2>
            {announcements.length === 0 && <p className={`${card} p-4 text-base text-[#51617a]`}>No announcements yet.</p>}
            {announcements.slice(0, 10).map((post) => (
              <article key={post.id} className={`${card} overflow-hidden`}>
                {(post.imageURL || post.imageDataURL) && <img src={post.imageURL || post.imageDataURL} alt={post.title || "Announcement"} className="max-h-96 w-full bg-[#eef3fa] object-contain" />}
                <div className="p-4 sm:p-5">
                  <p className="text-sm text-[#51617a]">{shortDate(post.createdAt)}</p>
                  <h3 className="text-lg font-bold">{post.title}</h3>
                  <p className="mt-1 whitespace-pre-line break-words text-base leading-relaxed text-[#43536c]">{post.message}</p>
                  {questions.filter((item) => item.announcementId === post.id).map((item) => (
                    <div key={item.id} className="mt-3 rounded-xl bg-[#f4f7fb] px-4 py-3 text-base">
                      <p><b>You:</b> {item.question}</p>
                      {item.reply && <p className="mt-1 text-[#0c5a2f]"><b>Academy:</b> {item.reply}</p>}
                    </div>
                  ))}
                  <div className="mt-3 flex gap-2">
                    <input type="text" aria-label={`Reply to ${post.title || "announcement"}`} value={replyTexts[post.id] || ""} onChange={(event) => onReplyText(post.id, event.target.value)} placeholder="Write your answer..." className="input min-w-0 flex-1 bg-white" />
                    <button type="button" onClick={() => onReply(post)} disabled={!replyTexts[post.id]?.trim()} className={primaryButton}>Reply</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {tab === "account" && (
          <div className="mx-auto grid max-w-5xl items-start gap-4 lg:grid-cols-2">
            <div className="space-y-4">
              <section aria-label="My profile" className={`${card} p-5`}>
                <div className="flex items-center gap-4">
                  <Avatar person={user} className="h-20 w-20 text-3xl" />
                  <div className="min-w-0">
                    <h1 className="text-xl font-extrabold leading-tight">{user.name}</h1>
                    <p className="text-base font-bold text-[#0b4fb3]">{user.rollNo}</p>
                    <p className="text-sm text-[#51617a]">{[user.education, user.city].filter(Boolean).join(" · ")}</p>
                  </div>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#f4f7fb] px-4 py-3"><dt className="text-sm text-[#51617a]">Lectures done</dt><dd className="text-lg font-extrabold">{completedCount} of {total}</dd></div>
                  <div className="rounded-xl bg-[#f4f7fb] px-4 py-3"><dt className="text-sm text-[#51617a]">Time watched</dt><dd className="text-lg font-extrabold">{readTime(watchMinutes)}</dd></div>
                </dl>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button type="button" onClick={onEditProfile} className={quietButton}>Edit profile</button>
                  <button type="button" onClick={onSignOut} className={quietButton}>Sign out</button>
                </div>
              </section>

              <CertificateCard {...{ hasCertificate, canOpenCertificate, certificateRecordId, onOpenCertificate, completedCount, total, left, progressPercent }} />

              {nextCourse && <section aria-label="Next course" className={`${card} p-4 sm:p-5`}>
                <p className="text-sm font-bold text-[#7a5a00]">{nextCourse.status}</p>
                <h2 className="text-lg font-extrabold">{nextCourse.title}</h2>
                <p className="mt-1 text-base text-[#43536c]">{nextCourse.topics.join(", ")}.</p>
                <p className="mt-1 text-base font-bold">{nextCourse.terms}</p>
                {aiInterest
                  ? <p className={`mt-3 rounded-xl border px-4 py-3 text-base font-semibold ${NOTICE_TONES.green}`}>{aiInterest.contacted ? "The academy has contacted you." : "Your name is on the list. The academy will contact you."}</p>
                  : <button type="button" onClick={onAiInterest} disabled={aiSaving} className={`${primaryButton} mt-3 w-full`}>{aiSaving ? "Saving..." : "Add my name to the list"}</button>}
              </section>}
            </div>

            <div className="space-y-4">
              <section aria-label="Tools" className={`${card} divide-y divide-[#e3ebf6] overflow-hidden`}>
                <RowLink icon="card" title="My student card" text="Open, print or save it" onClick={onOpenCard} />
                <RowLink icon="home" title="Add the portal to my phone" text="Open it like an app" onClick={onInstall} />
                <RowLink icon="book" title="HMT Digital Library" text="Computer and test preparation books" href={LIBRARY_URL} />
                <RowLink icon="target" title="Mock test" text="ETEA and KPPSC practice" href="/mock-test" />
                <RowLink icon="spark" title="Free student tools" text="CV builder, merit calculator and more" href="/tools" />
                <RowLink icon="ticket" title="Download Office 2021" text="For practising on a computer" href={officeUrl} />
              </section>
              <section aria-label="Contact the academy" className={`${card} divide-y divide-[#e3ebf6] overflow-hidden`}>
                <h2 className="px-4 py-3 text-lg font-extrabold">Contact the academy</h2>
                <RowLink icon="chat" title="Message us on WhatsApp" text="For help with the portal" href={links.whatsApp} />
                <RowLink icon="megaphone" title="WhatsApp channel" href={links.channel} />
                <RowLink icon="play" title="YouTube playlist" href={links.youtube} />
                <RowLink icon="users" title="Facebook page" href={links.facebook} />
              </section>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

/** The student pressed the video but the portal can't read its time. Waits, because a slow video looks the same. */
function VideoNotSeen() {
  const [waited, setWaited] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setWaited(true), 20000);
    return () => clearTimeout(timer);
  }, []);
  if (!waited) return null;
  return (
    <div role="alert" className={`rounded-xl border px-4 py-3 text-base ${NOTICE_TONES.red}`}>
      <p className="font-bold">Your watch time is not being counted.</p>
      <p>Load the page again. If you see this again, open the portal in Chrome and turn off any ad blocker.</p>
      <button type="button" onClick={() => window.location.reload()} className={`${quietButton} mt-2`}>Load again</button>
    </div>
  );
}

function CertificateCard({ hasCertificate, canOpenCertificate, certificateRecordId, onOpenCertificate, completedCount, total, left, progressPercent }) {
  return (
    <section aria-label="Certificate" className="rounded-2xl border border-[#ecd48a] bg-[#fffaea] p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ffd75e] text-[#0a2550]"><Icon name="award" className="h-7 w-7" /></span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-extrabold">{hasCertificate ? "Your certificate is ready" : "My certificate"}</h2>
          <p className="text-base text-[#5f4700]">
            {hasCertificate ? <span className="break-all">Number {certificateRecordId}</span> : left ? `Finish ${left} more ${left === 1 ? "lecture" : "lectures"} to get it.` : "All lectures are done. The academy will check your work and issue it."}
          </p>
        </div>
      </div>
      {hasCertificate ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {canOpenCertificate && <button type="button" onClick={onOpenCertificate} className={`${primaryButton} flex-1`}>Open my certificate</button>}
          <a href={`/verify/${encodeURIComponent(certificateRecordId)}`} target="_blank" rel="noreferrer" className={`${quietButton} flex-1 whitespace-nowrap`}>Check it online</a>
        </div>
      ) : (
        <div className="mt-4">
          <ProgressBar percent={progressPercent} label="Lectures done for the certificate" className="bg-[#d9a400]" track="bg-[#f4e6b8]" />
          <p className="mt-1.5 text-sm text-[#5f4700]">{completedCount} of {total} lectures done</p>
        </div>
      )}
    </section>
  );
}
