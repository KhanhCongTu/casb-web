import Link from "next/link";
import { asset } from "@/lib/site";

export default function Logo({ size = 44 }: { size?: number }) {
  return (
    <Link href="/" className="group flex items-center gap-3 font-display text-xl font-extrabold tracking-tight" aria-label="CASB Keyboard — trang chủ">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/logo.jpg")}
        alt=""
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="rounded-xl transition group-hover:-rotate-[8deg] group-hover:scale-110"
      />
      <span className="leading-none">
        CASB
        <small className="mt-1 block font-sans text-[10px] font-semibold tracking-[.2em] text-lime">KEYBOARD</small>
      </span>
    </Link>
  );
}
