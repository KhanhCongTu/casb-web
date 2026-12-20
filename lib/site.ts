/** Cấu hình dùng chung. Sửa thông tin liên hệ tại đây (một chỗ duy nhất). */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

/** Thêm basePath cho file trong /public (dùng với thẻ <img> thường). */
export const asset = (p: string) => (p.startsWith("http") ? p : BASE + p);

export const CONTACT = {
  phone: "0900000000",
  phoneShow: "0900 000 000",
  zalo: "https://zalo.me/0900000000",
  fb: "https://facebook.com/casbkeyboard",
  ig: "https://instagram.com/casbkeyboard",
  hours: "8:00 – 22:00 mỗi ngày",
};

export const CONTACT_LINKS = {
  call: `tel:${CONTACT.phone}`,
  zalo: CONTACT.zalo,
  fb: CONTACT.fb,
  ig: CONTACT.ig,
} as const;

export const fmtPrice = (n: number) =>
  n > 0 ? n.toLocaleString("vi-VN") + "₫" : "Liên hệ";
