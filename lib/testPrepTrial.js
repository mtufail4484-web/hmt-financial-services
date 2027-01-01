// When the free days of HMT Test Preparation began on a phone. Firestore collection "testPrepTrials":
// the document name is a one-way code of the phone, and it holds only the start time. firestore.rules lets
// a start be written once and never changed, so deleting the app does not begin the free days again.
const PROJECT = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "hmt-academy-portal";
const HOST = process.env.NEXT_PUBLIC_FIRESTORE_REST || "https://firestore.googleapis.com";
const DOCS = `projects/${PROJECT}/databases/(default)/documents`;
const MONTH = 30 * 864e5;

const isId = (id) => typeof id === "string" && /^[0-9a-f]{32}$/.test(id);

async function read(id) {
  const res = await fetch(`${HOST}/v1/${DOCS}/testPrepTrials/${id}`, { cache: "no-store", signal: AbortSignal.timeout(5000) });
  if (res.status === 404) return 0;
  if (!res.ok) throw new Error(`Firestore ${res.status}`);
  return Date.parse((await res.json()).fields?.start?.timestampValue) || 0;
}

/** The start of this phone's free days in milliseconds. used: how long they have already run on the phone. Null for a wrong request. */
export async function trialStart(id, used) {
  if (!isId(id) || !Number.isFinite(used)) return null;
  const old = await read(id);
  if (old) return old;
  // Two seconds back, because the rules refuse a start that is later than Firestore's own clock.
  const start = Date.now() - 2000 - Math.min(Math.max(0, used), MONTH);
  const res = await fetch(`${HOST}/v1/${DOCS}:commit`, {
    method: "POST",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ writes: [{ update: { name: `${DOCS}/testPrepTrials/${id}`, fields: { start: { timestampValue: new Date(start).toISOString() } } }, currentDocument: { exists: false } }] }),
    signal: AbortSignal.timeout(5000),
  });
  if (res.ok) return start;
  const now = await read(id); // another request was a moment earlier
  if (now) return now;
  throw new Error(`Firestore ${res.status}`);
}
