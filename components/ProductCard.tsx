"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { getColorway } from "@/lib/colorways";
import { productViews } from "@/lib/keyboard";
import { fmtPrice } from "@/lib/site";
import { toggleFav, useFavorites } from "@/lib/store";
import type { Product } from "@/lib/products";

export default function ProductCard({ p, index = 0 }: { p: Product; index?: number }) {
  const c = getColorway(p.colorway);
  const views = useMemo(() => productViews(p), [p]);
  const [i, setI] = useState(0);
  const fav = useFavorites().includes(p.id);

  const hover = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setI(Math.min(views.length - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * views.length))));
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.05 }}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col overflow-hidden rounded-[22px] border border-line bg-s1 transition-colors hover:border-lime/45"
    >
      <Link href={`/san-pham/${p.slug}/`} className="absolute inset-0 z-10" aria-label={`Xem ${p.name}`} />
      <div
        className="relative px-4 pb-5 pt-8 sm:px-[18px]"
        style={{ background: `radial-gradient(circle at 50% 45%, ${c.m}38, transparent 72%), var(--color-s2)` }}
        onPointerMove={hover}
        onPointerLeave={() => setI(0)}
      >
        {p.tag && (
          <span className={`absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide ${p.tag === "MỚI" ? "bg-lime text-[#111]" : "bg-red text-white"}`}>{p.tag}</span>
        )}
        {!p.inStock && <span className="absolute left-3.5 top-12 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold">Hết hàng</span>}
        <button
          onClick={() => toggleFav(p.id)}
          aria-label={fav ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
          aria-pressed={fav}
          className="absolute right-3 top-3 z-20 grid h-11 w-11 place-items-center rounded-full bg-bg/60 backdrop-blur transition hover:scale-110"
        >
          <svg viewBox="0 0 24 24" className={`h-[18px] w-[18px] ${fav ? "fill-red stroke-red" : "fill-none stroke-tx"}`} strokeWidth={2}>
            <path d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.3 3 5 6.3 5c2 0 3.5 1.1 5.7 3.3C14.2 6.1 15.7 5 17.7 5 21 5 22.8 8.3 21.5 11.7 19.5 16.4 12 21 12 21z" />
          </svg>
        </button>
        <div className="kb-html grid aspect-[3/2] place-items-center overflow-hidden rounded-[10px] transition duration-500 group-hover:scale-[1.04]" dangerouslySetInnerHTML={{ __html: views[i].h }} />
        <div className="mt-3 flex justify-center gap-1.5" aria-hidden>
          {views.map((_, j) => (
            <i key={j} className={`h-1.5 rounded-full transition-all ${j === i ? "w-5 bg-lime" : "w-1.5 bg-white/25"}`} />
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-4 sm:px-[22px]">
        <h3 className="font-display text-xl font-extrabold tracking-tight sm:text-[22px]">{p.name}</h3>
        <div className="flex flex-wrap gap-1.5 text-xs text-mu">
          {[`${p.layout}%`, p.switch, c.n].map((t) => (
            <span key={t} className="rounded-full bg-s2 px-2.5 py-0.5">{t}</span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between pt-1">
          <span className="font-display text-xl font-bold sm:text-[22px]">{fmtPrice(p.price)}</span>
          <span className="flex items-center gap-1.5 text-[13px] font-semibold text-lime">
            Xem nhanh <i className="not-italic transition group-hover:translate-x-1">→</i>
          </span>
        </div>
      </div>
    </motion.article>
  );
}
