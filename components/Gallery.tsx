"use client";
import { useEffect, useRef, useState } from "react";
import type { View } from "@/lib/keyboard";

/** Thư viện nhiều ảnh: nút ‹ ›, ảnh nhỏ, vuốt ngang và phím mũi tên. */
export default function Gallery({ views, bg }: { views: View[]; bg?: string }) {
  const [i, setI] = useState(0);
  const sx = useRef<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const n = views.length;
  const idx = Math.min(i, n - 1);
  const go = (d: number) => setI((x) => (x + d + n) % n);

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (!root.current?.contains(document.activeElement)) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  });

  return (
    <div ref={root} className="flex flex-col gap-4 rounded-[26px] p-4 sm:p-6" style={{ background: bg }}>
      <div
        className="relative aspect-[3/2] touch-pan-y overflow-hidden rounded-[20px]"
        tabIndex={0}
        role="group"
        aria-roledescription="thư viện ảnh"
        aria-label={`Ảnh ${idx + 1} trên ${n}: ${views[idx].t}`}
        onPointerDown={(e) => (sx.current = e.clientX)}
        onPointerUp={(e) => {
          if (sx.current !== null && Math.abs(e.clientX - sx.current) > 50) go(e.clientX < sx.current ? 1 : -1);
          sx.current = null;
        }}
      >
        <div key={idx} className="kb-html grid animate-[fade_.3s]" dangerouslySetInnerHTML={{ __html: views[idx].h }} />
        {n > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Ảnh trước" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-bg/65 text-2xl backdrop-blur transition hover:bg-lime hover:text-[#111]">‹</button>
            <button onClick={() => go(1)} aria-label="Ảnh sau" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-bg/65 text-2xl backdrop-blur transition hover:bg-lime hover:text-[#111]">›</button>
            <span className="absolute bottom-3 left-3.5 rounded-full bg-bg/65 px-3 py-1 text-xs backdrop-blur">{idx + 1}/{n} · {views[idx].t}</span>
          </>
        )}
      </div>
      {n > 1 && (
        <div className="grid grid-cols-4 gap-2.5">
          {views.map((v, j) => (
            <button
              key={v.t + j}
              onClick={() => setI(j)}
              aria-label={v.t}
              aria-current={j === idx}
              className={`kb-html grid aspect-[3/2] place-items-center overflow-hidden rounded-xl border-2 bg-black/25 transition ${j === idx ? "border-lime opacity-100" : "border-line opacity-60 hover:opacity-100"} [&_*]:pointer-events-none [&_.tilt]:[filter:none]`}
              dangerouslySetInnerHTML={{ __html: v.h }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
