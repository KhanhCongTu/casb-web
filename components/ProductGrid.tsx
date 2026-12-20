"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup } from "framer-motion";
import ProductCard from "./ProductCard";
import { useFavorites } from "@/lib/store";
import type { Product } from "@/lib/products";

const LAYOUTS = ["all", "60", "65", "75"] as const;
const SWITCHES = ["all", "Linear", "Tactile", "Clicky"] as const;
const field = "min-h-11 rounded-full border-[1.5px] border-line bg-s1 px-4 text-sm outline-none transition focus:border-lime";

export default function ProductGrid({ products }: { products: Product[] }) {
  const [layout, setLayout] = useState<(typeof LAYOUTS)[number]>("all");
  const [sw, setSw] = useState<(typeof SWITCHES)[number]>("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"def" | "asc" | "desc">("def");
  const [onlyFav, setOnlyFav] = useState(false);
  const favs = useFavorites();

  useEffect(() => {
    const f = () => setOnlyFav(location.hash === "#yeu-thich");
    f();
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);

  const list = useMemo(() => {
    const l = products.filter(
      (p) =>
        (layout === "all" || p.layout === Number(layout)) &&
        (sw === "all" || p.switch === sw) &&
        (!onlyFav || favs.includes(p.id)) &&
        p.name.toLowerCase().includes(q.trim().toLowerCase())
    );
    if (sort === "asc") l.sort((a, b) => a.price - b.price);
    if (sort === "desc") l.sort((a, b) => b.price - a.price);
    return l;
  }, [products, layout, sw, q, sort, onlyFav, favs]);

  const pill = (on: boolean) =>
    `min-h-11 shrink-0 rounded-full border-[1.5px] px-[18px] text-sm font-medium transition ${on ? "border-tx bg-tx text-[#111]" : "border-line text-mu hover:border-mu hover:text-tx"}`;

  return (
    <div id="yeu-thich">
      <div className="mb-8 flex flex-col gap-3.5 lg:flex-row lg:items-center">
        <div className="-mx-[4%] flex gap-2 overflow-x-auto px-[4%] pb-1 lg:mx-0 lg:px-0" role="group" aria-label="Lọc theo layout">
          {LAYOUTS.map((l) => (
            <button key={l} onClick={() => setLayout(l)} aria-pressed={layout === l} className={pill(layout === l)}>
              {l === "all" ? "Tất cả" : `${l}%`}
            </button>
          ))}
          <button
            onClick={() => {
              const next = !onlyFav;
              setOnlyFav(next);
              history.replaceState(null, "", next ? "#yeu-thich" : location.pathname + location.search);
            }}
            aria-pressed={onlyFav}
            className={pill(onlyFav)}
          >
            ♥ Yêu thích{favs.length ? ` (${favs.length})` : ""}
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap lg:ml-auto">
          <input
            className={`${field} col-span-2 sm:w-52`}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="🔍 Tìm tên phím…"
            aria-label="Tìm sản phẩm"
          />
          <select className={field} value={sw} onChange={(e) => setSw(e.target.value as typeof sw)} aria-label="Loại switch">
            <option value="all">Mọi switch</option>
            <option value="Linear">Linear</option>
            <option value="Tactile">Tactile</option>
            <option value="Clicky">Clicky</option>
          </select>
          <select className={field} value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sắp xếp">
            <option value="def">Nổi bật</option>
            <option value="asc">Giá thấp → cao</option>
            <option value="desc">Giá cao → thấp</option>
          </select>
        </div>
      </div>

      <LayoutGroup>
        <div className="grid grid-cols-1 gap-5 min-[560px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <ProductCard key={p.id} p={p} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </LayoutGroup>
      {list.length === 0 && (
        <p className="py-16 text-center text-mu">{onlyFav ? "Bạn chưa chọn sản phẩm yêu thích nào. Bấm ♥ trên sản phẩm để lưu lại nhé." : "Không tìm thấy mẫu phù hợp 😢 Thử đổi bộ lọc nhé."}</p>
      )}
    </div>
  );
}
