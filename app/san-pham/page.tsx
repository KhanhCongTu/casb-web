import type { Metadata } from "next";
import ProductGrid from "@/components/ProductGrid";
import { allProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Sản phẩm",
  description: "Bộ sưu tập bàn phím cơ CASB: layout 60%, 65%, 75%, switch Linear, Tactile, Clicky.",
};

export default function ProductsPage() {
  return (
    <section className="mx-auto w-[min(1200px,92%)] pb-24 pt-32 sm:pt-36">
      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-lime">
        <i className="eyebrow-bar" /> Bộ sưu tập
      </span>
      <h1 className="mb-3 mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">Chọn con phím của bạn</h1>
      <p className="mb-10 max-w-xl text-mu">Bấm vào từng sản phẩm để xem nhiều góc ảnh, đổi màu keycap và liên hệ mua trực tiếp.</p>
      <ProductGrid products={allProducts} />
    </section>
  );
}
