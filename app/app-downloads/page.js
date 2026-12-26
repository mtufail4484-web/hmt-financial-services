"use client";
import { useCallback, useEffect, useState } from "react";
import { readDownloads } from "../../lib/appDownloads";

export default function AppDownloadsPage() {
  const [rows, setRows] = useState(null);
  const [state, setState] = useState("loading");

  const load = useCallback(async () => {
    setState("loading");
    try {
      setRows((await readDownloads()).sort((a, b) => b.count - a.count));
      setState("ready");
    } catch {
      setState("error");
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const total = rows ? rows.reduce((sum, row) => sum + row.count, 0) : null;

  return (
    <div className="bg-[#f5f8fb] px-4 py-8 text-[#14202e]">
      <div className="mx-auto max-w-md">
        <h1 className="text-2xl font-bold">App Downloads</h1>
        {state === "error" && (
          <p role="alert" className="mt-4 rounded-xl bg-[#fdecea] p-4 text-[#8a1c12]">Ginti is waqt nahi aa saki. Internet dekhein aur thori der baad dobara koshish karein.</p>
        )}
        {rows && (
          <>
            <div className="mt-4 rounded-2xl bg-[#0f4c81] p-5 text-white">
              <div>Kul downloads</div>
              <div className="text-4xl font-bold tabular-nums">{total.toLocaleString("en-US")}</div>
            </div>
            <ul className="mt-4 divide-y divide-[#e3eaf1] rounded-2xl bg-white shadow">
              {rows.map((row) => (
                <li key={row.key} className="flex items-center justify-between px-5 py-4">
                  <span>{row.name}</span>
                  <span className="text-xl font-bold tabular-nums">{row.count.toLocaleString("en-US")}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        <button type="button" onClick={load} disabled={state === "loading"} className="mt-4 w-full rounded-xl bg-[#1d8a4c] py-3 font-bold text-white disabled:opacity-60">
          {state === "loading" ? "Ginti aa rahi hai..." : "Dobara dekhein"}
        </button>
        <p className="mt-4 text-sm leading-6 text-[#4a5a6b]">
          Yeh downloads ki ginti hai, logon ki nahi. Ek shakhs do dafa download kare to 2 gine jate hain. Gas Khata ka iPhone version link se khulta hai, is liye is mein shamil nahi.
        </p>
      </div>
    </div>
  );
}
