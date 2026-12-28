import { NextResponse } from "next/server";
import { getDailyQuiz } from "../../../lib/dailyQuiz";

export function GET(request) {
  const date = new URL(request.url).searchParams.get("date") || new Date().toISOString().split("T")[0];
  const quiz = getDailyQuiz(date);
  if (!quiz) return NextResponse.json({ error: "Use a date like 2026-12-28" }, { status: 400 });

  return NextResponse.json(quiz, { headers: { "Cache-Control": "public, max-age=3600" } });
}
