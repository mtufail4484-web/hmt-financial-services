// Temporary: measures Urdu OCR on six fixed sample pictures. It accepts no uploads. To be removed after the test.
import { NextResponse } from "next/server";
export const maxDuration = 60;
const TRUTH = [
 "تعلیم ہر انسان کا بنیادی حق ہے اور کوئی بھی قوم علم کے بغیر ترقی نہیں کر سکتی۔ ہمارے گاؤں میں ایک چھوٹا سا سکول ہے جہاں صبح سویرے بچے خوشی خوشی پڑھنے آتے ہیں۔ استاد محترم انہیں محنت، سچائی اور وقت کی پابندی کا درس دیتے ہیں۔",
 "گزارش ہے کہ میں آپ کے ادارے میں جماعت ہشتم کا طالب علم ہوں۔ کل رات سے مجھے شدید بخار ہے جس کی وجہ سے میں سکول حاضر نہیں ہو سکتا۔ مہربانی فرما کر مجھے دو دن کی رخصت عنایت فرمائی جائے۔ آپ کی عین نوازش ہو گی۔",
 "لاہور پاکستان کا ایک قدیم اور تاریخی شہر ہے۔ یہاں کی بادشاہی مسجد، شالامار باغ اور شاہی قلعہ دیکھنے کے لیے دور دور سے لوگ آتے ہیں۔ سردیوں کی شام میں پرانے بازاروں کی رونق دیکھنے والی ہوتی ہے۔"
];
const PROMPT = "Transcribe all text in this image exactly as written, in its original script. The text is Urdu, usually in Nastaleeq. Keep line order. Do not translate, correct, explain or add anything. Output only the text.";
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
  if (!/^[cp][0-2]$/.test(id)) return NextResponse.json({ error: "no" }, { status: 404 });
  if (done.has(id)) return NextResponse.json(done.get(id));
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "no key" });
  const data = Buffer.from(await (await fetch(`${url.origin}/ocr-test/${id}.jpg`)).arrayBuffer()).toString("base64");
  const errors = [];
  for (const model of ["gemini-flash-latest", "gemini-flash-lite-latest"]) {
    const t0 = Date.now();
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ inlineData: { mimeType: "image/jpeg", data } }, { text: PROMPT }] }], generationConfig: { temperature: 0, maxOutputTokens: 8192 } }),
      signal: AbortSignal.timeout(28000),
    }).catch((e) => ({ ok: false, status: e.name, json: async () => ({}) }));
    const j = await res.json().catch(() => ({}));
    if (!res.ok) { errors.push(`${model} ${res.status} ${j?.error?.status || ""}`); continue; }
    const text = (j.candidates?.[0]?.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join("");
    const a = norm(TRUTH[+id[1]]), b = norm(text);
    const out = { id, model: j.modelVersion || model, ms: Date.now() - t0, charErr: +(dist(a, b) / a.length).toFixed(3), wordErr: +(dist(a.split(" "), b.split(" ")) / a.split(" ").length).toFixed(3), text, errors };
    done.set(id, out);
    return NextResponse.json(out);
  }
  return NextResponse.json({ id, errors });
}
