"use client";
import { useState } from "react";

// YouTube loads only after play is pressed, so the page stays light on a slow connection.
// The button sits on the phone so that it does not cover the words on the cover.
export default function IntroVideo({ id }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#0a1730]">
      {playing ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1&playsinline=1`} title="ٹیسٹ کی تیاری والی ایپ کا تعارف" allow="autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="h-full w-full border-0" />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label="تعارفی ویڈیو چلائیں" className="group block h-full w-full cursor-pointer">
          <img src="/test-prep/video-cover.webp" alt="" width={1280} height={720} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <span className="absolute left-[21%] top-[44%] grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#e8432f] ring-4 ring-white transition group-hover:scale-105 sm:h-20 sm:w-20">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 h-8 w-8 sm:h-9 sm:w-9" fill="#fff"><path d="M7 4.5v15l12-7.5z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
