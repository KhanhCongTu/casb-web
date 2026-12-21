"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup } from "framer-motion";
import ProductCard from "./ProductCard";
import Select, { type Option } from "./Select";
import { useFavorites } from "@/lib/store";
import type { Product } from "@/lib/products";

/** Số sản phẩm mỗi trang. */
const PAGE_SIZE = 9;
const LAYOUTS = ["all", "60", "65", "75"] as const;
const SWITCHES = ["all", "Linear", "Tactile", "Clicky"] as const;
const SWITCH_OPTIONS: Option<(typeof SWITCHES)[number]>[] = [
  { value: "all", label: "Mọi switch" },
  { value: "Linear", label: "Linear", dot: "#E5231F" },
  { value: "Tactile", label: "Tactile", dot: "#B5651D" },
  { value: "Clicky", label: "Clicky", dot: "#2B6CFF" },
];
type Sort = "def" | "asc" | "desc";
const SORT_OPTIONS: Option<Sort>[] = [
  { value: "def", label: "Nổi bật" },
  { value: "asc", label: "Giá thấp → cao" },
  { value: "desc", label: "Giá cao → thấp" },
];
const field = "min-h-11 rounded-full border-[1.5px] border-line bg-s1 px-4 text-sm outline-none transition focus:border-lime";

export default function ProductGrid({ products }: { products: Product[] }) {
  const [layout, setLayout] = useState<(typeof LAYOUTS)[number]>("all");
  const [sw, setSw] = useState<(typeof SWITCHES)[number]>("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("def");
  const [onlyFav, setOnlyFav] = useState(false);
  const [page, setPage] = useState(1);
  const favs = useFavorites();

  /* giữ số trang trên URL (?trang=2) để bấm "Quay lại" không mất chỗ đang xem */
  useEffect(() => {
    const n = Number(new URLSearchParams(location.search).get("trang"));
    if (n > 1) setPage(Math.floor(n));
  }, []);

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

  const total = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(page, total);
  const shown = list.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const goPage = (n: number, scroll = true) => {
    setPage(n);
    const u = new URL(location.href);
    if (n > 1) u.searchParams.set("trang", String(n));
    else u.searchParams.delete("trang");
    history.replaceState(null, "", u);
    if (scroll) document.getElementById("yeu-thich")?.scrollIntoView({ behavior: "smooth" });
  };

  const pill = (on: boolean) =>
    `min-h-11 shrink-0 rounded-full border-[1.5px] px-[18px] text-sm font-medium transition ${on ? "border-tx bg-tx text-[#111]" : "border-line text-mu hover:border-mu hover:text-tx"}`;

  return (
    <div id="yeu-thich">
      <div className="mb-8 flex flex-col gap-3.5 xl:flex-row xl:items-center">
        <div className="-mx-[4%] flex gap-2 overflow-x-auto px-[4%] pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Lọc theo layout">
          {LAYOUTS.map((l) => (
            <button key={l} onClick={() => {
              setLayout(l);
              goPage(1, false);
            }} aria-pressed={layout === l} className={pill(layout === l)}>
              {l === "all" ? "Tất cả" : `${l}%`}
            </button>
          ))}
          <button
            onClick={() => {
              const next = !onlyFav;
              setOnlyFav(next);
              goPage(1, false);
              history.replaceState(null, "", next ? "#yeu-thich" : location.pathname + location.search);
            }}
            aria-pressed={onlyFav}
            className={pill(onlyFav)}
          >
            ♥ Yêu thích{favs.length ? ` (${favs.length})` : ""}
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap xl:ml-auto">
          <input
            className={`${field} col-span-2 sm:w-52`}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              goPage(1, false);
            }}
            placeholder="🔍 Tìm tên phím…"
            aria-label="Tìm sản phẩm"
          />
          <Select
            label="Loại switch"
            className="sm:w-44"
            value={sw}
            options={SWITCH_OPTIONS}
            onChange={(v) => {
              setSw(v);
              goPage(1, false);
            }}
          />
          <Select
            label="Sắp xếp"
            className="sm:w-52"
            value={sort}
            options={SORT_OPTIONS}
            onChange={(v) => {
              setSort(v);
              goPage(1, false);
            }}
          />
        </div>
      </div>

      <LayoutGroup>
        <div className="grid grid-cols-1 gap-5 min-[560px]:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <ProductCard key={p.id} p={p} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </LayoutGroup>
      {total > 1 && (
        <nav className="mt-10 flex flex-col items-center gap-3" aria-label="Phân trang">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button onClick={() => goPage(current - 1)} disabled={current === 1} aria-label="Trang trước" className={`${pill(false)} disabled:pointer-events-none disabled:opacity-35`}>
              ‹
            </button>
            {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
              <button key={n} onClick={() => goPage(n)} aria-label={`Trang ${n}`} aria-current={n === current ? "page" : undefined} className={`${pill(n === current)} min-w-11`}>
                {n}
              </button>
            ))}
            <button onClick={() => goPage(current + 1)} disabled={current === total} aria-label="Trang sau" className={`${pill(false)} disabled:pointer-events-none disabled:opacity-35`}>
              ›
            </button>
          </div>
          <p className="text-sm text-mu">
            {(current - 1) * PAGE_SIZE + 1}–{(current - 1) * PAGE_SIZE + shown.length} trong {list.length} sản phẩm
          </p>
        </nav>
      )}
      {list.length === 0 && (
        <p className="py-16 text-center text-mu">{onlyFav ? "Bạn chưa chọn sản phẩm yêu thích nào. Bấm ♥ trên sản phẩm để lưu lại nhé." : "Không tìm thấy mẫu phù hợp 😢 Thử đổi bộ lọc nhé."}</p>
      )}
    </div>
  );
}
