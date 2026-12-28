// Five questions for each day, taken from the solved questions that are already
// free on the test-prep pages. The order is mixed but fixed, so everyone gets the
// same five on a date and none comes back until the whole bank has been used.
import posts from "./testPrepPosts.json";
import topics from "./testPrepTopics.json";

const PER_DAY = 5;
const DAY_MS = 24 * 60 * 60 * 1000;

function hash(text) {
  let value = 2166136261;
  for (const char of text) value = Math.imul(value ^ char.codePointAt(0), 16777619);
  return value >>> 0;
}

function buildBank() {
  const byQuestion = new Map();
  [...Object.values(posts), ...Object.values(topics.topics)]
    .flatMap((group) => group.questions)
    .filter((item) => item.options?.length === 4 && item.options[item.answer])
    .forEach((item) => byQuestion.set(item.q, item));
  return [...byQuestion.values()].sort((a, b) => hash(a.q) - hash(b.q) || a.q.localeCompare(b.q));
}

const BANK = buildBank();
export const DAILY_BANK_SIZE = BANK.length;

export function getDailyQuiz(date) {
  const time = /^\d{4}-\d{2}-\d{2}$/.test(date) ? Date.parse(`${date}T00:00:00Z`) : NaN;
  if (Number.isNaN(time) || time < 0) return null;

  const start = (Math.floor(time / DAY_MS) * PER_DAY) % BANK.length;
  return {
    id: `bank-${date}`,
    date,
    title: "Daily MCQ Quiz",
    category: "ETEA teaching tests",
    questions: Array.from({ length: PER_DAY }, (_, index) => {
      const item = BANK[(start + index) % BANK.length];
      return { question: item.q, options: item.options, answer: item.answer, explanation: (item.note || []).join(" ") };
    }),
  };
}
