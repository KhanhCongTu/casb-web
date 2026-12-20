import type { MetadataRoute } from "next";
import { allProducts } from "@/lib/products";
import { BASE, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = SITE_URL + BASE;
  return [
    { url: `${u}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${u}/san-pham/`, changeFrequency: "weekly", priority: 0.9 },
    ...allProducts.map((p) => ({ url: `${u}/san-pham/${p.slug}/`, changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
}
