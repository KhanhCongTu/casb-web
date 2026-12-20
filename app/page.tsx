import Link from "next/link";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import SectionHead from "@/components/SectionHead";
import ProductCard from "@/components/ProductCard";
import SwitchLab from "@/components/SwitchLab";
import Features from "@/components/Features";
import Faq from "@/components/Faq";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";
import { featuredProducts } from "@/lib/products";

export default function Home() {
  const featured = featuredProducts();
  return (
    <>
      <Hero />
      <Marquee />
      <section id="shop" className="py-24 lg:py-28">
        <div className="mx-auto w-[min(1200px,92%)]">
          <SectionHead eyebrow="Nổi bật" title={<>Được chọn<br />nhiều nhất</>} desc="Những mẫu CASB bán chạy. Bấm vào để xem nhiều góc ảnh và liên hệ mua trực tiếp." />
          <div className="grid grid-cols-1 gap-5 min-[560px]:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => (
              <ProductCard key={p.id} p={p} index={i} />
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link href="/san-pham/" className="inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-line bg-white/[.03] px-7 py-3.5 font-semibold transition hover:border-tx hover:bg-white/10">
              Xem tất cả sản phẩm <span>→</span>
            </Link>
          </Reveal>
        </div>
      </section>
      <SwitchLab />
      <Features />
      <Faq />
      <ContactSection />
    </>
  );
}
