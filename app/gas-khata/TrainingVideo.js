"use client";
import { useState } from "react";

// The video is tall and YouTube's own cover is wide, so our cover shows until play is pressed.
export default function TrainingVideo({ id }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-3xl bg-[#0a2f52] shadow-2xl">
      {playing ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1&playsinline=1`} title="گیس کھاتہ کی مکمل ٹریننگ ویڈیو" allow="autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="h-full w-full border-0" />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label="ٹریننگ ویڈیو چلائیں" className="group block h-full w-full cursor-pointer">
          <img src="/gas-khata/video-cover.webp" alt="" width={720} height={1280} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <span className="absolute left-1/2 top-[64%] grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#e8432f] shadow-xl ring-4 ring-white transition group-hover:scale-105">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 h-9 w-9" fill="#fff"><path d="M7 4.5v15l12-7.5z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
