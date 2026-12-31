import transcripts from "./testPrepTranscripts.json";

// The YouTube videos about HMT Test Preparation. Each has its own page,
// /test-prep/videos/<slug>, because Google lists a video only from a page made for it.
// A new video needs an entry here and its subtitles in testPrepTranscripts.json.
// chapters: [second it starts, name], the same as in the YouTube description
export const VIDEOS = [
  {
    slug: "introduction",
    id: "FmN8IEPOvOg",
    cover: "/test-prep/video-introduction.jpg",
    date: "2026-12-28",
    seconds: 154,
    here: "Introduction video",
    title: "ETEA Test Preparation Video in Urdu: PST, CT, TT, AT | HMT",
    h1: "ETEA test preparation in Urdu: how the HMT app works",
    description: "A 2.5 minute video in Urdu on preparing for ETEA teaching tests with the HMT app: lessons, maths step by step, past papers and a timed test for PST, CT, TT, AT, PET and DM.",
    chapters: [[0, "Introduction"], [23, "9 posts in one app"], [40, "Lessons and Urdu explanations"], [61, "Maths step by step"], [71, "Past papers and questions"], [90, "Full test and notebook"], [105, "Works offline"], [112, "Free trial and price"], [133, "Download link"]],
    note: "The video shows version 3.0. The app has grown since then: it now has 69 past papers, 113 lessons, SST-IT and Computer Operator, and questions from school books. The price is now Rs 1,000 for one phone, not Rs 1,500 as said in the video.",
  },
  {
    slug: "school-books-mcqs",
    id: "9LrscF88P2I",
    cover: "/test-prep/video-school-books.jpg",
    date: "2026-12-30",
    seconds: 213,
    here: "School books video",
    title: "ETEA MCQs from School Books, Class 1 to 12: Urdu Video | HMT",
    h1: "ETEA preparation from school books, with solved MCQs in Urdu",
    description: "A 3.5 minute video in Urdu: how to practise MCQs from class 1 to 12 school books for ETEA tests, with science, history and geography questions solved and one left for you.",
    chapters: [[0, "Introduction"], [26, "86 books in one app"], [42, "How to use the Books tab"], [53, "Question 1: Science"], [72, "Question 2: History"], [94, "Question 3: Geography"], [113, "Reasons in Urdu, mistakes, full book test"], [134, "69 past papers"], [164, "Question 4: answer in the comments"], [184, "App link and WhatsApp channel"]],
    questions: [
      ["Which part of the brain controls breathing and heartbeat?", "Medulla oblongata", "It runs the work of the body that goes on by itself, even in sleep. Class 8 Science."],
      ["By which amendment was NWFP renamed Khyber Pakhtunkhwa?", "18th Amendment", "It was passed in 2010. The 25th Amendment is a different one: it merged FATA into the province. Class 8 History."],
      ["Which canal joins the Red Sea with the Mediterranean Sea?", "Suez Canal", "It is in Egypt. The Panama Canal joins the Atlantic with the Pacific. Class 8 Geography."],
      ["Which battle of 1764 made the British masters of Bengal: Plassey, Panipat, Buxar or Tarain?", null, "This one is for you. Write your answer in the comments on YouTube."],
    ],
  },
].map((v) => ({ ...v, transcript: transcripts[v.slug] }));
