// Temporary: measures Urdu OCR on six fixed sample pictures. It accepts no uploads. To be removed after the test.
import { NextResponse } from "next/server";
import { readPicture } from "../../../lib/ocr";
export const maxDuration = 60;
const TRUTH = [
 "تعلیم ہر انسان کا بنیادی حق ہے اور کوئی بھی قوم علم کے بغیر ترقی نہیں کر سکتی۔ ہمارے گاؤں میں ایک چھوٹا سا سکول ہے جہاں صبح سویرے بچے خوشی خوشی پڑھنے آتے ہیں۔ استاد محترم انہیں محنت، سچائی اور وقت کی پابندی کا درس دیتے ہیں۔",
 "گزارش ہے کہ میں آپ کے ادارے میں جماعت ہشتم کا طالب علم ہوں۔ کل رات سے مجھے شدید بخار ہے جس کی وجہ سے میں سکول حاضر نہیں ہو سکتا۔ مہربانی فرما کر مجھے دو دن کی رخصت عنایت فرمائی جائے۔ آپ کی عین نوازش ہو گی۔",
 "لاہور پاکستان کا ایک قدیم اور تاریخی شہر ہے۔ یہاں کی بادشاہی مسجد، شالامار باغ اور شاہی قلعہ دیکھنے کے لیے دور دور سے لوگ آتے ہیں۔ سردیوں کی شام میں پرانے بازاروں کی رونق دیکھنے والی ہوتی ہے۔",
 "سوال نمبر 1: درست جواب کا انتخاب کریں۔ (10 نمبر)\nپاکستان کا قومی کھیل کون سا ہے؟\nپانی کا کیمیائی فارمولا H2O ہے۔\nComputer کے چار اہم حصوں کے نام لکھیں۔\nسوال نمبر 2: مندرجہ ذیل الفاظ کو جملوں میں استعمال کریں۔ (15 نمبر)\nمحنت، دیانت، ہمسایہ، صداقت",
 "بارش کی پہلی بوند گری تو مٹی کی خوشبو چاروں طرف پھیل گئی۔ دادی اماں نے برآمدے میں چارپائی بچھائی اور بچوں کو پرانے زمانے کی کہانی سنانے لگیں۔ باہر درختوں کے پتے دھل کر چمک رہے تھے اور دور کہیں سے کوئل کی آواز آ رہی تھی۔",
 "محترم والدین! آپ کو اطلاع دی جاتی ہے کہ سکول کا سالانہ جلسہ 15 مارچ بروز پیر صبح 9 بجے منعقد ہو گا۔ براہ کرم اپنے بچوں کے ساتھ وقت پر تشریف لائیں۔ داخلہ صرف دعوتی کارڈ پر ہو گا۔"
];
const done = new Map();
const norm = (s) => s.replace(/[\u200b-\u200f\u064b-\u0652\u0670]/g, "").replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/ه/g, "ہ").replace(/\s+/g, " ").trim();
function dist(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) c.push(Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)));
    p = c;
  }
  return p[b.length];
}
export async function GET(req) {
  const url = new URL(req.url);
  const id = url.searchParams.get("i") || "";
  if (!/^[p][1-5]$/.test(id)) return NextResponse.json({ error: "no" }, { status: 404 });
  if (done.has(id)) return NextResponse.json(done.get(id));
  const data = Buffer.from(await (await fetch(`${url.origin}/ocr-test/${id}.jpg`)).arrayBuffer()).toString("base64");
  const t0 = Date.now();
  const r = await readPicture(data);
  const a = norm(TRUTH[+id[1]]), b = norm(r.text || "");
  const out = { id, model: r.model, error: r.error, ms: Date.now() - t0, charErr: +(dist(a, b) / a.length).toFixed(3), wordErr: +(dist(a.split(" "), b.split(" ")) / a.split(" ").length).toFixed(3), text: r.text };
  if (r.text) done.set(id, out);
  return NextResponse.json(out);
}
