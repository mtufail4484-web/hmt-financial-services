import { NextResponse, after } from "next/server";
import { APPS, addDownload } from "../../../../lib/appDownloads";

export const dynamic = "force-dynamic";

const BOT = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|preview|curl|wget|python/i;

// /x/App.apk comes here first (next.config.mjs), is counted, and goes on to /x/App.apk?dl=1,
// which is the file itself. The download never waits for the count or fails because of it.
function send(request, app, counted) {
  if (counted) after(() => addDownload(app.key).catch((error) => console.error("Download not counted:", app.key, error.message)));
  return new NextResponse(null, { status: 307, headers: { Location: `${app.file}?dl=1`, "Cache-Control": "no-store" } });
}

const find = async (params) => {
  const { app: key } = await params;
  return APPS.find((app) => app.key === key);
};

export async function GET(request, { params }) {
  const app = await find(params);
  if (!app) return new NextResponse("Not found", { status: 404 });
  return send(request, app, !BOT.test(request.headers.get("user-agent") || "bot"));
}

export async function HEAD(request, { params }) {
  const app = await find(params);
  if (!app) return new NextResponse(null, { status: 404 });
  return send(request, app, false);
}
