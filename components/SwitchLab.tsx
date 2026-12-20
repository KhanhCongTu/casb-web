"use client";
import { useRef, useState } from "react";
import Reveal from "./Reveal";
import { tick, type SwitchSound } from "@/lib/sound";

type Sw = { n: string; sub: string; col: string; dk: string; line: string; act: number; desc: string; pts: [number, number][] };

const SWS: Record<SwitchSound, Sw> = {
  linear: { n: "Linear", sub: "Mượt, êm, không nấc", col: "#E5231F", dk: "#8f0f0c", line: "#E5231F", act: 2.0, desc: "Lực tăng đều từ đầu đến cuối — lý tưởng cho game và gõ nhanh. Tiếng “thock” trầm.", pts: [[0, 18], [0.5, 26], [1, 33], [2, 44], [3, 58], [3.6, 68], [4, 82]] },
  tactile: { n: "Tactile", sub: "Có nấc nhẹ khi kích hoạt", col: "#B5651D", dk: "#6b3b0f", line: "#e08a3c", act: 1.8, desc: "Có điểm nấc ở khoảng 1.8mm báo hiệu phím đã nhận. Cân bằng giữa gõ văn bản và chơi game.", pts: [[0, 20], [0.8, 30], [1.4, 48], [1.8, 58], [2.1, 40], [2.6, 50], [3.3, 64], [4, 82]] },
  clicky: { n: "Clicky", sub: "Nấc rõ kèm tiếng click", col: "#2B6CFF", dk: "#143b99", line: "#2B6CFF", act: 1.9, desc: "Nấc mạnh kèm tiếng “click” giòn. Cực kỳ đã tai khi gõ văn bản — nhưng hơi ồn nếu ở văn phòng.", pts: [[0, 20], [0.7, 32], [1.5, 62], [1.9, 70], [2.2, 32], [2.8, 46], [3.4, 62], [4, 82]] },
};

const W = 520, H = 280, L = 48, R = 16, T = 16, B = 44;
const cx = (x: number) => L + (x / 4) * (W - L - R);
const cy = (y: number) => H - B - (y / 90) * (H - B - T);
const forceAt = (pts: [number, number][], x: number) => {
  for (let i = 1; i < pts.length; i++)
    if (x <= pts[i][0]) {
      const [a, b] = [pts[i - 1], pts[i]];
      return a[1] + (b[1] - a[1]) * ((x - a[0]) / (b[0] - a[0] || 1));
    }
  return pts[pts.length - 1][1];
};

export default function SwitchLab() {
  const [k, setK] = useState<SwitchSound>("linear");
  const [x, setX] = useState<number | null>(null);
  const [down, setDown] = useState(false);
  const busy = useRef(false);
  const s = SWS[k];

  const press = () => {
    if (busy.current) return;
    busy.current = true;
    let fired = false;
    const t0 = performance.now(), D = 170;
    const step = (t: number) => {
      const p = Math.min((t - t0) / (D * 2), 1);
      const v = p < 0.5 ? p * 2 * 4 : (1 - (p - 0.5) * 2) * 4;
      setX(v);
      if (!fired && p < 0.5 && v >= s.act) {
        fired = true;
        tick(k);
      }
      if (p < 1) requestAnimationFrame(step);
      else {
        busy.current = false;
        setTimeout(() => !busy.current && setX(null), 600);
      }
    };
    requestAnimationFrame(step);
  };

  const scrub = (e: React.PointerEvent<SVGRectElement>) => {
    if (busy.current) return;
    const r = e.currentTarget.ownerSVGElement!.getBoundingClientRect();
    const vx = ((e.clientX - r.left) / r.width) * W;
    setX(Math.max(0, Math.min(4, ((vx - L) / (W - L - R)) * 4)));
  };

  const d = s.pts.map((p, i) => (i ? "L" : "M") + cx(p[0]).toFixed(1) + " " + cy(p[1]).toFixed(1)).join(" ");
  const f = x === null ? 0 : forceAt(s.pts, x);

  return (
    <section id="lab" className="relative overflow-hidden border-y border-line bg-s1 py-24 lg:py-28">
      <div className="mx-auto grid w-[min(1200px,92%)] items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <Reveal>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-lime"><i className="eyebrow-bar" /> Switch Lab</span>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">Cảm giác gõ,<br />thử ngay tại đây</h2>
          <p className="mt-4 max-w-md text-mu">Chọn một loại switch, bấm nút để nghe tiếng và xem lực nhấn thay đổi theo hành trình phím. Rê chuột (hoặc chạm) lên biểu đồ để xem chi tiết.</p>
          <div className="my-7 flex flex-col gap-3" role="radiogroup" aria-label="Loại switch">
            {(Object.keys(SWS) as SwitchSound[]).map((id) => (
              <button
                key={id}
                role="radio"
                aria-checked={k === id}
                onClick={() => {
                  setK(id);
                  setX(null);
                }}
                className={`flex items-center gap-4 rounded-[18px] border-[1.5px] px-5 py-4 text-left transition ${k === id ? "border-lime bg-lime/[.06]" : "border-line bg-bg hover:border-mu"}`}
              >
                <i className="h-[38px] w-[38px] flex-none rounded-[10px] shadow-[inset_0_-6px_0_rgba(0,0,0,.25)]" style={{ background: SWS[id].col }} />
                <span>
                  <b className="block text-base">{SWS[id].n} switch</b>
                  <small className="text-[13px] text-mu">{SWS[id].sub}</small>
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="rounded-[28px] border border-line bg-bg p-5 sm:p-7">
          <div className="mb-2 flex flex-wrap gap-x-7 gap-y-2">
            {[
              [`${Math.round(f)}g`, "Lực nhấn"],
              [`${(x ?? 0).toFixed(1)}mm`, "Hành trình"],
              [`${s.act.toFixed(1)}mm`, "Điểm kích hoạt"],
            ].map(([v, l]) => (
              <div key={l}>
                <b className="block font-display text-2xl leading-tight text-lime sm:text-3xl">{v}</b>
                <span className="text-xs uppercase tracking-wider text-mu">{l}</span>
              </div>
            ))}
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full touch-none" role="img" aria-label={`Biểu đồ lực nhấn của switch ${s.n}`}>
            <defs>
              <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={s.col} stopOpacity=".45" />
                <stop offset="1" stopColor={s.col} stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, 30, 60, 90].map((y) => (
              <g key={y}>
                <line x1={L} x2={W - R} y1={cy(y)} y2={cy(y)} stroke="rgba(255,255,255,.08)" />
                <text x={L - 10} y={cy(y) + 4} textAnchor="end" fill="#9D9DA8" fontSize="11">{y}g</text>
              </g>
            ))}
            {[0, 1, 2, 3, 4].map((v) => (
              <text key={v} x={cx(v)} y={H - B + 22} textAnchor="middle" fill="#9D9DA8" fontSize="11">{v}mm</text>
            ))}
            <path d={`${d} L${cx(4)} ${cy(0)} L${cx(0)} ${cy(0)}Z`} fill="url(#ag)" />
            <path d={d} fill="none" stroke={s.line} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
            <line x1={cx(s.act)} x2={cx(s.act)} y1={T} y2={cy(0)} stroke="#D6FF2B" strokeDasharray="4 5" opacity=".7" />
            <text x={cx(s.act) + 6} y={T + 12} fill="#D6FF2B" fontSize="11" fontWeight="600">Kích hoạt</text>
            {x !== null && (
              <>
                <line x1={cx(x)} x2={cx(x)} y1={T} y2={cy(0)} stroke="#fff" opacity=".25" />
                <circle cx={cx(x)} cy={cy(f)} r="8" fill="#D6FF2B" stroke="#0E0E10" strokeWidth="3" />
              </>
            )}
            <rect x={L} y={0} width={W - L - R} height={H} fill="transparent" onPointerMove={scrub} onPointerDown={scrub} onPointerLeave={() => !busy.current && setX(null)} />
          </svg>
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <button
              onPointerDown={() => {
                setDown(true);
                press();
              }}
              onPointerUp={() => setDown(false)}
              onPointerLeave={() => setDown(false)}
              onKeyDown={(e) => (e.key === " " || e.key === "Enter") && !e.repeat && press()}
              aria-label={`Gõ thử switch ${s.n}`}
              className="h-24 w-24 select-none rounded-[20px] font-display text-lg font-extrabold tracking-wide text-white transition-transform duration-75"
              style={{
                background: s.col,
                transform: down ? "translateY(8px)" : undefined,
                boxShadow: down ? `0 2px 0 ${s.dk}, 0 6px 10px rgba(0,0,0,.5)` : `0 10px 0 ${s.dk}, 0 18px 24px rgba(0,0,0,.5)`,
              }}
            >
              GÕ
            </button>
            <p className="max-w-[16rem] flex-1 text-sm text-mu">{s.desc}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
