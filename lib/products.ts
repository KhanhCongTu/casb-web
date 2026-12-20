import raw from "@/data/products.json";

export type Layout = 60 | 65 | 75;
export type SwitchType = "Linear" | "Tactile" | "Clicky";

export type Product = {
  id: number;
  slug: string;
  name: string;
  layout: Layout;
  switch: SwitchType;
  price: number;
  colorway: string;
  tag: string;
  connection: string;
  hotswap: boolean;
  keycap: string;
  description: string;
  photos: string[];
  inStock: boolean;
  featured: boolean;
  draft: boolean;
};

/** Sản phẩm hiển thị ra web (bỏ qua các mục draft). */
export const allProducts: Product[] = (raw as unknown as Product[]).filter((p) => !p.draft);

export const featuredProducts = () => {
  const f = allProducts.filter((p) => p.featured);
  return f.length ? f : allProducts.slice(0, 4);
};

export const getProduct = (slug: string) => allProducts.find((p) => p.slug === slug);

export const relatedProducts = (p: Product, n = 3) =>
  [...allProducts.filter((x) => x.id !== p.id)]
    .sort((a, b) => Number(b.layout === p.layout) - Number(a.layout === p.layout))
    .slice(0, n);
