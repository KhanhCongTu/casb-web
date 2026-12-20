import { keyboardSvg } from "@/lib/keyboard";
import { getColorway } from "@/lib/colorways";
import type { Layout } from "@/lib/products";

/** Bàn phím SVG minh họa (dùng khi chưa có ảnh thật). */
export default function Keyboard({ layout, colorway, className = "" }: { layout: Layout; colorway: string; className?: string }) {
  return <div className={`kb-html ${className}`} dangerouslySetInnerHTML={{ __html: keyboardSvg(layout, getColorway(colorway)) }} />;
}
