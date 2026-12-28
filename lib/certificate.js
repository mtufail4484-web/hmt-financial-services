// Draws the course certificate on a canvas (A4, sideways, 210 dots per inch) and
// turns it into a PNG or a one-page PDF.
export const CERTIFICATE_WIDTH = 2480;
export const CERTIFICATE_HEIGHT = 1754;

const NAVY = "#0b2347";
const GOLD = "#b8862b";
const INK = "#33435c";
const PAPER = "#fffdf8";
const CENTER = CERTIFICATE_WIDTH / 2;

const loadImage = (src) =>
  new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });

// Only the first family is loaded: the rest are fallbacks that may not exist on this
// device. A font that fails to load must not stop the certificate.
const loadFont = (style, families, text) =>
  document.fonts.load(`${style} ${families.split(",")[0]}`, text).catch((err) => console.warn("Certificate font did not load:", err));

/** Text that gets smaller until it fits. Returns the size used. */
function fitText(ctx, text, x, y, { family, size, minSize = 24, weight = 400, style = "normal", color = INK, align = "center", maxWidth = 1900, spacing = 0 }) {
  let current = size;
  ctx.textAlign = align;
  ctx.fillStyle = color;
  ctx.letterSpacing = `${spacing}px`;
  do {
    ctx.font = `${style} ${weight} ${current}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    current -= 2;
  } while (current > minSize);
  ctx.fillText(text, x + (align === "center" ? spacing / 2 : 0), y, maxWidth);
  ctx.letterSpacing = "0px";
  return current;
}

function drawFrame(ctx) {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, CERTIFICATE_WIDTH, CERTIFICATE_HEIGHT);

  ctx.fillStyle = NAVY;
  ctx.fillRect(0, 0, CERTIFICATE_WIDTH, 44);
  ctx.fillRect(0, CERTIFICATE_HEIGHT - 44, CERTIFICATE_WIDTH, 44);
  ctx.fillRect(0, 0, 44, CERTIFICATE_HEIGHT);
  ctx.fillRect(CERTIFICATE_WIDTH - 44, 0, 44, CERTIFICATE_HEIGHT);

  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 8;
  ctx.strokeRect(64, 64, CERTIFICATE_WIDTH - 128, CERTIFICATE_HEIGHT - 128);

  // A thin inner line that turns inward at each corner
  const left = 92;
  const right = CERTIFICATE_WIDTH - left;
  const top = 92;
  const bottom = CERTIFICATE_HEIGHT - top;
  const notch = 70;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(left + notch, top);
  ctx.lineTo(right - notch, top);
  ctx.arc(right, top, notch, Math.PI, Math.PI / 2, true);
  ctx.lineTo(right, bottom - notch);
  ctx.arc(right, bottom, notch, -Math.PI / 2, Math.PI, true);
  ctx.lineTo(left + notch, bottom);
  ctx.arc(left, bottom, notch, 0, -Math.PI / 2, true);
  ctx.lineTo(left, top + notch);
  ctx.arc(left, top, notch, Math.PI / 2, 0, true);
  ctx.stroke();
}

function drawDivider(ctx, y, halfWidth) {
  ctx.fillStyle = GOLD;
  ctx.fillRect(CENTER - halfWidth, y - 1.5, halfWidth - 26, 3);
  ctx.fillRect(CENTER + 26, y - 1.5, halfWidth - 26, 3);
  ctx.save();
  ctx.translate(CENTER, y);
  ctx.rotate(Math.PI / 4);
  ctx.fillRect(-9, -9, 18, 18);
  ctx.restore();
}

// The founder's drawn signature, the same one the portal has used before (140 by 80 units).
const SIGNATURE = [
  "M 28 32 C 26 22, 42 16, 52 24 C 60 30, 48 42, 38 48 C 30 54, 38 60, 48 58 C 58 56, 64 48, 70 38",
  "M 68 40 C 72 34, 76 34, 78 40 C 80 44, 76 52, 82 52 C 88 52, 92 18, 92 10 C 92 2, 96 6, 94 22 C 92 32, 88 64, 94 66 C 96 66, 98 62, 100 58",
  "M 102 46 C 98 48, 100 52, 104 52 C 108 52, 110 48, 110 44 L 110 52 C 112 52, 116 48, 116 38 C 116 28, 120 34, 118 46 C 117 50, 119 52, 122 51 C 124 50, 128 44, 130 46",
];

function drawSignature(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = "#1c3f94";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  SIGNATURE.forEach((path) => ctx.stroke(new Path2D(path)));
  ctx.restore();
}

const formatDate = (value) => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime())
    ? date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Karachi" })
    : "";
};

/**
 * student: name, fatherName, rollNo, certificateId, certificateIssuedAt
 * fonts: { title, name, text } font families that the page has loaded
 */
export async function drawCertificate(canvas, student, { fonts, logoSrc, verifyUrl }) {
  const name = (student.name || "Student").trim();
  const [logo, qr] = await Promise.all([
    loadImage(logoSrc),
    loadImage(`/api/qr?size=420&data=${encodeURIComponent(verifyUrl)}`),
    loadFont("700 60px", fonts.title),
    loadFont("italic 700 60px", fonts.name, name),
    loadFont("500 40px", fonts.text),
    loadFont("700 40px", fonts.text),
  ]);

  canvas.width = CERTIFICATE_WIDTH;
  canvas.height = CERTIFICATE_HEIGHT;
  const ctx = canvas.getContext("2d");
  drawFrame(ctx);

  if (logo) ctx.drawImage(logo, CENTER - 105, 128, 210, 210);
  fitText(ctx, "HMT SUCCESS ACADEMY", CENTER, 400, { family: fonts.text, size: 38, weight: 700, color: GOLD, spacing: 12 });
  fitText(ctx, "Certificate of Completion", CENTER, 528, { family: fonts.title, size: 116, weight: 700, color: NAVY });
  drawDivider(ctx, 588, 420);

  fitText(ctx, "This certificate is proudly presented to", CENTER, 676, { family: fonts.text, size: 38, weight: 500 });
  fitText(ctx, name, CENTER, 830, { family: fonts.name, size: 138, minSize: 60, weight: 700, style: "italic", color: NAVY, maxWidth: 1900 });
  ctx.fillStyle = GOLD;
  ctx.fillRect(CENTER - 620, 878, 1240, 3);

  const father = (student.fatherName || "").trim();
  const rollLine = `Roll No. ${student.rollNo || ""}`;
  fitText(ctx, father ? `Father's name: ${father}   |   ${rollLine}` : rollLine, CENTER, 940, { family: fonts.text, size: 34, weight: 500 });

  fitText(ctx, "for successfully completing the", CENTER, 1034, { family: fonts.text, size: 38, weight: 500 });
  fitText(ctx, "Free Computer Course 2026", CENTER, 1120, { family: fonts.title, size: 74, weight: 700, color: NAVY });
  fitText(ctx, "MS Word   •   MS Excel   •   MS PowerPoint   •   Practical projects", CENTER, 1186, { family: fonts.text, size: 36, weight: 700, color: GOLD });

  // Bottom row: date, QR code, signature
  const lineY = 1488;
  const leftX = 560;
  const rightX = CERTIFICATE_WIDTH - leftX;
  ctx.fillStyle = INK;
  ctx.fillRect(leftX - 260, lineY, 520, 3);
  ctx.fillRect(rightX - 260, lineY, 520, 3);
  fitText(ctx, formatDate(student.certificateIssuedAt), leftX, lineY - 26, { family: fonts.text, size: 42, weight: 700, color: NAVY, maxWidth: 500 });
  fitText(ctx, "Date of issue", leftX, lineY + 48, { family: fonts.text, size: 32, weight: 500 });

  drawSignature(ctx, rightX - 206, lineY - 190, 2.7);
  fitText(ctx, "Muhammad Tufail", rightX, lineY + 48, { family: fonts.text, size: 36, weight: 700, color: NAVY, maxWidth: 500 });
  fitText(ctx, "Founder and Director", rightX, lineY + 92, { family: fonts.text, size: 30, weight: 500, maxWidth: 500 });

  if (qr) {
    const size = 236;
    ctx.drawImage(qr, CENTER - size / 2, 1258, size, size);
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    ctx.strokeRect(CENTER - size / 2 - 8, 1250, size + 16, size + 16);
  }
  fitText(ctx, student.certificateId, CENTER, 1558, { family: fonts.text, size: 32, weight: 700, color: NAVY, maxWidth: 760 });
  fitText(ctx, "Scan the code or check this number at www.hmtfinancialservices.com/verify", CENTER, 1608, { family: fonts.text, size: 27, weight: 500, maxWidth: 1300 });
}

export const canvasToBlob = (canvas, type, quality) =>
  new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Could not make the file"))), type, quality));

/** A one-page A4 PDF that holds the certificate as a picture. */
export async function canvasToPdf(canvas) {
  const image = new Uint8Array(await (await canvasToBlob(canvas, "image/jpeg", 0.94)).arrayBuffer());
  const page = "q 841.89 0 0 595.28 0 0 cm /Im0 Do Q";
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 841.89 595.28] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>",
    `<< /Length ${page.length} >>\nstream\n${page}\nendstream`,
    [`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.length} >>\nstream\n`, image, "\nendstream"],
  ];

  const encoder = new TextEncoder();
  const parts = [];
  let length = 0;
  const add = (part) => {
    const bytes = typeof part === "string" ? encoder.encode(part) : part;
    parts.push(bytes);
    length += bytes.length;
  };

  add("%PDF-1.4\n");
  const offsets = objects.map((object, index) => {
    const offset = length;
    add(`${index + 1} 0 obj\n`);
    [object].flat().forEach(add);
    add("\nendobj\n");
    return offset;
  });
  const xref = length;
  add(`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`);
  offsets.forEach((offset) => add(`${String(offset).padStart(10, "0")} 00000 n \n`));
  add(`trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts, { type: "application/pdf" });
}
