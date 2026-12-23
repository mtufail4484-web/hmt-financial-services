/* Pure logic for the HMT Calculator page (app/calculator). No React here, so it can be tested with plain Node. */

export const SYM = { "+": "+", "-": "−", "*": "×", "/": "÷" };
export const NOTES = [5000, 1000, 500, 100, 50, 20, 10, 5, 2, 1];

export const round = (x) => (Number.isFinite(x) ? parseFloat(x.toPrecision(14)) : x);

export function fmt(n, digits = 10) {
  if (!Number.isFinite(n)) return "Error";
  const s = n.toLocaleString("en-US", { maximumFractionDigits: digits });
  return s === "-0" ? "0" : s;
}
export const money = (n) => fmt(round(n), 2);

/* Accepts Urdu and Arabic digits, commas and spaces; keeps one decimal point. */
export function cleanNumber(text) {
  let s = String(text ?? "")
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/٫/g, ".")
    .replace(/[^\d.]/g, "");
  const dot = s.indexOf(".");
  if (dot !== -1) s = s.slice(0, dot + 1) + s.slice(dot + 1).replace(/\./g, "");
  return s.slice(0, 14);
}
export function toNum(text) {
  const n = parseFloat(cleanNumber(text));
  return Number.isFinite(n) ? n : 0;
}

/* ---------- the entry tape ---------- */

export const emptyCalc = { lines: [], cur: "", curPct: false, pend: "", done: false, result: 0, err: false, mem: 0 };

function fmtTyped(s) {
  if (/e/i.test(s)) return fmt(parseFloat(s));
  const neg = s.startsWith("-");
  const [i, d] = (neg ? s.slice(1) : s).split(".");
  return (neg ? "-" : "") + i.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (d !== undefined ? "." + d : "");
}

/* × and ÷ are worked out before + and −. */
export function evaluate(lines) {
  if (!lines.length) return 0;
  let acc = 0, term = lines[0].num, sign = 1;
  for (const l of lines.slice(1)) {
    if (l.op === "*") term *= l.num;
    else if (l.op === "/") term /= l.num;
    else { acc += sign * term; sign = l.op === "-" ? -1 : 1; term = l.num; }
  }
  return round(acc + sign * term);
}

/* Works every line out again from what was typed. "+ 10%" means 10% of the running total. */
export function settle(lines) {
  const out = [];
  for (const [i, l] of lines.entries()) {
    const op = i ? l.op : "";
    const v = parseFloat(l.raw) || 0;
    const ofTotal = l.pct && (op === "+" || op === "-");
    const num = !l.pct ? v : ofTotal ? round((evaluate(out) * v) / 100) : v / 100;
    out.push({ ...l, op, num, disp: fmtTyped(l.raw) + (l.pct ? "%" : ""), hint: ofTotal ? fmt(num) : "" });
  }
  return out;
}

/* Every line including the one still being typed. */
export function allLines(s) {
  return s.cur === "" ? s.lines : settle([...s.lines, { op: s.pend, raw: s.cur, pct: s.curPct, name: "" }]);
}
export const currentTotal = (s) => (s.done ? s.result : evaluate(allLines(s)));

const commit = (s) => ({ ...s, lines: allLines(s), cur: "", curPct: false });
const fresh = (s) => ({ ...emptyCalc, mem: s.mem });
const plain = (n) => String(round(n));

function finish(s) {
  const result = evaluate(s.lines);
  return { ...s, result, err: !Number.isFinite(result), done: true, pend: "" };
}

export function press(s, k) {
  if (/^(\d|00|\.)$/.test(k)) {
    if (s.err || s.done) s = fresh(s);
    const neg = s.cur.startsWith("-") ? "-" : "";
    let c = neg ? s.cur.slice(1) : s.cur;
    if (k === ".") {
      if (c.includes(".") || /e/i.test(c)) return s;
      return { ...s, cur: neg + (c || "0") + "." };
    }
    if (c.replace(/\D/g, "").length + k.length > 12) return s;
    if (k === "00") c = c === "" || c === "0" ? "0" : c + "00";
    else c = c === "0" ? k : c + k;
    return { ...s, cur: neg + c };
  }
  switch (k) {
    case "+": case "-": case "*": case "/":
      if (s.err) return s;
      if (s.done) return { ...s, lines: settle([{ op: "", raw: plain(s.result), pct: false, name: "" }]), done: false, pend: k };
      if (s.cur !== "") return { ...commit(s), pend: k };
      return s.lines.length ? { ...s, pend: k } : s;
    case "=":
      if (s.done) return s;
      s = commit(s);
      return s.lines.length ? finish(s) : s;
    case "%":
      return s.done || s.cur === "" ? s : { ...s, curPct: !s.curPct };
    case "C":
      return fresh(s);
    case "B": {
      if (s.done) return { ...s, done: false, err: false };
      if (s.cur !== "") {
        if (s.curPct) return { ...s, curPct: false };
        const c = /e/i.test(s.cur) ? "" : s.cur.slice(0, -1);
        return { ...s, cur: c === "-" ? "" : c };
      }
      if (!s.lines.length) return s;
      const last = s.lines[s.lines.length - 1];
      return { ...s, lines: s.lines.slice(0, -1), cur: last.raw, curPct: last.pct, pend: last.op };
    }
    case "sqrt": case "neg": {
      if (s.err) return s;
      const from = s.done ? plain(s.result) : s.cur;
      if (from === "") return s;
      const v = parseFloat(from);
      if (k === "sqrt" && v < 0) return s;
      const base = s.done ? fresh(s) : s;
      if (k === "neg") return v === 0 ? s : { ...base, cur: from.startsWith("-") ? from.slice(1) : "-" + from };
      return { ...base, cur: plain(Math.sqrt(s.curPct ? v / 100 : v)), curPct: false };
    }
    case "M+": case "M-": {
      const t = currentTotal(s);
      if (s.err || !Number.isFinite(t)) return s;
      return { ...s, mem: round(s.mem + (k === "M+" ? t : -t)) };
    }
    case "MR":
      if (s.err || s.done) s = fresh(s);
      return { ...s, cur: plain(s.mem), curPct: false };
    case "MC":
      return { ...s, mem: 0 };
    default:
      return s;
  }
}

/* Change, name or delete one committed entry. patch === null deletes it. */
export function editLine(s, index, patch) {
  let lines = s.lines.map((l) => ({ ...l }));
  if (patch === null) lines.splice(index, 1);
  else lines[index] = { ...lines[index], ...patch };
  lines = settle(lines);
  if (!lines.length) return { ...s, lines, done: false, err: false, result: 0, pend: "" };
  return s.done ? finish({ ...s, lines }) : { ...s, lines };
}

/* ---------- shop tools ---------- */

export function billTotals(items, discount, discountIsPct, received) {
  const sub = round(items.reduce((t, i) => t + (i.qty === "" ? 1 : toNum(i.qty)) * toNum(i.rate), 0));
  const off = round(Math.min(sub, discountIsPct ? (sub * toNum(discount)) / 100 : toNum(discount)));
  const total = round(sub - off);
  return { sub, off, total, balance: round(toNum(received) - total) };
}

export function notesFor(amount) {
  let left = Math.floor(round(amount));
  const out = [];
  for (const n of NOTES) {
    const c = Math.floor(left / n);
    if (c) out.push([n, c]);
    left -= c * n;
  }
  return out;
}

export function profit(cost, sale, qty = 1) {
  const each = round(sale - cost);
  return { each, total: round(each * qty), margin: sale ? (each / sale) * 100 : 0, markup: cost ? (each / cost) * 100 : 0 };
}
/* Percentage of cost (markup) or of the sale price (margin). */
export function salePrice(cost, pct, onSale) {
  if (onSale) return pct >= 100 ? NaN : round(cost / (1 - pct / 100));
  return round(cost * (1 + pct / 100));
}
export function discount(price, first, second) {
  const pay = round(price * (1 - Math.min(first, 100) / 100) * (1 - Math.min(second, 100) / 100));
  return { pay, save: round(price - pay) };
}
export function tax(amount, rate, included) {
  const net = included ? round(amount / (1 + rate / 100)) : amount;
  const gross = included ? amount : round(amount * (1 + rate / 100));
  return { net, gross, tax: round(gross - net) };
}
export function instalment(price, advance, pct, months) {
  const left = Math.max(0, price - advance);
  const extra = round((left * pct) / 100);
  return { extra, due: round(left + extra), monthly: months > 0 ? round((left + extra) / months) : 0, total: round(price + extra) };
}
