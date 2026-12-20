"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { COLORWAYS, COLORWAY_IDS, getColorway } from "@/lib/colorways";
import { keyboardSvg } from "@/lib/keyboard";
import { tick } from "@/lib/sound";
import { asset } from "@/lib/site";
import CountUp from "./CountUp";

const KMAP: Record<string, string> = {
  " ": "Space", Escape: "Esc", Backspace: "⌫", CapsLock: "Caps", Control: "Ctrl", Meta: "Win", ContextMenu: "Menu",
  ArrowLeft: "←", ArrowRight: "→", ArrowUp: "↑", ArrowDown: "↓", Delete: "Del", Insert: "Ins", PageUp: "PgUp", PageDown: "PgDn",
};
const keyId = (k: string) => KMAP[k] || (k.length === 1 ? k.toUpperCase() : k);

export default function Hero() {
  const [cw, setCw] = useState("neon");
  const [sound, setSound] = useState(false);
  const soundRef = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const html = useMemo(() => keyboardSvg(75, getColorway(cw)), [cw]);

  useEffect(() => {
    soundRef.current = sound;
  }, [sound]);

  /* gõ bằng bàn phím thật */
  useEffect(() => {
    const press = (e: KeyboardEvent, on: boolean) => {
      const t = document.activeElement?.tagName;
      if (t === "INPUT" || t === "SELECT" || t === "TEXTAREA" || e.ctrlKey || e.metaKey && e.key !== "Meta") return;
      const id = keyId(e.key);
      const ks = [...(box.current?.querySelectorAll<SVGGElement>(".k") ?? [])].filter((k) => k.dataset.k === id);
      if (!ks.length || (on && e.repeat)) return;
      if (on && e.key === " " && t !== "BUTTON" && t !== "A") e.preventDefault();
      ks.forEach((k) => k.classList.toggle("p", on));
      if (on && soundRef.current) tick(id === "Space" ? "linear" : "tactile");
    };
    const d = (e: KeyboardEvent) => press(e, true);
    const u = (e: KeyboardEvent) => press(e, false);
    window.addEventListener("keydown", d);
    window.addEventListener("keyup", u);
    return () => {
      window.removeEventListener("keydown", d);
      window.removeEventListener("keyup", u);
    };
  }, []);

  /* bấm/chạm vào phím */
  const down = (e: React.PointerEvent) => {
    const k = (e.target as Element).closest(".k");
    if (!k) return;
    k.classList.add("p");
    if (soundRef.current) tick("tactile");
  };
  const up = () => box.current?.querySelectorAll(".k.p").forEach((k) => k.classList.remove("p"));

  /* nghiêng theo chuột */
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !stage.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    stage.current.style.transform = `rotateX(${18 - y * 14}deg) rotateY(${-14 + x * 18}deg) rotateZ(4deg)`;
  };
  const leave = () => {
    if (stage.current) stage.current.style.transform = "";
    up();
  };

  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden pb-20 pt-32 lg:pt-36">
      <div
        aria-hidden
        className="absolute inset-0 opacity-50 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_60%_40%,#000_10%,transparent_70%)]"
      />
      <div aria-hidden className="pointer-events-none absolute -right-20 top-20 h-[520px] w-[520px] rounded-full bg-red opacity-30 blur-[110px]" />
      <div aria-hidden className="pointer-events-none absolute -left-16 bottom-10 h-[300px] w-[300px] rounded-full bg-lime opacity-10 blur-[110px]" />

      <div className="relative mx-auto grid w-[min(1200px,92%)] items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[.04] py-1.5 pl-2 pr-4 text-[13px] text-mu">
            <i className="rounded-full bg-red px-2.5 py-0.5 text-[11px] font-bold not-italic text-white">MỚI</i>
            Bộ sưu tập 2026 đã lên kệ
          </div>
          <h1 className="my-5 font-display text-[clamp(3rem,9vw,6.5rem)] font-extrabold leading-[1.02] tracking-tight">
            Gõ phím.
            <br />
            <span className="text-stroke">Đúng</span>{" "}
            <em className="inline-block -rotate-3 not-italic text-lime">chất.</em>
          </h1>
          <p className="max-w-[30rem] text-base text-mu sm:text-lg">
            Bàn phím cơ custom cho dân gõ, dân game và dân sáng tạo. Chọn layout, chọn switch, chọn màu — CASB lo phần còn lại.
          </p>
          <div className="my-8 flex flex-wrap gap-3.5">
            <Link href="/san-pham/" className="inline-flex items-center gap-2.5 rounded-full bg-lime px-7 py-3.5 font-semibold text-[#111] transition hover:-translate-y-1 hover:shadow-[0_10px_30px_-8px_rgba(214,255,43,.5)]">
              Xem bộ sưu tập <span>→</span>
            </Link>
            <Link href="/#contact" className="inline-flex items-center rounded-full border-[1.5px] border-line bg-white/[.03] px-7 py-3.5 font-semibold transition hover:border-tx hover:bg-white/10">
              Liên hệ tư vấn
            </Link>
          </div>
          <div className="flex gap-7 sm:gap-9">
            {[
              [120, "Mẫu bàn phím"],
              [3500, "Khách hài lòng"],
              [12, "Tháng bảo hành"],
            ].map(([n, l]) => (
              <div key={l}>
                <b className="block font-display text-3xl leading-none sm:text-4xl">
                  <CountUp to={n as number} />
                </b>
                <span className="text-[13px] text-mu">{l}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/logo.jpg")}
            alt="Logo CASB Keyboard"
            className="absolute -left-2 -top-10 z-10 h-24 w-24 -rotate-12 rounded-[22px] border-[3px] border-[#111] shadow-2xl transition hover:rotate-6 hover:scale-110 sm:-left-8 sm:-top-12 sm:h-32 sm:w-32"
          />
          <div className="[perspective:1400px]" onPointerMove={move} onPointerLeave={leave}>
            <div
              ref={stage}
              className="drop-shadow-[0_50px_50px_rgba(0,0,0,.55)] transition-transform duration-200 ease-out [transform-style:preserve-3d] [transform:rotateX(18deg)_rotateY(-14deg)_rotateZ(4deg)] max-sm:[transform:rotateX(14deg)_rotateY(-8deg)_rotateZ(3deg)]"
            >
              <div ref={box} className="[&_svg]:h-auto [&_svg]:w-full [&_svg]:overflow-visible" onPointerDown={down} onPointerUp={up} onPointerCancel={up} dangerouslySetInnerHTML={{ __html: html }} />
            </div>
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5" role="group" aria-label="Chọn màu keycap">
              <span className="mr-1.5 text-xs uppercase tracking-widest text-mu">Màu</span>
              {COLORWAY_IDS.map((id) => (
                <button
                  key={id}
                  onClick={() => setCw(id)}
                  title={COLORWAYS[id].n}
                  aria-label={COLORWAYS[id].n}
                  aria-pressed={cw === id}
                  className={`h-[30px] w-[30px] rounded-full outline-2 outline-offset-2 transition hover:scale-[1.15] ${cw === id ? "outline outline-lime" : "outline outline-line"}`}
                  style={{ background: `linear-gradient(135deg, ${COLORWAYS[id].m} 50%, ${COLORWAYS[id].a} 50%)` }}
                />
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[13px] text-mu">
              <span className="hidden md:inline">Thử gõ trên bàn phím của bạn</span>
              <span className="md:hidden">Chạm vào phím để thử</span>
              <button
                onClick={() => {
                  setSound((s) => !s);
                  if (!sound) tick("tactile");
                }}
                aria-pressed={sound}
                className={`rounded-full border px-3.5 py-1.5 text-xs transition ${sound ? "border-lime text-lime" : "border-line"}`}
              >
                {sound ? "🔊 Âm thanh: bật" : "🔇 Âm thanh: tắt"}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
