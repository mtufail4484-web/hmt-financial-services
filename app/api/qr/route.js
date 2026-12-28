import { NextResponse } from "next/server";
import QRCode from "qrcode";

// Made here, not by an outside service: the admin's 2FA setup code is drawn with it too.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const data = searchParams.get("data") || "https://www.hmtfinancialservices.com/portal";
  const width = Math.min(1000, Math.max(80, Number.parseInt(searchParams.get("size"), 10) || 220));

  try {
    const image = await QRCode.toBuffer(data, { width, margin: 1, errorCorrectionLevel: "M" });
    return new NextResponse(image, {
      headers: { "Content-Type": "image/png", "Cache-Control": "private, max-age=3600" },
    });
  } catch (err) {
    console.error("QR generation failed:", err);
    return NextResponse.json({ error: "QR generation failed" }, { status: 400 });
  }
}
