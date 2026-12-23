import { NextResponse } from "next/server";
import { readPicture } from "../../../lib/ocr";

export const maxDuration = 60;

// The Android app, the single-file computer version (its origin is "null") and this website.
const ORIGINS = ["https://appassets.androidplatform.net", "null", "https://www.hmtfinancialservices.com", "https://hmtfinancialservices.com"];
const cors = (req) => {
  const o = req.headers.get("origin");
  return ORIGINS.includes(o) ? { "Access-Control-Allow-Origin": o, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400", Vary: "Origin" } : { Vary: "Origin" };
};

// Pictures per connection per day. Kept per server instance, so it is a brake and not an exact count.
const PER_DAY = 60;
const PER_MINUTE = 8;
const seen = new Map();
function overLimit(ip) {
  const now = Date.now();
  if (seen.size > 5000) seen.clear();
  const list = (seen.get(ip) || []).filter((t) => now - t < 86400000);
  if (list.length >= PER_DAY) return "day";
  if (list.filter((t) => now - t < 60000).length >= PER_MINUTE) return "minute";
  list.push(now);
  seen.set(ip, list);
  return null;
}

export function OPTIONS(req) {
  return new Response(null, { status: 204, headers: cors(req) });
}

export async function POST(req) {
  const headers = cors(req);
  const reply = (body, status = 200) => NextResponse.json(body, { status, headers });
  if (!headers["Access-Control-Allow-Origin"]) return reply({ error: "origin" }, 403);
  let image;
  try {
    image = (await req.json()).image;
  } catch {
    return reply({ error: "bad" }, 400);
  }
  // JPEG only, up to about 3 MB
  if (typeof image !== "string" || !image.startsWith("/9j/") || image.length > 4200000 || !/^[A-Za-z0-9+/]+=*$/.test(image)) return reply({ error: "bad" }, 400);
  const limit = overLimit((req.headers.get("x-forwarded-for") || "local").split(",")[0].trim());
  if (limit) return reply({ error: limit }, 429);
  const out = await readPicture(image); // the picture is not stored
  return out.text ? reply({ text: out.text, cut: out.cut }) : reply({ error: out.error }, out.error === "empty" ? 422 : 503);
}
