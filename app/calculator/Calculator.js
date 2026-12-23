"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  SYM, NOTES, allLines, billTotals, cleanNumber, currentTotal, discount, editLine, emptyCalc, fmt, instalment, money,
  notesFor, press, profit, round, salePrice, settle, tax, toNum,
} from "../../lib/shopCalc";
import { TEXT } from "./text";
import "./calculator.css";

const PAGE = "hmtfinancialservices.com/calculator";
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(`hmt-calc-${key}`)) ?? fallback; } catch { return fallback; }
};
const store = (key, value) => {
  try { localStorage.setItem(`hmt-calc-${key}`, JSON.stringify(value)); } catch { /* private mode or storage full */ }
};
const whatsapp = (text) => window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");

const Num = ({ children }) => <bdi dir="ltr" className="hc-num">{children}</bdi>;

function Field({ label, value, onChange, text, placeholder = text ? "" : "0" }) {
  return (
    <label className="hc-field">
      <span>{label}</span>
      <input
        value={value} placeholder={placeholder} dir={text ? "auto" : "ltr"} inputMode={text ? "text" : "decimal"} autoComplete="off" maxLength={text ? 60 : 16}
        onChange={(e) => onChange(text ? e.target.value : cleanNumber(e.target.value))}
      />
    </label>
  );
}
function Choice({ value, onChange, options, label }) {
  return (
    <div className="hc-choice" role="group" aria-label={label}>
      {options.map(([id, text]) => (
        <button key={String(id)} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>{text}</button>
      ))}
    </div>
  );
}
/* First line is the answer, the rest are details. */
function Answer({ lines }) {
  const [[mainLabel, mainValue], ...rest] = lines;
  return (
    <div className="hc-answer" aria-live="polite">
      <p><span>{mainLabel}</span><strong><Num>{mainValue}</Num></strong></p>
      {rest.length > 0 && <dl>{rest.map(([l, v]) => <div key={l}><dt>{l}</dt><dd><Num>{v}</Num></dd></div>)}</dl>}
    </div>
  );
}
function Sheet({ title, onClose, t, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d.open) d.showModal();
  }, []);
  return (
    <dialog ref={ref} className="hc-sheet" onClose={onClose} onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}>
      <div className="hc-sheet-in">
        <div className="hc-sheet-top"><h2>{title}</h2><button type="button" onClick={() => ref.current.close()}>{t.close}</button></div>
        {children}
      </div>
    </dialog>
  );
}

/* ---------- 1. calculator ---------- */

const KEYS = [
  ["C", "C", "fn clear", "Clear all"], ["B", "⌫", "fn", "Backspace"], ["%", "%", "fn", "Percent"], ["/", "÷", "op", "Divide"],
  ["7", "7"], ["8", "8"], ["9", "9"], ["*", "×", "op", "Multiply"],
  ["4", "4"], ["5", "5"], ["6", "6"], ["-", "−", "op", "Minus"],
  ["1", "1"], ["2", "2"], ["3", "3"], ["+", "+", "op", "Plus"],
  ["0", "0"], ["00", "00"], [".", ".", "", "Decimal point"], ["=", "=", "eq", "Equals"],
];
const MEMORY = [["MC", "MC", "Clear memory"], ["MR", "MR", "Use memory"], ["M-", "M−", "Subtract from memory"], ["M+", "M+", "Add to memory"], ["sqrt", "√", "Square root"], ["neg", "±", "Change sign"]];
const TYPED = { ",": ".", x: "*", X: "*", Enter: "=", Backspace: "B", Escape: "C", Delete: "C" };

function EditEntry({ line, t, onSave, onDelete, onClose }) {
  const [raw, setRaw] = useState(line.raw.replace("-", ""));
  const [name, setName] = useState(line.name || "");
  const sign = line.raw.startsWith("-") ? "-" : "";
  return (
    <Sheet title={t.editTitle} t={t} onClose={onClose}>
      <form onSubmit={(e) => { e.preventDefault(); onSave({ raw: raw ? sign + raw : "0", name: name.trim() }); }}>
        <Field label={t.amount + (line.pct ? " %" : "")} value={raw} onChange={setRaw} />
        <Field label={t.name} value={name} onChange={setName} text placeholder={t.nameEg} />
        <div className="hc-actions">
          <button type="submit" className="hc-btn main">{t.save}</button>
          <button type="button" className="hc-btn danger" onClick={onDelete}>{t.remove}</button>
        </div>
      </form>
    </Sheet>
  );
}

const record = (s, at) => ({ at, result: s.result, lines: s.lines.map(({ op, raw, pct, name }) => ({ op, raw, pct, name })) });

function CalcPane({ t, lang, active }) {
  const [s, setS] = useState(emptyCalc);
  const now = useRef(emptyCalc);
  const [history, setHistory] = useState([]);
  const [sheet, setSheet] = useState(null); // "history" or the index of an entry
  const [copied, setCopied] = useState(false);
  const saved = useRef(null); // history entry shown on screen, so later corrections reach it
  const wrap = useRef(null), rows = useRef(null), totalRef = useRef(null);

  const change = useCallback((next) => { now.current = next; setS(next); }, []);

  useEffect(() => {
    // Saved data is read after mounting so the server and browser render the same first page.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHistory(load("history", []));
    const mem = load("memory", 0);
    if (mem) change({ ...now.current, mem });
  }, [change]);

  const onKey = useCallback((k) => {
    const before = now.current;
    const next = press(before, k);
    if (next === before) return;
    change(next);
    if (next.mem !== before.mem) store("memory", next.mem);
    if (!next.done) saved.current = null;
    if (k === "=" && next.done && !next.err && next.lines.length > 1) {
      const entry = record(next, Date.now());
      saved.current = entry.at;
      const list = [entry, ...load("history", [])].slice(0, 100);
      store("history", list);
      setHistory(list);
    }
  }, [change]);

  useEffect(() => {
    if (!active || sheet !== null) return;
    const down = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target !== document.body && !e.target.closest?.(".hc-pad, .hc-mem")) return;
      const k = /^[\d.+\-*/=%]$/.test(e.key) ? e.key : TYPED[e.key];
      if (!k) return;
      e.preventDefault();
      onKey(k);
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [active, sheet, onKey]);

  const edit = (patch) => {
    const next = editLine(now.current, sheet, patch);
    change(next);
    if (next.done && !next.err && saved.current) {
      const list = load("history", []).map((h) => (h.at === saved.current ? record(next, h.at) : h));
      store("history", list);
      setHistory(list);
    }
    setSheet(null);
  };

  const lines = allLines(s);
  const typing = s.cur !== "";
  const waiting = !typing && s.pend && lines.length > 0 && !s.done;
  const total = currentTotal(s);
  const shown = s.err ? "Error" : Number.isFinite(total) ? fmt(total) : "—";

  /* Shrink the entries, then use up to four columns, so all of them stay visible. Scroll only when even that is full. */
  const fit = useCallback(() => {
    const w = wrap.current, r = rows.current, n = totalRef.current;
    if (r && w.clientHeight) {
      r.classList.remove("scroll");
      let ok = false;
      for (let cols = 1; cols <= 4 && !ok; cols++) {
        r.style.columnCount = cols;
        for (let size = 22; size >= (cols === 1 ? 15 : 13) && !ok; size--) {
          r.style.fontSize = `${size}px`;
          ok = r.scrollWidth <= r.clientWidth + 1 && r.scrollHeight <= r.clientHeight + 1;
        }
      }
      if (!ok) {
        r.style.columnCount = 1;
        r.style.fontSize = "15px";
        r.classList.add("scroll");
        w.scrollTop = w.scrollHeight;
      }
    }
    if (n) {
      let size = 44;
      n.style.fontSize = `${size}px`;
      while (size > 16 && n.scrollWidth > n.clientWidth) n.style.fontSize = `${--size}px`;
    }
  }, []);
  useIsoLayoutEffect(fit, [fit, s, active, lang]);
  useEffect(() => {
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit);
    return () => window.removeEventListener("resize", fit);
  }, [fit]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(shown.replace(/,/g, "")); setCopied(true); setTimeout(() => setCopied(false), 1300); } catch { /* clipboard not allowed */ }
  };
  const send = () => {
    const body = lines.map((l, i) => `${i ? SYM[l.op] + " " : ""}${l.disp}${l.name ? `  (${l.name})` : ""}`).join("\n");
    whatsapp(`${body}\n*= ${shown}*\n\n${PAGE}`);
  };

  const today = new Date().toDateString();
  const todays = history.filter((h) => new Date(h.at).toDateString() === today);

  return (
    <div className="hc-calc" hidden={!active}>
      <div className="hc-bar">
        <span>{lines.length} {lines.length === 1 ? t.entry : t.entries}{s.mem !== 0 && <> · {t.memory} <Num>{fmt(s.mem)}</Num></>}</span>
        <button type="button" onClick={() => setSheet("history")}>{t.history}</button>
        <button type="button" onClick={send} disabled={!lines.length || s.err}>{t.send}</button>
      </div>

      <section className="hc-tape" ref={wrap} aria-label={t.entries}>
        {lines.length === 0 ? <p className="hc-empty">{t.empty}</p> : (
          <div className="hc-rows" ref={rows} dir="ltr">
            {lines.map((l, i) => {
              const live = typing && i === lines.length - 1;
              const inner = <><span className="op">{i ? SYM[l.op] : ""}</span><span className="hint" dir="auto">{l.name || l.hint}</span><span className="val">{l.disp}{live && <i className="caret" />}</span></>;
              return live ? <div key={i} className="hc-row live">{inner}</div>
                : <button key={i} type="button" className="hc-row" onClick={() => setSheet(i)}>{inner}</button>;
            })}
            {waiting && <div className="hc-row live"><span className="op">{SYM[s.pend]}</span><span className="hint" /><span className="val"><i className="caret" /></span></div>}
            {s.done && <div className={`hc-row result${s.err ? " error" : ""}`}><span className="op">=</span><span className="hint" /><span className="val">{s.err ? t.divZero : fmt(s.result)}</span></div>}
          </div>
        )}
      </section>

      <button type="button" className="hc-total" onClick={copy}>
        <span><b>{s.done ? t.result : t.total}</b><small>{copied ? t.copied : t.copy}</small></span>
        <strong ref={totalRef} dir="ltr" aria-live="polite">{shown}</strong>
      </button>

      <div className="hc-mem" dir="ltr">
        {MEMORY.map(([k, text, label]) => <button key={k} type="button" aria-label={label} onClick={() => onKey(k)} disabled={(k === "MR" || k === "MC") && s.mem === 0}>{text}</button>)}
      </div>
      <div className="hc-pad" dir="ltr">
        {KEYS.map(([k, text, cls = "", label]) => <button key={k} type="button" className={cls} aria-label={label} onClick={() => onKey(k)}>{text}</button>)}
      </div>

      {typeof sheet === "number" && s.lines[sheet] && (
        <EditEntry
          line={s.lines[sheet]} t={t} onClose={() => setSheet(null)}
          onSave={edit}
          onDelete={() => edit(null)}
        />
      )}
      {sheet === "history" && (
        <Sheet title={t.history} t={t} onClose={() => setSheet(null)}>
          {history.length === 0 ? <p className="hc-note">{t.noHistory}</p> : (
            <>
              {todays.length > 0 && <Answer lines={[[t.todayTotal, money(todays.reduce((a, h) => a + h.result, 0))]]} />}
              <ul className="hc-history">
                {history.map((h) => (
                  <li key={h.at}>
                    <button type="button" onClick={() => {
                      change({ ...emptyCalc, mem: now.current.mem, lines: settle(h.lines), result: h.result, done: true });
                      saved.current = h.at;
                      setSheet(null);
                    }}>
                      <small dir="ltr">{new Date(h.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true })}</small>
                      <span dir="ltr">{settle(h.lines).map((l, i) => (i ? ` ${SYM[l.op]} ` : "") + l.disp).join("")}</span>
                      <b dir="ltr">= {fmt(h.result)}</b>
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" className="hc-btn danger" onClick={() => { store("history", []); setHistory([]); }}>{t.clearHistory}</button>
            </>
          )}
        </Sheet>
      )}
    </div>
  );
}

/* ---------- 2. bill ---------- */

const blankItem = () => ({ name: "", qty: "1", rate: "" });
const blankBill = (shop = "") => ({ shop, customer: "", items: [blankItem(), blankItem(), blankItem()], off: "", offPct: false, received: "" });

function BillPane({ t, lang }) {
  const [b, setB] = useState(() => load("bill", null) || blankBill());
  const [sure, setSure] = useState(false);
  const update = (patch) => { const next = { ...b, ...patch }; setB(next); store("bill", next); };
  const setItem = (i, patch) => update({ items: b.items.map((it, j) => (j === i ? { ...it, ...patch } : it)) });
  const used = b.items.filter((i) => toNum(i.rate) > 0);
  const { sub, off, total, balance } = billTotals(used, b.off, b.offPct, b.received);
  const amount = (i) => round((i.qty === "" ? 1 : toNum(i.qty)) * toNum(i.rate));
  const date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const paid = toNum(b.received) > 0;

  const send = () => {
    const out = [`*${b.shop.trim() || t.billTitle}*`, date];
    if (b.customer.trim()) out.push(`${t.customer.split(" (")[0]}: ${b.customer.trim()}`);
    out.push("");
    used.forEach((i, n) => out.push(`${n + 1}. ${i.name.trim() || t.item}: ${i.qty || 1} × ${money(toNum(i.rate))} = ${money(amount(i))}`));
    out.push("");
    if (off) out.push(`${t.sub}: ${money(sub)}`, `${t.discount}: ${money(off)}`);
    out.push(`*${t.total}: Rs ${money(total)}*`);
    if (paid) out.push(`${t.received}: ${money(toNum(b.received))}`, `${balance < 0 ? t.stillDue : t.giveBack}: ${money(Math.abs(balance))}`);
    whatsapp(`${out.join("\n")}\n\n${PAGE}`);
  };

  return (
    <div className="hc-pane">
      <div className="hc-two">
        <Field label={t.shop} value={b.shop} onChange={(shop) => update({ shop })} text />
        <Field label={t.customer} value={b.customer} onChange={(customer) => update({ customer })} text />
      </div>

      <div className="hc-items">
        <div className="hc-item head" aria-hidden="true"><span>{t.item}</span><span>{t.qty}</span><span>{t.rate}</span><span>{t.total}</span><span /></div>
        {b.items.map((it, i) => (
          <div className="hc-item" key={i}>
            <input aria-label={`${t.item} ${i + 1}`} dir="auto" maxLength={60} value={it.name} onChange={(e) => setItem(i, { name: e.target.value })} />
            <input aria-label={`${t.qty} ${i + 1}`} dir="ltr" inputMode="decimal" value={it.qty} onChange={(e) => setItem(i, { qty: cleanNumber(e.target.value) })} />
            <input aria-label={`${t.rate} ${i + 1}`} dir="ltr" inputMode="decimal" placeholder="0" value={it.rate} onChange={(e) => setItem(i, { rate: cleanNumber(e.target.value) })} />
            <Num>{money(amount(it))}</Num>
            <button type="button" aria-label={`${t.remove} ${i + 1}`} onClick={() => update({ items: b.items.length > 1 ? b.items.filter((_, j) => j !== i) : [blankItem()] })}>×</button>
          </div>
        ))}
        <button type="button" className="hc-btn" onClick={() => update({ items: [...b.items, blankItem()] })}>+ {t.addItem}</button>
      </div>

      <div className="hc-two">
        <div className="hc-joined">
          <Field label={t.discount} value={b.off} onChange={(v) => update({ off: v })} />
          <Choice label={t.discount} value={b.offPct} onChange={(offPct) => update({ offPct })} options={[[false, "Rs"], [true, "%"]]} />
        </div>
        <Field label={t.received} value={b.received} onChange={(received) => update({ received })} />
      </div>

      <Answer lines={[
        [t.total, money(total)],
        ...(off ? [[t.sub, money(sub)], [t.discount, money(off)]] : []),
        ...(paid ? [[balance < 0 ? t.stillDue : t.giveBack, money(Math.abs(balance))]] : []),
      ]} />
      <div className="hc-actions">
        <button type="button" className="hc-btn main" onClick={send} disabled={!used.length}>{t.send} (WhatsApp)</button>
        <button type="button" className="hc-btn" onClick={() => window.print()} disabled={!used.length}>{t.print}</button>
        <button type="button" className="hc-btn danger" onBlur={() => setSure(false)} onClick={() => { if (sure) update(blankBill(b.shop)); setSure(!sure); }}>{sure ? t.sureNew : t.newBill}</button>
      </div>

      <div className="hc-print" dir={lang === "ur" ? "rtl" : "ltr"}>
        <h2>{b.shop.trim() || t.billTitle}</h2>
        <p>{t.date}: <Num>{date}</Num>{b.customer.trim() && <> · {b.customer.trim()}</>}</p>
        <table>
          <thead><tr><th>{t.item}</th><th>{t.qty}</th><th>{t.rate}</th><th>{t.total}</th></tr></thead>
          <tbody>{used.map((i, n) => <tr key={n}><td>{i.name.trim() || `${t.item} ${n + 1}`}</td><td>{i.qty || 1}</td><td>{money(toNum(i.rate))}</td><td>{money(amount(i))}</td></tr>)}</tbody>
          <tfoot>
            {off > 0 && <><tr><td colSpan={3}>{t.sub}</td><td>{money(sub)}</td></tr><tr><td colSpan={3}>{t.discount}</td><td>{money(off)}</td></tr></>}
            <tr className="sum"><td colSpan={3}>{t.total}</td><td>Rs {money(total)}</td></tr>
            {paid && <><tr><td colSpan={3}>{t.received}</td><td>{money(toNum(b.received))}</td></tr><tr><td colSpan={3}>{balance < 0 ? t.stillDue : t.giveBack}</td><td>{money(Math.abs(balance))}</td></tr></>}
          </tfoot>
        </table>
        <small>{PAGE}</small>
      </div>
    </div>
  );
}

/* ---------- 3. cash count ---------- */

function CashPane({ t }) {
  const [c, setC] = useState(() => load("cash", {}));
  const update = (patch) => { const next = { ...c, ...patch }; setC(next); store("cash", next); };
  const total = NOTES.reduce((a, n) => a + n * toNum(c[n]), 0);
  const pieces = NOTES.reduce((a, n) => a + toNum(c[n]), 0);
  const diff = round(total - toNum(c.expected));
  const check = !c.expected ? [] : diff === 0 ? [[t.exact, "✓"]] : [[diff < 0 ? t.short : t.over, money(Math.abs(diff))]];
  return (
    <div className="hc-pane">
      <p className="hc-note">{t.cashHelp}</p>
      <div className="hc-notes" dir="ltr">
        {NOTES.map((n) => (
          <label key={n}>
            <b>{fmt(n)}</b><span>×</span>
            <input aria-label={`Rs ${n}`} inputMode="numeric" placeholder="0" value={c[n] || ""} onChange={(e) => update({ [n]: cleanNumber(e.target.value).split(".")[0].slice(0, 6) })} />
            <output>{fmt(n * toNum(c[n]))}</output>
          </label>
        ))}
      </div>
      <Field label={t.expected} value={c.expected || ""} onChange={(expected) => update({ expected })} />
      <Answer lines={[[t.total, money(total)], ...check, [t.notes, fmt(pieces)]]} />
      <div className="hc-actions">
        <button type="button" className="hc-btn main" disabled={!total} onClick={() => whatsapp(`${NOTES.filter((n) => toNum(c[n])).map((n) => `${n} × ${c[n]} = ${fmt(n * toNum(c[n]))}`).join("\n")}\n*${t.total}: Rs ${money(total)}*${check.length ? `\n${check[0].join(" ")}` : ""}\n\n${PAGE}`)}>{t.send} (WhatsApp)</button>
        <button type="button" className="hc-btn danger" onClick={() => { setC({}); store("cash", {}); }}>{t.clear}</button>
      </div>
    </div>
  );
}

/* ---------- 4. shop tools ---------- */

const pct = (n) => `${fmt(n, 2)}%`;

function ProfitTool({ t }) {
  const [mode, setMode] = useState("profit"), [cost, setCost] = useState(""), [sale, setSale] = useState(""), [qty, setQty] = useState("1"), [want, setWant] = useState(""), [onSale, setOnSale] = useState(false);
  const p = profit(toNum(cost), toNum(sale), qty === "" ? 1 : toNum(qty));
  const at = salePrice(toNum(cost), toNum(want), onSale);
  return (
    <>
      <Choice label={t.profit} value={mode} onChange={setMode} options={[["profit", t.findProfit], ["price", t.findPrice]]} />
      <Field label={t.cost} value={cost} onChange={setCost} />
      {mode === "profit" ? (
        <>
          <div className="hc-two"><Field label={t.sale} value={sale} onChange={setSale} /><Field label={t.quantity} value={qty} onChange={setQty} /></div>
          <Answer lines={[
            [p.total < 0 ? t.totalLoss : t.totalProfit, money(Math.abs(p.total))],
            [p.each < 0 ? t.lossEach : t.profitEach, money(Math.abs(p.each))],
            [t.markup, pct(Math.abs(p.markup))], [t.margin, pct(Math.abs(p.margin))],
          ]} />
        </>
      ) : (
        <>
          <Field label={t.wantPct} value={want} onChange={setWant} />
          <Choice label={t.wantPct} value={onSale} onChange={setOnSale} options={[[false, t.onCost], [true, t.onSale]]} />
          {Number.isNaN(at) ? <p className="hc-note">{t.under100}</p> : <Answer lines={[[t.sellAt, money(at)], [t.profitEach, money(at - toNum(cost))]]} />}
        </>
      )}
    </>
  );
}
function DiscountTool({ t }) {
  const [price, setPrice] = useState(""), [a, setA] = useState(""), [b, setB] = useState("");
  const r = discount(toNum(price), toNum(a), toNum(b));
  return (
    <>
      <Field label={t.price} value={price} onChange={setPrice} />
      <div className="hc-two"><Field label={t.discPct} value={a} onChange={setA} /><Field label={t.disc2} value={b} onChange={setB} /></div>
      <Answer lines={[[t.pay, money(r.pay)], [t.saves, money(r.save)]]} />
    </>
  );
}
function WeightTool({ t }) {
  const [mode, setMode] = useState("weight"), [kg, setKg] = useState(""), [v, setV] = useState("");
  const rate = toNum(kg), byWeight = mode === "weight";
  const out = byWeight ? (rate * toNum(v)) / 1000 : rate ? (toNum(v) / rate) * 1000 : 0;
  return (
    <>
      <Choice label={t.weight} value={mode} onChange={(m) => { setMode(m); setV(""); }} options={[["weight", t.byWeight], ["money", t.byMoney]]} />
      <div className="hc-two"><Field label={t.perKg} value={kg} onChange={setKg} /><Field label={byWeight ? t.grams : t.rupees} value={v} onChange={setV} /></div>
      <Answer lines={[byWeight ? [t.costs, money(out)] : [`${t.give} (${t.g})`, fmt(out, 0)]]} />
    </>
  );
}
function TaxTool({ t }) {
  const [inside, setInside] = useState(false), [amount, setAmount] = useState(""), [rate, setRate] = useState("18");
  const r = tax(toNum(amount), toNum(rate), inside);
  return (
    <>
      <Choice label={t.tax} value={inside} onChange={setInside} options={[[false, t.addTax], [true, t.taxIn]]} />
      <div className="hc-two"><Field label={t.amount} value={amount} onChange={setAmount} /><Field label={t.taxPct} value={rate} onChange={setRate} /></div>
      <p className="hc-note">{t.taxNote}</p>
      <Answer lines={[inside ? [t.before, money(r.net)] : [t.after, money(r.gross)], [t.taxAmt, money(r.tax)]]} />
    </>
  );
}
function ChangeTool({ t }) {
  const [bill, setBill] = useState(""), [given, setGiven] = useState("");
  const left = round(toNum(given) - toNum(bill));
  const show = bill !== "" && given !== "";
  return (
    <>
      <div className="hc-two"><Field label={t.billAmt} value={bill} onChange={setBill} /><Field label={t.cashGiven} value={given} onChange={setGiven} /></div>
      <Answer lines={[[show && left < 0 ? t.stillDue : t.giveBack, money(show ? Math.abs(left) : 0)]]} />
      {show && left >= 1 && <p className="hc-hand"><span>{t.hand}</span>{notesFor(left).map(([n, c]) => <b key={n} dir="ltr">{fmt(n)} × {c}</b>)}</p>}
    </>
  );
}
function InstalmentTool({ t }) {
  const [price, setPrice] = useState(""), [adv, setAdv] = useState(""), [extra, setExtra] = useState(""), [months, setMonths] = useState("12");
  const r = instalment(toNum(price), toNum(adv), toNum(extra), toNum(months));
  return (
    <>
      <div className="hc-two"><Field label={t.price} value={price} onChange={setPrice} /><Field label={t.advance} value={adv} onChange={setAdv} /></div>
      <div className="hc-two"><Field label={t.extraPct} value={extra} onChange={setExtra} /><Field label={t.months} value={months} onChange={setMonths} /></div>
      <Answer lines={[[t.monthly, money(r.monthly)], [t.extraAmt, money(r.extra)], [t.due, money(r.due)], [t.totalPaid, money(r.total)]]} />
    </>
  );
}
function SplitTool({ t }) {
  const [amount, setAmount] = useState(""), [people, setPeople] = useState("2");
  const n = toNum(people);
  return (
    <>
      <div className="hc-two"><Field label={t.amount} value={amount} onChange={setAmount} /><Field label={t.people} value={people} onChange={setPeople} /></div>
      <Answer lines={[[t.each, money(n ? toNum(amount) / n : 0)]]} />
    </>
  );
}
const TOOLS = { profit: ProfitTool, disc: DiscountTool, weight: WeightTool, change: ChangeTool, tax: TaxTool, inst: InstalmentTool, split: SplitTool };

function ToolsPane({ t }) {
  const [id, setId] = useState("profit");
  const Tool = TOOLS[id];
  return (
    <div className="hc-pane">
      <div className="hc-chips" role="group" aria-label={t.tools}>
        {Object.keys(TOOLS).map((k) => <button key={k} type="button" aria-pressed={k === id} onClick={() => setId(k)}>{t[k]}</button>)}
      </div>
      <Tool t={t} />
    </div>
  );
}

/* ---------- page shell ---------- */

export default function Calculator() {
  const root = useRef(null);
  const [tab, setTab] = useState("calc");
  const [lang, setLang] = useState("en");
  const [install, setInstall] = useState(null);
  const t = TEXT[lang];

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (load("lang", "en") === "ur") setLang("ur");
    const measure = () => root.current?.style.setProperty("--top", `${root.current.offsetTop}px`);
    const offer = (e) => { e.preventDefault(); setInstall(e); };
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("beforeinstallprompt", offer);
    navigator.serviceWorker?.register("/calculator-sw.js", { scope: "/calculator" }).then(() => navigator.serviceWorker.ready).then((reg) => {
      // The first visit loads before the worker is running, so tell it which files this page used.
      const files = performance.getEntriesByType("resource").map((r) => r.name).filter((u) => u.startsWith(`${location.origin}/_next/static/`));
      reg.active?.postMessage({ keep: [...new Set(["/calculator", ...files])] });
    }).catch(() => {});
    return () => { window.removeEventListener("resize", measure); window.removeEventListener("beforeinstallprompt", offer); };
  }, []);

  const pick = (l) => { setLang(l); store("lang", l); };

  return (
    <div ref={root} className={`hc${tab === "calc" ? " one-screen" : ""}`} dir={lang === "ur" ? "rtl" : "ltr"} lang={lang}>
      <div className="hc-top">
        <div className="hc-tabs" role="group" aria-label="HMT Calculator">
          {["calc", "bill", "cash", "tools"].map((k) => <button key={k} type="button" aria-pressed={k === tab} onClick={() => setTab(k)}>{t[k]}</button>)}
        </div>
        <button type="button" className="hc-lang" lang={lang === "en" ? "ur" : "en"} onClick={() => pick(lang === "en" ? "ur" : "en")}>{lang === "en" ? "اردو" : "English"}</button>
      </div>
      <CalcPane t={t} lang={lang} active={tab === "calc"} />
      {tab === "bill" && <BillPane t={t} lang={lang} />}
      {tab === "cash" && <CashPane t={t} />}
      {tab === "tools" && <ToolsPane t={t} />}
      {install && <button type="button" className="hc-btn hc-install" onClick={() => { install.prompt(); setInstall(null); }}>{t.install}</button>}
    </div>
  );
}
