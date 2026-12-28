"use client";

import { useEffect, useRef, useState } from "react";
import { Cinzel, Playfair_Display, Source_Serif_4 } from "next/font/google";
import { canvasToBlob, canvasToPdf, drawCertificate } from "../../lib/certificate";

const titleFont = Cinzel({ subsets: ["latin"], weight: "700", preload: false });
const nameFont = Playfair_Display({ subsets: ["latin"], weight: "700", style: "italic", preload: false });
// Its 0 and O look different, which matters in the certificate number
const textFont = Source_Serif_4({ subsets: ["latin"], weight: ["500", "700"], preload: false });

const FONTS = {
  title: titleFont.style.fontFamily,
  name: nameFont.style.fontFamily,
  text: textFont.style.fontFamily,
};

const download = (blob, fileName) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
};

/** Shows an issued certificate, with download as PDF or picture and sharing on a phone. */
export default function CertificateModal({ student, onClose }) {
  const canvasRef = useRef(null);
  const [status, setStatus] = useState("drawing"); // drawing, ready, busy, failed
  const [message, setMessage] = useState("");

  const certificateId = student.certificateId || `HMT-CERT-${student.rollNo}`;
  const fileName = `HMT-Certificate-${student.rollNo}`;
  const verifyUrl = `https://www.hmtfinancialservices.com/verify/${encodeURIComponent(certificateId)}`;

  useEffect(() => {
    let cancelled = false;
    // Drawn on a separate canvas, so a second run can't mix with the first
    const canvas = document.createElement("canvas");
    drawCertificate(canvas, { ...student, certificateId }, { fonts: FONTS, logoSrc: "/hmt-logo-new.png?v=30", verifyUrl })
      .then(() => {
        if (cancelled || !canvasRef.current) return;
        canvasRef.current.width = canvas.width;
        canvasRef.current.height = canvas.height;
        canvasRef.current.getContext("2d").drawImage(canvas, 0, 0);
        setStatus("ready");
      })
      .catch((err) => {
        console.error("Could not draw the certificate:", err);
        if (!cancelled) setStatus("failed");
      });
    return () => {
      cancelled = true;
    };
  }, [student, certificateId, verifyUrl]);

  const run = async (action) => {
    setStatus("busy");
    setMessage("");
    try {
      await action();
    } catch (err) {
      if (err.name !== "AbortError") setMessage("That did not work. Please try the other button.");
    } finally {
      setStatus("ready");
    }
  };

  const savePdf = () => run(async () => download(await canvasToPdf(canvasRef.current), `${fileName}.pdf`));
  const sharePicture = () =>
    run(async () => {
      const blob = await canvasToBlob(canvasRef.current, "image/png");
      const file = new File([blob], `${fileName}.png`, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: "HMT certificate" });
      else download(blob, file.name);
    });

  return (
    <div role="dialog" aria-modal="true" aria-label="Certificate" className="fixed inset-0 z-[60] overflow-auto bg-black/75 p-3 md:p-6">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <h2 className="min-w-0 truncate text-sm font-black text-slate-900">Certificate: {student.name}</h2>
          <button type="button" onClick={onClose} className="shrink-0 rounded-xl bg-slate-100 px-4 py-2 text-xs font-black text-slate-800 hover:bg-slate-200">Close</button>
        </div>
        <canvas ref={canvasRef} width={2480} height={1754} role="img" aria-label={`Certificate of ${student.name}, number ${certificateId}`} className="block h-auto w-full bg-slate-50" />
        <div className="grid gap-2 p-4 sm:grid-cols-3">
          <button type="button" onClick={sharePicture} disabled={status !== "ready"} className="rounded-2xl bg-green-600 py-3 text-xs font-black text-white hover:bg-green-700 disabled:bg-slate-300">
            Share or save picture
          </button>
          <button type="button" onClick={savePdf} disabled={status !== "ready"} className="rounded-2xl bg-slate-900 py-3 text-xs font-black text-white hover:bg-black disabled:bg-slate-300">
            Download PDF
          </button>
          <a href={verifyUrl} target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-300 py-3 text-center text-xs font-black text-slate-800 hover:bg-slate-50">
            Check online
          </a>
          <p role="status" className="text-center text-xs font-bold text-slate-600 sm:col-span-3">
            {status === "drawing" ? "Preparing the certificate..." : status === "failed" ? "The certificate could not be drawn. Close it and try again." : message}
          </p>
        </div>
      </div>
    </div>
  );
}
