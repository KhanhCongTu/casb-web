"use client";
import { useMemo, useState } from "react";
import Gallery from "./Gallery";
import ContactButtons from "./ContactButtons";
import { COLORWAYS, COLORWAY_IDS, getColorway } from "@/lib/colorways";
import { productViews } from "@/lib/keyboard";
import { fmtPrice } from "@/lib/site";
import { toggleFav, useFavorites } from "@/lib/store";
import type { Product } from "@/lib/products";

export default function ProductView({ p }: { p: Product }) {
  const [cw, setCw] = useState(p.colorway);
  const views = useMemo(() => productViews(p, cw), [p, cw]);
  const c = getColorway(cw);
  const fav = useFavorites().includes(p.id);
  const hasPhotos = p.photos.length > 0;

  const specs: [string, string][] = [
    ["Layout", `${p.layout}%`],
    ["Switch", `${p.switch}${p.hotswap ? " · hot-swap" : ""}`],
    ["Keycap", p.keycap],
    ["Kết nối", p.connection],
    ["Phối màu", c.n],
    ["Tình trạng", p.inStock ? "Còn hàng" : "Hết hàng — liên hệ đặt trước"],
  ];

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
      <div className="lg:sticky lg:top-24">
        <Gallery views={views} bg={`radial-gradient(circle at 50% 45%, ${c.m}40, transparent 70%), var(--color-s2)`} />
        {!hasPhotos && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5" role="group" aria-label="Đổi màu keycap">
            {COLORWAY_IDS.map((id) => (
              <button
                key={id}
                onClick={() => setCw(id)}
                title={COLORWAYS[id].n}
                aria-label={COLORWAYS[id].n}
                aria-pressed={cw === id}
                className={`h-9 w-9 rounded-full outline-2 outline-offset-2 transition hover:scale-110 ${cw === id ? "outline outline-lime" : "outline outline-line"}`}
                style={{ background: `linear-gradient(135deg, ${COLORWAYS[id].m} 50%, ${COLORWAYS[id].a} 50%)` }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[.12em] text-lime">
          <i className="eyebrow-bar" />
          {p.layout}% · {p.switch}
          {p.tag && <span className="rounded-full bg-red px-2.5 py-0.5 text-[11px] tracking-wide text-white">{p.tag}</span>}
        </div>
        <h1 className="font-display text-4xl font-extrabold leading-none tracking-tight sm:text-5xl">{p.name}</h1>
        <div className="font-display text-3xl font-bold text-lime">{fmtPrice(p.price)}</div>
        {p.description && <p className="text-[15px] leading-relaxed text-mu">{p.description}</p>}
        <dl className="grid grid-cols-2 gap-2.5">
          {specs.map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-s2 px-4 py-3">
              <dt className="text-[11px] uppercase tracking-wider text-mu">{k}</dt>
              <dd className="text-sm font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <ContactButtons productName={p.name} />
        <button
          onClick={() => toggleFav(p.id)}
          aria-pressed={fav}
          className={`min-h-11 rounded-full border-[1.5px] px-5 text-sm font-medium transition ${fav ? "border-red text-red" : "border-line text-mu hover:border-mu hover:text-tx"}`}
        >
          {fav ? "♥ Đã lưu yêu thích" : "♡ Lưu vào yêu thích"}
        </button>
        <p className="text-center text-xs text-mu">Nhắn kèm tên mẫu “{p.name}” để shop báo giá và tồn kho nhanh nhất.</p>
      </div>
    </div>
  );
}
