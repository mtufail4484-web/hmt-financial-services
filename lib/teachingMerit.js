// Merit for ETEA teaching posts (BPS-15 and below): 100 academic marks + 100 test marks.
// The academic marks and the "only one degree counts" rules follow the Ali Infoz Official
// calculator, which the site owner confirmed. They were not checked against the notification.

export const TEACHING_DEGREES = [
  { id: "ssc", label: "SSC / Matric", max: 15 },
  { id: "hssc", label: "HSSC / Intermediate", max: 20 },
  { id: "ba", label: "BA / BSc / BCS (2 years)", max: 20 },
  { id: "ma", label: "MA / MSc", max: 15, hint: "AT and TT: MA Arabic, MA Islamiat or Shahadatul Alamia. Enter only one." },
  { id: "bs", label: "BS (4 years)", max: 35 },
  { id: "bedShort", label: "B.Ed (1 year) / ADE", max: 15 },
  { id: "bedLong", label: "B.Ed (1.5 / 2.5 years) / BS or MA Education", max: 20, hint: "If you have more than one of these, enter only the best one." },
  { id: "med", label: "M.Ed", max: 5 },
  { id: "mphil", label: "MS / M.Phil", max: 5 },
  { id: "phd", label: "PhD", max: 5 },
];

const isBlank = (v) => v === undefined || String(v).trim() === "";

// entries: { ssc: { obt: "950", total: "1100" }, ... }, test: ETEA marks out of 100, or blank.
export function teachingMerit(entries, test) {
  const rows = {};
  for (const { id, label, max } of TEACHING_DEGREES) {
    const { obt, total } = entries[id] || {};
    const row = { id, label, max, marks: 0, entered: false, counted: false, note: "" };
    if (!isBlank(obt)) {
      const o = Number(obt);
      const t = Number(total);
      if (isBlank(total) || !(t > 0)) row.note = "Enter the total marks.";
      else if (!(o >= 0) || o > t) row.note = "Obtained marks cannot be more than the total.";
      else {
        row.entered = true;
        row.counted = true;
        row.marks = (o / t) * max;
        if (t <= 5) row.note = "This looks like a CGPA. Get the marks equivalence certificate from your university and enter those marks.";
      }
    }
    rows[id] = row;
  }

  const drop = (id, note) => {
    if (!rows[id].entered) return;
    rows[id].counted = false;
    rows[id].note = note;
  };

  // BS (35) takes the place of BA (20) + MA (15).
  if (rows.bs.entered && (rows.ba.entered || rows.ma.entered)) {
    if (rows.bs.marks >= rows.ba.marks + rows.ma.marks) {
      drop("ba", "Not counted: your BS is counted instead.");
      drop("ma", "Not counted: your BS is counted instead.");
    } else drop("bs", "Not counted: your BA and MA give more marks.");
  }
  // One B.Ed level degree only, and no M.Ed marks on top of the 20-mark degrees.
  if (rows.bedLong.entered) {
    drop("med", "Not counted: with B.Ed (1.5 years) the limit is 20 marks.");
    if (rows.bedShort.entered) {
      if (rows.bedLong.marks >= rows.bedShort.marks) drop("bedShort", "Not counted: only one of these degrees counts.");
      else drop("bedLong", "Not counted: only one of these degrees counts.");
    }
  }

  const list = TEACHING_DEGREES.map((d) => rows[d.id]);
  const academic = list.reduce((sum, r) => sum + (r.counted ? r.marks : 0), 0);
  const testNumber = Number(test);
  const testValid = !isBlank(test) && testNumber >= 0 && testNumber <= 100;
  return {
    rows,
    list,
    academic,
    test: testValid ? testNumber : null,
    testError: !isBlank(test) && !testValid,
    total: academic + (testValid ? testNumber : 0),
  };
}
