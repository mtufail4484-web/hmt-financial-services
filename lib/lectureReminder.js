// The Urdu WhatsApp reminder for students who still have lectures left.
// Wording approved by Muhammad Tufail on 28 December 2026.
// The admin sends it by hand from a student card; nothing is sent by itself.
// English words and links stay on their own line, so the Urdu reads easily.

export const REMINDER_DEADLINE = "2027-01-07T23:59:59+05:00"; // end of the day in Pakistan
const DEADLINE_TEXT = "7 جنوری 2027";
const BATCH = "2026";
const PORTAL_URL = "https://www.hmtfinancialservices.com/portal";
const DAY = 24 * 60 * 60 * 1000;
const FULL_LIST_LIMIT = 8;

// Short names for lectures whose YouTube title is too long for a message.
const SHORT_NAMES = {
  YdMOgAVxvGI: "Excel Formula Tab",
  Hdcr0zwU72I: "Excel Data Tab",
  og9oMSGDLw0: "Translate a Word Document",
  GSdQRlchKTQ: "Excel View and Review Tab",
  XMGGQY0mz0g: "Introduction to PowerPoint",
  m6acGGC3RIQ: "PowerPoint Insert Tab",
  "V9XHduit-EM": "PowerPoint Design and Animation",
  NNLYwUysHoI: "PowerPoint View and Review Tab",
  "8Zd4bCFTE_4": "MS Word First Class",
  "5SOGXf8KQr8": "MS Word Table of Contents",
  Zyf7I8SUJGE: "MS Word Insert Tab",
  cGYPC3LrIYM: "MS Word Home Tab",
};

export const isReminderOpen = (now = Date.now()) => now <= Date.parse(REMINDER_DEADLINE);

function lectureLine({ number, title, videoId }) {
  const own = (title || "").replace(/^Lecture \d+:?\s*/, "").split("|")[0].replace(/\*/g, "").trim();
  const name = SHORT_NAMES[videoId] || (own.length > 60 ? `${own.slice(0, 57).trim()}...` : own);
  return `▪️ Lecture ${number}${name ? `: ${name}` : ""}`;
}

/** [9, 10, 11, 14] becomes "9-11, 14" */
function numberRanges(numbers) {
  const ranges = [];
  numbers.forEach((number) => {
    const last = ranges[ranges.length - 1];
    if (last && number === last[1] + 1) last[1] = number;
    else ranges.push([number, number]);
  });
  return ranges.map(([from, to]) => (from === to ? `${from}` : `${from}-${to}`)).join(", ");
}

function lectureList(pending) {
  if (pending.length <= FULL_LIST_LIMIT) return pending.map(lectureLine);
  const shown = pending.slice(0, FULL_LIST_LIMIT - 2);
  const rest = pending.slice(shown.length).map((lecture) => lecture.number);
  return [...shown.map(lectureLine), `▪️ Lectures ${numberRanges(rest)}`];
}

function opening(left, completed) {
  if (completed === 0) return ["آپ کا داخلہ ہو چکا ہے، اب سیکھنے کا سفر شروع کرنے کا وقت ہے۔", `آپ کے *${left}* لیکچر باقی ہیں:`];
  if (left <= 5) return ["آپ نے سیکھنے کا جو سفر شروع کیا تھا، منزل اب بہت قریب ہے۔", `${left === 1 ? "آپ کا" : "آپ کے"} صرف *${left}* لیکچر باقی ${left === 1 ? "ہے" : "ہیں"}:`];
  return [`ماشاء اللہ، آپ کے *${completed}* لیکچر مکمل ہو چکے ہیں۔ اس سفر کو ادھورا نہ چھوڑیں۔`, `آپ کے *${left}* لیکچر باقی ہیں:`];
}

/** A daily plan that really finishes by the deadline, counting today. */
function dailyPlan(left, now) {
  const days = Math.max(1, Math.ceil((Date.parse(REMINDER_DEADLINE) - now) / DAY));
  const perDay = Math.ceil(left / days);
  if (left === 1) return "بس یہ ایک لیکچر دیکھ لیں۔";
  if (days === 1) return "آج آخری دن ہے، ابھی سے شروع کریں۔";
  if (perDay === 1) return "آج صرف ایک لیکچر دیکھیں، کل دوسرا۔";
  return `روزانہ صرف *${perDay}* لیکچر دیکھیں تو آپ وقت پر مکمل کر لیں گے۔`;
}

/** pending: [{ number, title, videoId }] in course order. */
export function buildLectureReminder({ name, pending, completed, now = Date.now() }) {
  const cleanName = (name || "").replace(/[*_~`]/g, "").replace(/\s+/g, " ").trim();
  const [start, count] = opening(pending.length, completed);
  return [
    "السلام علیکم ورحمۃ اللہ وبرکاتہ",
    "محترم طالب علم",
    ...(cleanName ? [`*${cleanName}*`] : []),
    "",
    start,
    count,
    ...lectureList(pending),
    "",
    `⏳ آخری تاریخ: *${DEADLINE_TEXT}*`,
    "اس تاریخ تک اپنے تمام لیکچر مکمل کریں اور اپنا سرٹیفکیٹ حاصل کریں۔",
    `اس کے بعد بیچ ${BATCH} کے سرٹیفکیٹ بند ہو جائیں گے، البتہ کورس سیکھنے کے لیے کھلا رہے گا۔`,
    "",
    `${dailyPlan(pending.length, now)} تھوڑی سی محنت آپ کا نام سرٹیفکیٹ پر لے آئے گی، ان شاء اللہ۔`,
    "",
    "⬇️ یہاں سے لیکچر دیکھیں",
    PORTAL_URL,
    "",
    "دعاگو",
    "محمد طفیل",
    "HMT Success Academy",
  ].join("\n");
}
