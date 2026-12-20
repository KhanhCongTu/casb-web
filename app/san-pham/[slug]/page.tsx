import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductView from "@/components/ProductView";
import ProductCard from "@/components/ProductCard";
import { allProducts, getProduct, relatedProducts } from "@/lib/products";
import { SITE_URL, BASE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.description || `${p.name} — bàn phím ${p.layout}%, switch ${p.switch}.`,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const related = relatedProducts(p);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: p.photos.map((u) => SITE_URL + BASE + u),
    brand: { "@type": "Brand", name: "CASB" },
    ...(p.price > 0 && {
      offers: {
        "@type": "Offer",
        priceCurrency: "VND",
        price: p.price,
        availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      },
    }),
  };

  return (
    <div className="mx-auto w-[min(1200px,92%)] pb-24 pt-28 sm:pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Đường dẫn" className="mb-6 text-sm text-mu">
        <Link href="/" className="hover:text-tx">Trang chủ</Link> / <Link href="/san-pham/" className="hover:text-tx">Sản phẩm</Link> / <span className="text-tx">{p.name}</span>
      </nav>
      <ProductView p={p} />
      <section className="mt-20">
        <h2 className="mb-6 font-display text-3xl font-extrabold tracking-tight">Có thể bạn cũng thích</h2>
        <div className="grid grid-cols-1 gap-5 min-[560px]:grid-cols-2 lg:grid-cols-3">
          {related.map((r, i) => (
            <ProductCard key={r.id} p={r} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
