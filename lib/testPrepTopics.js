import data from "./testPrepTopics.json";
import { POST_PAGES } from "./testPrepPages";

// One study page for each subject, e.g. /test-prep/pedagogy-mcqs. The questions and the
// topic counts come from the app's past papers (testPrepTopics.json). The notes are ours.
// notes: { h, p?, rows?: [[left, right]], head?: [left, right], list? }
const pages = [
  {
    key: "pedagogy", slug: "pedagogy-mcqs", name: "Pedagogy", subjects: ["Pedagogy"],
    title: "ETEA Pedagogy MCQs with Answers and Notes | HMT",
    h1: "Pedagogy MCQs for ETEA teaching tests",
    description: "Pedagogy notes and 25 solved MCQs from real ETEA tests: teaching methods, Bloom's taxonomy, assessment, curriculum and philosophy of education, with reasons in Urdu.",
    lead: "Pedagogy is worth 10 marks in every ETEA teaching test, whatever the post. The questions repeat the same ideas in new words, so a short list of names and differences goes a long way.",
    notes: [
      { h: "Teaching methods and who gave them", p: "Many questions ask only for the name behind a method.", head: ["Method", "Linked with"], rows: [["Project method", "Kilpatrick"], ["Heuristic or discovery method", "Armstrong"], ["Question and answer (Socratic) method", "Socrates"], ["Kindergarten, learning through play", "Froebel"], ["Learning by doing", "John Dewey"], ["Formal steps of a lesson", "Herbart"]] },
      { h: "Inductive and deductive", p: "Inductive teaching goes from examples to the rule: show ten words with \"-ed\", then let children find the rule for the past tense. Deductive teaching gives the rule first and then examples. If the question starts with the rule, the answer is deductive." },
      { h: "Bloom's taxonomy, old and new", p: "The old list from 1956 is knowledge, comprehension, application, analysis, synthesis, evaluation. The revised list from 2001 is remember, understand, apply, analyse, evaluate, create. So the highest level is evaluation in the old list and create in the new one. Read which list the question means.", list: ["Cognitive domain: the head, thinking", "Affective domain: the heart, feelings and values", "Psychomotor domain: the hand, skills such as writing and drawing"] },
      { h: "Four kinds of assessment", head: ["Kind", "When and why"], rows: [["Placement", "Before teaching, to see what the student already knows"], ["Formative", "During teaching, to improve it"], ["Diagnostic", "When a student keeps failing, to find the cause"], ["Summative", "At the end, to give marks or a grade"]] },
      { h: "Validity and reliability", p: "A valid test measures what it should measure. A reliable test gives nearly the same result when it is repeated. A weighing scale that always shows 2 kg too much is reliable but not valid." },
      { h: "Curriculum and syllabus", p: "A syllabus is the list of topics in one subject. A curriculum is the whole planned experience of the school. The word comes from the Latin currere, to run. Tyler's model begins with objectives, and Taba's seven steps begin with finding the needs of the learners." },
      { h: "Philosophies of education", head: ["Philosophy", "Main idea and names"], rows: [["Idealism", "Ideas are the real thing. Plato"], ["Realism", "The world is real as we see it. Aristotle"], ["Pragmatism", "What works is true, learn by doing. Peirce, James, Dewey"], ["Naturalism", "Let the child grow freely. Rousseau and his book Emile"]] },
      { h: "Dates in the history of education", head: ["Year", "Event"], rows: [["1835", "Macaulay's Minute"], ["1854", "Wood's Despatch"], ["1882", "Hunter Commission"], ["1904", "Indian Universities Act, in the time of Lord Curzon"]] },
    ],
  },
  {
    key: "psych", slug: "educational-psychology-mcqs", name: "Educational psychology", subjects: ["Pedagogy"],
    title: "Educational Psychology MCQs for ETEA Tests | HMT",
    h1: "Educational psychology MCQs for ETEA teaching tests",
    description: "Educational psychology notes and 23 solved MCQs from real ETEA tests: Piaget, Erikson, Pavlov, Thorndike, Skinner, Maslow and Freud, with reasons in Urdu.",
    lead: "ETEA counts educational psychology inside the 10 marks for pedagogy. Most questions ask you to match a person with an idea, or a stage with an age.",
    notes: [
      { h: "Piaget's four stages", head: ["Stage and age", "What the child can do"], rows: [["Sensorimotor, 0 to 2", "Learns by touching and seeing"], ["Preoperational, 2 to 7", "Uses words and pretend play, sees things only from their own side"], ["Concrete operational, 7 to 11", "Reasons about real things"], ["Formal operational, 11 and above", "Thinks about ideas and what might be"]] },
      { h: "Erikson's eight stages", p: "Erikson wrote about relationships with other people, not about thinking. Each stage is a choice between two sides.", head: ["Age", "Stage"], rows: [["First year or so", "Trust versus mistrust"], ["1 to 3", "Autonomy versus shame and doubt"], ["3 to 6", "Initiative versus guilt"], ["6 to 12", "Industry versus inferiority"], ["Teenage years", "Identity versus role confusion"], ["Young adult", "Intimacy versus isolation"], ["Middle age", "Generativity versus stagnation"], ["Old age", "Integrity versus despair"]] },
      { h: "How learning happens: who used which animal", head: ["Person", "Theory and experiment"], rows: [["Pavlov", "Classical conditioning, a dog and a bell"], ["Thorndike", "Trial and error, a cat in a puzzle box"], ["Skinner", "Operant conditioning, a rat or pigeon and a reward"], ["Kohler", "Insight, a chimpanzee reaching for bananas"], ["Bandura", "Observational learning, children who watched adults hit a doll"]] },
      { h: "Thorndike's three laws", list: ["Law of readiness: a child learns when ready to learn", "Law of exercise: practice makes the link stronger, and leaving it makes it weaker (use and disuse)", "Law of effect: what brings a pleasant result is repeated"] },
      { h: "Maslow's ladder of needs", p: "From the bottom: body needs such as food and sleep, safety, love and belonging, esteem, self-actualization. A hungry child cannot attend to a lesson, because the lower need comes first." },
      { h: "Freud's id, ego and superego", p: "The id wants pleasure now. The ego looks at reality. The superego speaks for what is right. Match them with the pleasure, reality and moral principles." },
      { h: "Growth, maturation and IQ", p: "Growth is a change in size, development is a change in ability, and maturation comes with age without teaching. The older formula for IQ is mental age divided by real age, times 100. A child of 10 with a mental age of 12 has an IQ of 12 ÷ 10 × 100 = 120." },
    ],
  },
  {
    key: "english", slug: "english-grammar-mcqs", name: "English grammar", subjects: ["English"],
    title: "English Grammar MCQs for ETEA PST, CT Tests | HMT",
    h1: "English grammar MCQs for ETEA teaching tests",
    description: "English grammar rules and 25 solved MCQs from real ETEA tests: active and passive voice, narration, articles, prepositions, pronouns and tenses, with reasons in Urdu.",
    lead: "English carries 20 to 25 marks in ETEA teaching tests. Voice, narration, joining words and verb forms make up a large part of the grammar questions, and they follow rules you can learn.",
    notes: [
      { h: "Active to passive voice", p: "Move the object to the front, then use the right form of \"be\" with the third form of the verb. The tense never changes.", head: ["Active", "Passive"], rows: [["He writes a letter.", "A letter is written by him."], ["He is writing a letter.", "A letter is being written by him."], ["He has written a letter.", "A letter has been written by him."], ["He wrote a letter.", "A letter was written by him."], ["He will write a letter.", "A letter will be written by him."]] },
      { h: "Direct to indirect narration", p: "When the reporting verb is in the past (he said), the tense inside moves one step back.", head: ["Direct", "Indirect"], rows: [["am, is, are", "was, were"], ["has, have", "had"], ["will, can, may", "would, could, might"], ["now, today, tomorrow", "then, that day, the next day"], ["this, here", "that, there"]] },
      { h: "Three things that do not go back", list: ["Universal truths: He said that the sun rises in the east.", "Sentences whose reporting verb is in the present: He says that he is tired.", "Questions lose the question order: He asked where I lived, not where did I live."] },
      { h: "A, an and the", p: "Choose \"a\" or \"an\" by sound, not by spelling: an hour, an MA, a university, a one-day match. Use \"the\" for rivers, seas, mountain ranges, holy books and the superlative: the Indus, the best." },
      { h: "Since and for", p: "\"Since\" takes a point in time and \"for\" takes a length of time: since Monday, for three days." },
      { h: "Subject and verb agree", list: ["Each, every, either, neither and one of take a singular verb: One of the boys is absent.", "With \"or\" and \"nor\", the verb follows the nearer subject: Neither he nor his friends were there.", "\"As well as\" does not change the subject: Ali, as well as his brothers, is here."] },
      { h: "Fixed prepositions that come up often", list: ["afraid of, fond of, proud of", "good at, bad at, angry at a thing, angry with a person", "depend on, insist on, congratulate on", "married to, similar to, prefer tea to coffee"] },
      { h: "Order of adjectives", p: "Opinion, size, age, shape, colour, origin, material: a beautiful small old round brown Swati wooden box. You will rarely need more than three, and size before age before colour solves most questions." },
    ],
  },
  {
    key: "maths", slug: "mathematics-mcqs", name: "Mathematics", subjects: ["Mathematics"],
    title: "Mathematics MCQs for ETEA PST, CT Tests, Solved | HMT",
    h1: "Mathematics MCQs for ETEA teaching tests",
    description: "Mathematics formulas with worked examples and 26 solved MCQs from real ETEA tests: percent, profit, LCM and HCF, algebra, geometry and sets, with steps in Urdu.",
    lead: "Mathematics is worth 25 marks in PST and CT, 20 in PET, DM and CT-IT, and 10 in TT, AT and Qari. Almost all questions are from classes 6 to 10, and four topics make up nine out of ten of them.",
    notes: [
      { h: "Percent and profit", list: ["Percent of a number: 12% of 625 = 625 × 12 ÷ 100 = 75", "Profit percent is taken on the cost price: buy for 950, sell for 1,100, profit 150, so 150 ÷ 950 × 100 = 15.8%", "Up 10% and then down 10% is not the same: 100 becomes 110, then 99"] },
      { h: "LCM and HCF", p: "For two numbers, LCM × HCF = first number × second number. If the LCM is 456, the HCF is 6 and one number is 24, the other is 456 × 6 ÷ 24 = 114." },
      { h: "Ratio", p: "Add the parts first. To share Rs 5,376 in the ratio 8 : 7 : 6, there are 21 parts, so one part is 256 and the shares are 2,048, 1,792 and 1,536." },
      { h: "Algebra formulas worth knowing by heart", list: ["(a + b)² = a² + 2ab + b²", "(a − b)² = a² − 2ab + b²", "a² − b² = (a + b)(a − b)", "a³ + b³ = (a + b)³ − 3ab(a + b)", "Example: a + b = 4 and ab = 3, so a³ + b³ = 64 − 36 = 28"] },
      { h: "Powers", head: ["Rule", "Example"], rows: [["aᵐ × aⁿ = aᵐ⁺ⁿ", "2³ × 2² = 2⁵ = 32"], ["aᵐ ÷ aⁿ = aᵐ⁻ⁿ", "5⁴ ÷ 5² = 25"], ["a⁰ = 1", "7⁰ = 1"], ["a⁻ⁿ = 1/aⁿ", "2⁻³ = 1/8"]] },
      { h: "Area, volume and angles", head: ["Shape", "Formula"], rows: [["Triangle, area", "½ × base × height"], ["Circle, area and circumference", "πr² and 2πr"], ["Cylinder, volume", "πr²h"], ["Sphere, surface and volume", "4πr² and (4/3)πr³"], ["Polygon with n sides, sum of inside angles", "(n − 2) × 180°"]] },
      { h: "Sets", p: "A set with n members has 2ⁿ subsets and 2ⁿ − 1 proper subsets. For three members that is 8 and 7." },
      { h: "Average", p: "Average = sum ÷ how many. For numbers with equal gaps, the average is the middle one: for the odd numbers from 21 to 33 it is 27." },
      { h: "Without a calculator", p: "Put the options into the question instead of solving it. If the question asks for two numbers with a sum of 10 and a product of 21, testing 3 and 7 is faster than a quadratic equation. Leave a long question for the end: it carries the same one mark." },
    ],
  },
  {
    key: "gk", slug: "general-knowledge-pakistan-studies-mcqs", name: "General knowledge and Pakistan studies", subjects: ["Social Studies", "General Knowledge"],
    title: "General Knowledge and Pakistan Studies MCQs, ETEA | HMT",
    h1: "General knowledge and Pakistan studies MCQs for ETEA tests",
    description: "Pakistan studies dates, geography notes and 26 solved MCQs from real ETEA teaching tests: freedom movement, constitutions, rivers and peaks, with reasons in Urdu.",
    lead: "ETEA gives 10 marks to general knowledge, which it describes as Pakistan studies and Islamiat. Most posts also have 10 marks for social studies. The largest group of questions here is about Pakistan after 1947.",
    notes: [
      { h: "The road to Pakistan, year by year", head: ["Year", "Event"], rows: [["1857", "War of Independence, begins at Meerut"], ["1867", "Urdu and Hindi controversy in Banaras"], ["1885", "Indian National Congress founded"], ["1905", "Partition of Bengal, cancelled in 1911"], ["1906", "Simla Deputation (October) and the All India Muslim League (December, Dhaka)"], ["1916", "Lucknow Pact"], ["1919", "Jallianwala Bagh, Amritsar"], ["1929", "Fourteen Points of Quaid-e-Azam"], ["1930", "Allama Iqbal's address at Allahabad"], ["1933", "Chaudhry Rahmat Ali uses the name Pakstan"], ["1940", "Lahore Resolution, 23 March"], ["1947", "Pakistan, 14 August"]] },
      { h: "Pakistan after 1947", head: ["Year", "Event"], rows: [["1947", "Member of the United Nations, 30 September. Afghanistan voted against"], ["1949", "Objectives Resolution, 12 March"], ["1956", "First constitution, 23 March"], ["1960", "Indus Waters Treaty with India, with help from the World Bank"], ["1962", "Second constitution, Ayub Khan"], ["1971", "East Pakistan becomes Bangladesh"], ["1972", "Simla Agreement"], ["1973", "Present constitution, 14 August, 280 articles"], ["1998", "Nuclear tests, 28 May"]] },
      { h: "Mountains and their peaks", p: "The usual trap is to give K2 as the highest peak of the Himalayas.", head: ["Range", "Highest peak in Pakistan"], rows: [["Karakoram", "K2, 8,611 m"], ["Himalaya", "Nanga Parbat, 8,126 m"], ["Hindu Kush", "Tirich Mir, 7,708 m"]] },
      { h: "Crops", p: "Kharif crops grow in summer: cotton, rice, sugar cane, maize. Rabi crops grow in winter: wheat, barley, gram." },
      { h: "Organizations", list: ["OIC: first summit in Rabat, Morocco, September 1969", "RCD of Pakistan, Iran and Turkey, 1964, became ECO in 1985", "SAARC: founded in Dhaka, December 1985"] },
      { h: "State and government", p: "A state has four elements: population, territory, government and sovereignty. The legislature makes laws, the executive carries them out and the judiciary explains them." },
      { h: "Questions about who holds an office now", p: "Presidents, ministers and record holders change, and an old solved paper keeps the old answer. Check such answers in the news in the week before your test. We left these questions out below for that reason." },
    ],
  },
];

export const TOPIC_PAGES = pages.map((p) => ({ ...p, ...data.topics[p.key] }));
export const MOST_ASKED = data.mostAsked;

// marks of this subject in a post's test, 0 when it is not in the test
export const topicFor = (topic, post) => post.subjects.filter((s) => topic.subjects.includes(s.name)).reduce((sum, s) => sum + s.marks, 0);
export const postsWith = (topic) => POST_PAGES.map((post) => ({ post, marks: topicFor(topic, post) })).filter((x) => x.marks);
