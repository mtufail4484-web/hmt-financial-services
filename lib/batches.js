// The computer course batches a student can join. The new student form, roll number,
// student card, certificate and public verification all read from here.
// A student record without a batch is from Batch 2026.
// To open a new batch, add it first in the list and move ADMISSION_BATCH to it.

const BATCH_2027 = {
  id: "2027",
  course: "Computer Course with AI 2027",
  option: "2027: Computer Course with AI",
  hint: "Fee: only Rs 500 for the whole course. Classes start on Saturday, 16 January 2027.",
  fee: "Rs 500",
  starts: "Saturday, 16 January 2027",
  rollPrefix: "C-27-HMT",
  badge: "NEW",
  modules: ["MS Word", "Excel", "PowerPoint", "AI Tools"],
  certificateLine: "MS Word   •   MS Excel   •   MS PowerPoint   •   AI Tools",
};

const BATCH_2026 = {
  id: "2026",
  course: "Free Computer Course 2026",
  option: "2026: Computer Course",
  hint: "Certificates for Batch 2026 close after 7 January 2027. The lectures stay open.",
  rollPrefix: "C-26-HMT",
  badge: "FOUNDING",
  modules: ["MS Word", "Excel", "PowerPoint"],
  certificateLine: "MS Word   •   MS Excel   •   MS PowerPoint   •   Practical projects",
};

export const BATCHES = [BATCH_2027, BATCH_2026];
export const ADMISSION_BATCH = BATCH_2027;

export const getBatch = (student) => BATCHES.find((batch) => batch.id === student?.batch) || BATCH_2026;
