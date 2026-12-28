import { NextResponse } from "next/server";
import { SYSTEM_PROMPT, builtInReply, languageOf } from "../../../lib/assistant";
import { answerNote, guidePrompt, wrongScript } from "../../../lib/appGuides";

// The key is read only from the server's environment (Vercel > Settings > Environment Variables).
// Never write it in this file: the repository is public.
// The light model answers in about a second; the larger one is the reserve.
const MODELS = ["gemini-flash-lite-latest", "gemini-flash-latest"];
const MAX_CHARS = 1500;
const MAX_TURNS = 12;

// A simple brake against misuse. It is kept per server instance, so it limits, not guarantees.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 30;
const seen = new Map();
function overLimit(ip) {
  const now = Date.now();
  if (seen.size > 5000) seen.clear();
  const list = (seen.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  seen.set(ip, list);
  return list.length > MAX_PER_WINDOW;
}

async function askGemini(key, system, contents) {
  for (const model of MODELS) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents,
          generationConfig: { temperature: 0.5, maxOutputTokens: 2048 },
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) {
        const detail = await res.json().catch(() => null);
        console.error(`Gemini ${model} refused: ${res.status} ${detail?.error?.status || ""}`);
        continue;
      }
      const data = await res.json();
      const text = (data.candidates?.[0]?.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join("").trim();
      if (text) return text;
      console.error(`Gemini ${model} gave no text: ${data.candidates?.[0]?.finishReason || data.promptFeedback?.blockReason || "unknown"}`);
    } catch (e) {
      console.error(`Gemini ${model} failed: ${e.name}`);
    }
  }
  return null;
}

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  const history = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => m && typeof m.content === "string" && m.content.trim())
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role === "user" ? "user" : "model", text: m.content.trim().slice(0, MAX_CHARS) }));
  const question = String(body?.userMessage || (history.at(-1)?.role === "user" ? history.at(-1).text : "")).trim().slice(0, MAX_CHARS);
  if (!question) return NextResponse.json({ error: "Message content cannot be empty." }, { status: 400 });
  if (!history.length || history.at(-1).role !== "user") history.push({ role: "user", text: question });
  while (history.length && history[0].role !== "user") history.shift(); // Gemini needs a user turn first

  const asked = history.filter((m) => m.role === "user").map((m) => m.text);
  const page = typeof body?.page === "string" ? body.page.slice(0, 80) : "";

  // A short reply such as "gas khata" says nothing about the language, so then the earlier messages decide.
  const short = question.split(/\s+/).length < 4;
  const lang = [question, ...(short ? asked.slice(0, -1).reverse() : [])].map(languageOf).find((l) => l !== "en") || "en";

  const ip = (req.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
  const key = process.env.GEMINI_API_KEY;
  if (key && !overLimit(ip)) {
    const system = SYSTEM_PROMPT + guidePrompt([...asked].reverse(), page);
    const contents = history.map((m) => ({ role: m.role, parts: [{ text: m.text }] }));
    contents.at(-1).parts[0].text += answerNote(lang);
    let reply = await askGemini(key, system, contents);
    if (reply && wrongScript(reply, lang)) {
      const again = [...contents, { role: "model", parts: [{ text: reply }] }, { role: "user", parts: [{ text: `Write that same answer again.${answerNote(lang)}` }] }];
      reply = (await askGemini(key, system, again)) || reply;
    }
    if (reply) return NextResponse.json({ reply, source: "ai" });
  }
  return NextResponse.json({ reply: builtInReply(question, asked.slice(0, -1), page), source: "guide" });
}
