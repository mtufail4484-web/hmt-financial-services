import { trialStart } from "../../../lib/testPrepTrial";

export const dynamic = "force-dynamic";

// The HMT Test Preparation app asks here once, when it is first opened. See lib/testPrepTrial.js.
export async function POST(request) {
  const headers = { "Cache-Control": "no-store" };
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "Bad request" }, { status: 400, headers }); }
  try {
    const start = await trialStart(body?.id, Number(body?.used ?? 0));
    if (start == null) return Response.json({ error: "Bad request" }, { status: 400, headers });
    return Response.json({ start, now: Date.now() }, { headers });
  } catch (error) {
    console.error("Free days not read:", error.message);
    return Response.json({ error: "Try again later" }, { status: 503, headers });
  }
}
