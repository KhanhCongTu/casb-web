import { asset } from "./site";
import { getColorway, type Colorway } from "./colorways";
import type { Layout, Product } from "./products";

/* ---------- màu ---------- */
const parse = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mix = (h: string, to: string, t: number) => {
  const a = parse(h), b = parse(to);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("");
};
const sh = (h: string, t: number) => (t < 0 ? mix(h, "#000000", -t) : mix(h, "#ffffff", t));

/* ---------- layout ---------- */
type Key = [string, number];
const A = (s: string): Key[] => [...s].map((c) => [c, 1]);
const FR: Key[] = [["Esc", 1], ...Array.from({ length: 12 }, (_, i): Key => ["F" + (i + 1), 1]), ["Ins", 1], ["Del", 1], ["Home", 1]];
const R5: Key[] = [["Ctrl", 1.25], ["Win", 1.25], ["Alt", 1.25], ["Space", 6.25], ["Alt", 1], ["Fn", 1], ["Ctrl", 1], ["←", 1], ["↓", 1], ["→", 1]];

export const LAYOUTS: Record<Layout, Key[][]> = {
  60: [
    [["Esc", 1], ...A("1234567890-="), ["⌫", 2]],
    [["Tab", 1.5], ...A("QWERTYUIOP[]"), ["\\", 1.5]],
    [["Caps", 1.75], ...A("ASDFGHJKL;'"), ["Enter", 2.25]],
    [["Shift", 2.25], ...A("ZXCVBNM,./"), ["Shift", 2.75]],
    [["Ctrl", 1.25], ["Win", 1.25], ["Alt", 1.25], ["Space", 6.25], ["Alt", 1.25], ["Fn", 1.25], ["Menu", 1.25], ["Ctrl", 1.25]],
  ],
  65: [
    [["Esc", 1], ...A("1234567890-="), ["⌫", 2], ["Del", 1]],
    [["Tab", 1.5], ...A("QWERTYUIOP[]"), ["\\", 1.5], ["PgUp", 1]],
    [["Caps", 1.75], ...A("ASDFGHJKL;'"), ["Enter", 2.25], ["PgDn", 1]],
    [["Shift", 2.25], ...A("ZXCVBNM,./"), ["Shift", 1.75], ["↑", 1], ["End", 1]],
    R5,
  ],
  75: [
    FR,
    [["`", 1], ...A("1234567890-="), ["⌫", 2], ["PgUp", 1]],
    [["Tab", 1.5], ...A("QWERTYUIOP[]"), ["\\", 1.5], ["PgDn", 1]],
    [["Caps", 1.75], ...A("ASDFGHJKL;'"), ["Enter", 2.25], ["End", 1]],
    [["Shift", 2.25], ...A("ZXCVBNM,./"), ["Shift", 1.75], ["↑", 1], ["Mute", 1]],
    R5,
  ],
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/** Bàn phím dạng SVG (chuỗi). vb = viewBox tuỳ chọn để cắt cận cảnh. */
export function keyboardSvg(layout: Layout, cw: Colorway, vb?: string): string {
  const U = 44, G = 4, P = 18, rows = LAYOUTS[layout];
  const W = Math.max(...rows.map((r) => r.reduce((s, k) => s + k[1], 0))) * U + P * 2;
  const H = rows.length * U + P * 2;
  let s = `<svg viewBox="${vb ?? `0 0 ${W} ${H + 12}`}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bàn phím ${layout}% màu ${cw.n}">
  <rect x="0" y="12" width="${W}" height="${H}" rx="22" fill="${sh(cw.case, -0.35)}"/>
  <rect x="0" y="0" width="${W}" height="${H}" rx="22" fill="${cw.case}"/>
  <rect x="${P - 7}" y="${P - 7}" width="${W - P * 2 + 14}" height="${H - P * 2 + 14}" rx="12" fill="${sh(cw.case, -0.18)}"/>`;
  rows.forEach((r, ri) => {
    let x = P;
    r.forEach(([l, w]) => {
      const acc = l === "Esc" || l === "Enter";
      const mod = l.length > 1 || w !== 1 || "←↑↓→".includes(l);
      const c = acc ? cw.x : mod ? cw.m : cw.a;
      const tc = acc ? cw.xt : mod ? cw.tm : cw.t;
      const kw = w * U - G, kh = U - G, y = P + ri * U;
      const txt = l === "Space" ? "CASB" : l;
      const fs = l === "Space" ? 12 : txt.length > 3 ? 9 : txt.length > 1 ? 10.5 : 13;
      s += `<g class="k" data-k="${esc(l)}"><rect x="${x}" y="${y + 1}" width="${kw}" height="${kh}" rx="7" fill="${sh(c, -0.38)}"/>
<g class="kt"><rect x="${x}" y="${y}" width="${kw}" height="${kh - 4}" rx="7" fill="${sh(c, -0.14)}"/>
<rect x="${x + 3}" y="${y + 2}" width="${kw - 6}" height="${kh - 10}" rx="5" fill="${c}"/>
<text x="${x + kw / 2}" y="${y + kh / 2 - 1}" text-anchor="middle" dominant-baseline="middle" font-size="${fs}" fill="${tc}"${l === "Space" ? ' letter-spacing="3" font-weight="800"' : ""}>${esc(txt)}</text></g></g>`;
      x += w * U;
    });
  });
  return s + "</svg>";
}

/** Nhìn nghiêng từ cạnh bên. */
export function profileSvg(c: Colorway): string {
  let k = "";
  for (let i = 0; i < 5; i++) {
    const x = 58 + i * 56, col = i === 4 ? c.x : i % 4 === 0 ? c.m : c.a;
    k += `<rect x="${x}" y="90" width="44" height="28" rx="6" fill="${sh(col, -0.32)}"/><rect x="${x + 2}" y="88" width="40" height="19" rx="5" fill="${col}"/>`;
  }
  return `<svg viewBox="0 0 400 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bàn phím nhìn từ cạnh bên"><ellipse cx="200" cy="150" rx="175" ry="9" fill="#000" opacity=".35"/>
<g transform="rotate(-7 40 125)"><path d="M30 120 H370 V136 H30Z" fill="${sh(c.case, -0.3)}" stroke="${sh(c.case, -0.3)}" stroke-width="12" stroke-linejoin="round"/>
<path d="M30 120 H370 V132 H30Z" fill="${c.case}" stroke="${c.case}" stroke-width="12" stroke-linejoin="round"/>${k}</g></svg>`;
}

export type View = { t: string; h: string };

/** Các góc ảnh của sản phẩm. Có ảnh thật (photos) thì dùng ảnh thật, không thì dùng ảnh minh họa. */
export function productViews(p: Product, colorwayId = p.colorway): View[] {
  if (p.photos.length)
    return p.photos.map((u, i) => ({
      t: "Ảnh " + (i + 1),
      h: `<img src="${esc(asset(u))}" alt="${esc(p.name)} - ảnh ${i + 1}" loading="lazy" style="object-fit:cover">`,
    }));
  const c = getColorway(colorwayId);
  return [
    { t: "Mặt trên", h: keyboardSvg(p.layout, c) },
    { t: "Góc nghiêng", h: `<div class="tilt">${keyboardSvg(p.layout, c)}</div>` },
    { t: "Cận keycap", h: keyboardSvg(p.layout, c, "0 0 250 150") },
    { t: "Cạnh bên", h: profileSvg(c) },
  ];
}
