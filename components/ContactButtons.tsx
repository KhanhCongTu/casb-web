import { CONTACT_LINKS } from "@/lib/site";

const base = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold transition hover:-translate-y-0.5";

/** 4 nút liên hệ: Gọi, Zalo, Facebook, Instagram. */
export default function ContactButtons({ productName }: { productName?: string }) {
  return (
    <div className="grid grid-cols-2 gap-2.5" aria-label={productName ? `Liên hệ về ${productName}` : "Liên hệ"}>
      <a href={CONTACT_LINKS.call} className={`${base} bg-lime text-[#111]`}>☎ Gọi ngay</a>
      <a href={CONTACT_LINKS.zalo} target="_blank" rel="noopener noreferrer" className={`${base} bg-red text-white hover:bg-[#ff3b36]`}>Z Nhắn Zalo</a>
      <a href={CONTACT_LINKS.fb} target="_blank" rel="noopener noreferrer" className={`${base} border-[1.5px] border-line hover:border-tx hover:bg-white/10`}>f Facebook</a>
      <a href={CONTACT_LINKS.ig} target="_blank" rel="noopener noreferrer" className={`${base} border-[1.5px] border-line hover:border-tx hover:bg-white/10`}>◎ Instagram</a>
    </div>
  );
}
