export type Colorway = {
  n: string; // tên
  case: string; // vỏ
  a: string; // phím chữ
  t: string; // chữ trên phím chữ
  m: string; // phím chức năng
  tm: string; // chữ trên phím chức năng
  x: string; // phím nhấn (Esc, Enter)
  xt: string;
};

export const COLORWAYS: Record<string, Colorway> = {
  neon: { n: "Neon Lime", case: "#141417", a: "#2a2a30", t: "#ECECF0", m: "#D6FF2B", tm: "#111111", x: "#E5231F", xt: "#ffffff" },
  redline: { n: "Redline", case: "#2a0b0c", a: "#F3F0E8", t: "#1a1a1a", m: "#E5231F", tm: "#ffffff", x: "#141414", xt: "#ffffff" },
  mono: { n: "Mono", case: "#c9c9cf", a: "#f2f2f4", t: "#33343a", m: "#b4b4bc", tm: "#2a2b30", x: "#ff5a36", xt: "#ffffff" },
  midnight: { n: "Midnight", case: "#0b0e1a", a: "#1c2238", t: "#cfd6ff", m: "#3b4a8f", tm: "#ffffff", x: "#7cf5ff", xt: "#06222a" },
  sakura: { n: "Sakura", case: "#efcfd8", a: "#fff4f7", t: "#6b3a4a", m: "#f2a9bd", tm: "#5a2236", x: "#c94f78", xt: "#ffffff" },
  mint: { n: "Mint", case: "#c4e2d6", a: "#f4fbf8", t: "#25483c", m: "#8fd3b6", tm: "#12372a", x: "#1f7a5a", xt: "#ffffff" },
  sunset: { n: "Sunset", case: "#241238", a: "#3d2561", t: "#ffd9b0", m: "#ff8a3d", tm: "#2a1209", x: "#ff3d7f", xt: "#ffffff" },
  ice: { n: "Ice", case: "#d3e3f4", a: "#f6faff", t: "#28405c", m: "#8db8e8", tm: "#10263f", x: "#2b6cff", xt: "#ffffff" },
};

export const COLORWAY_IDS = Object.keys(COLORWAYS);
export const getColorway = (id: string) => COLORWAYS[id] ?? COLORWAYS.neon;
