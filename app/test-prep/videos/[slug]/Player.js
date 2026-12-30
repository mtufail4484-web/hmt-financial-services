"use client";

import { useEffect, useRef, useState } from "react";

const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// The player is in the page from the start, because Google does not press play to find a video.
// ?t=40 in the address opens the video at that second: Google uses it for its chapter links.
export default function Player({ id, title, chapters }) {
  const [from, setFrom] = useState(null);
  const box = useRef(null);

  useEffect(() => {
    const t = parseInt(new URLSearchParams(window.location.search).get("t"), 10);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the address is known only in the browser
    if (t > 0) setFrom(t);
  }, []);

  const play = (s) => {
    setFrom(s);
    box.current?.scrollIntoView({ block: "center" });
  };

  return (
    <>
      <div ref={box} className="aspect-video w-full overflow-hidden rounded-2xl bg-[#0a1730]">
        <iframe key={from} src={`https://www.youtube.com/embed/${id}${from === null ? "" : `?start=${from}&autoplay=1`}`} title={title} allow="autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="h-full w-full border-0" />
      </div>
      <h2 className="mt-10 text-2xl font-bold">In this video</h2>
      <ol className="mt-3 grid gap-x-10 sm:grid-cols-2">
        {chapters.map(([s, name]) => (
          <li key={s} className="border-b border-[#cddad2]">
            <button type="button" onClick={() => play(s)} className="flex w-full gap-4 py-3 text-left hover:underline"><b className="w-10 flex-none tabular-nums text-[#8a5a24]">{clock(s)}</b>{name}</button>
          </li>
        ))}
      </ol>
    </>
  );
}
