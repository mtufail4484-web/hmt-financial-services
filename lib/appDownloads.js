// Apps whose downloads are counted. The key is the document name in the Firestore
// collection "appDownloads" and must also be in the list in firestore.rules.
// A new version of an app needs no change here: just replace the file in public/.
export const APPS = [
  { key: "gas-khata", name: "Gas Khata", file: "/gas-khata/Gas-Khata.apk" },
  { key: "committee", name: "HMT Committee", file: "/committee/HMT-Committee.apk" },
  { key: "doodh", name: "HMT Doodh", file: "/doodh/HMT-Doodh.apk" },
  { key: "darzi", name: "HMT Darzi", file: "/darzi/HMT-Darzi.apk" },
  { key: "repair", name: "HMT Repair", file: "/repair/HMT-Repair.apk" },
  { key: "qist", name: "HMT Qist", file: "/qist/HMT-Qist.apk" },
  { key: "ghar", name: "HMT Ghar", file: "/ghar/HMT-Ghar.apk" },
  { key: "tuition", name: "HMT Tuition", file: "/tuition/HMT-Tuition.apk" },
  { key: "pos", name: "HMT POS", file: "/pos/HMT-POS.apk" },
  { key: "urdu-writer", name: "HMT Urdu Writer", file: "/urdu-writer/HMT-Urdu-Writer.apk" },
  { key: "unzipper", name: "HMT Unzipper", file: "/unzipper/HMT-Unzipper.apk" },
  { key: "test-prep", name: "HMT Test Preparation", file: "/test-prep/HMT-Test-Preparation.apk" },
  { key: "khushboo", name: "HMT Khushboo", file: "/khushboo/HMT-Khushboo.apk" },
  { key: "catering", name: "HMT Catering", file: "/catering/HMT-Catering.apk" },
];

const PROJECT = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "hmt-academy-portal";
const HOST = process.env.NEXT_PUBLIC_FIRESTORE_REST || "https://firestore.googleapis.com";
const DOCS = `projects/${PROJECT}/databases/(default)/documents`;

export async function addDownload(key) {
  const res = await fetch(`${HOST}/v1/${DOCS}:commit`, {
    method: "POST",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      writes: [{ transform: { document: `${DOCS}/appDownloads/${key}`, fieldTransforms: [{ fieldPath: "count", increment: { integerValue: "1" } }] } }],
    }),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Firestore ${res.status}`);
}

export async function readDownloads() {
  return Promise.all(APPS.map(async (app) => {
    const res = await fetch(`${HOST}/v1/${DOCS}/appDownloads/${app.key}`, { cache: "no-store" });
    if (res.status === 404) return { ...app, count: 0 };
    if (!res.ok) throw new Error(`Firestore ${res.status}`);
    return { ...app, count: Number((await res.json()).fields?.count?.integerValue || 0) };
  }));
}
