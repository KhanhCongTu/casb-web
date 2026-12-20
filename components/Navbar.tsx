"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import { useFavorites } from "@/lib/store";

const LINKS = [
  { href: "/san-pham/", label: "Sản phẩm" },
  { href: "/#lab", label: "Switch Lab" },
  { href: "/#why", label: "Vì sao CASB" },
  { href: "/#faq", label: "Hỏi đáp" },
  { href: "/#contact", label: "Liên hệ" },
];

export default function Navbar() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const favs = useFavorites();

  useEffect(() => {
    const f = () => setStuck(window.scrollY > 20);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${stuck || open ? "border-b border-line bg-bg/85 backdrop-blur-xl" : ""}`}>
      <div className="mx-auto flex h-[72px] w-[min(1200px,92%)] items-center justify-between">
        <Logo />
        <nav className="hidden gap-1.5 lg:flex" aria-label="Chính">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-4 py-2 text-sm font-medium text-mu transition hover:bg-white/10 hover:text-tx">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <Link
            href="/san-pham/#yeu-thich"
            aria-label={`Yêu thích (${favs.length})`}
            className="relative grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-line transition hover:border-red"
          >
            <svg viewBox="0 0 24 24" className={`h-5 w-5 ${favs.length ? "fill-red stroke-red" : "fill-none stroke-tx"}`} strokeWidth={2}>
              <path d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.3 3 5 6.3 5c2 0 3.5 1.1 5.7 3.3C14.2 6.1 15.7 5 17.7 5 21 5 22.8 8.3 21.5 11.7 19.5 16.4 12 21 12 21z" />
            </svg>
            {favs.length > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-lime px-1 text-[11px] font-bold text-[#111]">{favs.length}</span>
            )}
          </Link>
          <Link href="/#contact" className="hidden rounded-full bg-lime px-[18px] py-2.5 text-sm font-semibold text-[#111] transition hover:-translate-y-0.5 sm:inline-flex">
            Nhắn tư vấn
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Đóng menu" : "Mở menu"}
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-line lg:hidden"
          >
            <span className="relative block h-3 w-[18px]">
              <i className={`absolute left-0 top-0 h-0.5 w-full bg-tx transition ${open ? "top-[5px] rotate-45" : ""}`} />
              <i className={`absolute bottom-0 left-0 h-0.5 w-full bg-tx transition ${open ? "bottom-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden lg:hidden"
            aria-label="Menu di động"
          >
            <div className="mx-auto flex w-[92%] flex-col gap-1 pb-5 pt-1">
              {LINKS.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3.5 text-base font-medium text-tx/90 hover:bg-white/10">
                  {l.label}
                </Link>
              ))}
              <Link href="/#contact" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-lime py-3.5 text-center font-semibold text-[#111]">
                Nhắn tư vấn
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
