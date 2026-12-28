// Draws the course certificate on a canvas (A4, sideways, 210 dots per inch) and
// turns it into a PNG or a one-page PDF.
import { SIGNATURE, SIGNATURE_SIZE } from "./signature";

export const CERTIFICATE_WIDTH = 2480;
export const CERTIFICATE_HEIGHT = 1754;

const NAVY = "#0b2347";
const GOLD = "#b8862b";
const INK = "#33435c";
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

/** Gold that shines along a line, used for borders and ribbons. */
function goldGradient(ctx, x0, y0, x1, y1) {
  const gradient = ctx.createLinearGradient(x0, y0, x1, y1);
  [[0, "#a87522"], [0.22, "#f1d58a"], [0.42, "#c2902f"], [0.62, "#f7e3a4"], [0.82, "#b8862b"], [1, "#e8c670"]].forEach(([stop, color]) => gradient.addColorStop(stop, color));
  return gradient;
}

function polygon(ctx, points) {
  ctx.beginPath();
  points.forEach(([x, y], index) => (index ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
}

/** A faint pattern of eight-pointed stars that fades out from a corner. */
function drawStars(ctx, cornerX, cornerY, reach) {
  const step = 92;
  ctx.save();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  for (let x = Math.floor((cornerX - reach) / step) * step; x <= cornerX + reach; x += step) {
    for (let y = Math.floor((cornerY - reach) / step) * step; y <= cornerY + reach; y += step) {
      const fade = 1 - Math.hypot(x - cornerX, y - cornerY) / reach;
      if (fade <= 0) continue;
      ctx.globalAlpha = fade * 0.38;
      [0, Math.PI / 4].forEach((turn) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(turn);
        ctx.strokeRect(-step * 0.36, -step * 0.36, step * 0.72, step * 0.72);
        ctx.restore();
      });
    }
  }
  ctx.restore();
}

/** Navy and gold ribbons across the top left corner. Drawn turned round for the opposite one. */
function drawRibbons(ctx) {
  const band = (from, to, fill) => {
    polygon(ctx, [[from, 0], [to, 0], [0, to], [0, from]]);
    ctx.fillStyle = fill;
    ctx.fill();
  };
  const navy = ctx.createLinearGradient(0, 0, 330, 330);
  navy.addColorStop(0, "#071833");
  navy.addColorStop(1, "#1a4a8c");
  ctx.save();
  ctx.shadowColor = "rgba(7, 24, 51, 0.35)";
  ctx.shadowBlur = 26;
  band(0, 470, goldGradient(ctx, 470, 0, 0, 470));
  ctx.restore();
  band(0, 452, navy);
  band(300, 322, goldGradient(ctx, 322, 0, 0, 322));
  band(236, 244, goldGradient(ctx, 0, 244, 244, 0));
}

function drawFrame(ctx) {
  const W = CERTIFICATE_WIDTH;
  const H = CERTIFICATE_HEIGHT;
  const paper = ctx.createRadialGradient(CENTER, H / 2, 200, CENTER, H / 2, 1500);
  paper.addColorStop(0, "#ffffff");
  paper.addColorStop(1, "#f8f1e1");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, W, H);

  drawStars(ctx, W, 0, 760);
  drawStars(ctx, 0, H, 760);

  ctx.strokeStyle = goldGradient(ctx, 0, 0, W, H);
  ctx.lineWidth = 12;
  ctx.strokeRect(46, 46, W - 92, H - 92);
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 3;
  ctx.strokeRect(66, 66, W - 132, H - 132);

  drawRibbons(ctx);
  ctx.save();
  ctx.translate(W, H);
  ctx.rotate(Math.PI);
  drawRibbons(ctx);
  ctx.restore();
}

/** Navy plate with a gold edge and pointed ends, for the course name. */
function drawPlate(ctx, y, width, height) {
  const shape = (grow) => {
    const half = width / 2 + grow;
    const top = y - grow;
    const bottom = y + height + grow;
    const point = height / 2 + grow;
    polygon(ctx, [[CENTER - half, y + height / 2], [CENTER - half + point, top], [CENTER + half - point, top], [CENTER + half, y + height / 2], [CENTER + half - point, bottom], [CENTER - half + point, bottom]]);
  };
  ctx.save();
  ctx.shadowColor = "rgba(7, 24, 51, 0.3)";
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  shape(9);
  ctx.fillStyle = goldGradient(ctx, CENTER - width / 2, y, CENTER + width / 2, y + height);
  ctx.fill();
  ctx.restore();
  shape(0);
  const navy = ctx.createLinearGradient(CENTER - width / 2, 0, CENTER + width / 2, 0);
  [[0, "#071833"], [0.5, "#17427f"], [1, "#071833"]].forEach(([stop, color]) => navy.addColorStop(stop, color));
  ctx.fillStyle = navy;
  ctx.fill();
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

/** Draws the signature with its middle at x and its lower edge at bottom. */
function drawSignature(ctx, x, bottom, width) {
  const scale = width / SIGNATURE_SIZE[0];
  ctx.save();
  ctx.translate(x - width / 2, bottom - SIGNATURE_SIZE[1] * scale);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#1414c8";
  ctx.fill(new Path2D(SIGNATURE), "evenodd");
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

  if (logo) ctx.drawImage(logo, CENTER - 125, 84, 250, 250);
  fitText(ctx, "HMT SUCCESS ACADEMY", CENTER, 392, { family: fonts.text, size: 38, weight: 700, color: GOLD, spacing: 12 });
  fitText(ctx, "Certificate of Completion", CENTER, 520, { family: fonts.title, size: 118, weight: 700, color: NAVY });
  drawDivider(ctx, 574, 420);

  fitText(ctx, "This certificate is proudly presented to", CENTER, 654, { family: fonts.text, size: 38, weight: 500 });
  fitText(ctx, name, CENTER, 802, { family: fonts.name, size: 138, minSize: 60, weight: 700, style: "italic", color: NAVY, maxWidth: 1800 });
  ctx.fillStyle = goldGradient(ctx, CENTER - 620, 0, CENTER + 620, 0);
  ctx.fillRect(CENTER - 620, 846, 1240, 5);

  const father = (student.fatherName || "").trim();
  const rollLine = `Roll No. ${student.rollNo || ""}`;
  fitText(ctx, father ? `Father's name: ${father}   |   ${rollLine}` : rollLine, CENTER, 908, { family: fonts.text, size: 34, weight: 500 });

  fitText(ctx, "for successfully completing the", CENTER, 984, { family: fonts.text, size: 38, weight: 500 });
  drawPlate(ctx, 1022, 1500, 156);
  fitText(ctx, "Free Computer Course 2026", CENTER, 1100, { family: fonts.title, size: 68, weight: 700, color: "#ffffff", maxWidth: 1280 });
  fitText(ctx, "MS Word   •   MS Excel   •   MS PowerPoint   •   Practical projects", CENTER, 1152, { family: fonts.text, size: 32, weight: 700, color: "#f1d58a", maxWidth: 1280 });

  // Bottom row: date, QR code, signature
  const lineY = 1470;
  const leftX = 560;
  const rightX = CERTIFICATE_WIDTH - 620;
  ctx.fillStyle = INK;
  ctx.fillRect(leftX - 250, lineY, 500, 3);
  ctx.fillRect(rightX - 250, lineY, 500, 3);
  fitText(ctx, formatDate(student.certificateIssuedAt), leftX, lineY - 26, { family: fonts.text, size: 42, weight: 700, color: NAVY, maxWidth: 480 });
  fitText(ctx, "Date of issue", leftX, lineY + 48, { family: fonts.text, size: 32, weight: 500 });

  drawSignature(ctx, rightX, lineY + 5, 440);
  fitText(ctx, "Muhammad Tufail", rightX, lineY + 48, { family: fonts.text, size: 36, weight: 700, color: NAVY, maxWidth: 480 });
  fitText(ctx, "Founder and Director", rightX, lineY + 92, { family: fonts.text, size: 30, weight: 500, maxWidth: 480 });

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
