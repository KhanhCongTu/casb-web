"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CONTACT_LINKS } from "@/lib/site";

const ITEMS = [
  { label: "Facebook", href: CONTACT_LINKS.fb, bg: "#1877F2", mark: "f", ext: true },
  { label: "Zalo", href: CONTACT_LINKS.zalo, bg: "#0068FF", mark: "Z", ext: true },
  { label: "Gọi ngay", href: CONTACT_LINKS.call, bg: "#E5231F", mark: "☎", ext: false },
];

export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      <div className={`flex flex-col items-end gap-2.5 ${open ? "" : "pointer-events-none"}`}>
        {ITEMS.map((it, i) => (
          <motion.a
            key={it.label}
            href={it.href}
            target={it.ext ? "_blank" : undefined}
            rel={it.ext ? "noopener noreferrer" : undefined}
            initial={false}
            animate={open ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.9 }}
            transition={{ delay: open ? (ITEMS.length - 1 - i) * 0.04 : 0 }}
            tabIndex={open ? 0 : -1}
            className="flex items-center gap-2.5 rounded-full border border-line bg-s2 py-2 pl-[18px] pr-2 text-sm font-semibold shadow-xl"
          >
            {it.label}
            <i className="grid h-10 w-10 place-items-center rounded-full text-sm font-extrabold not-italic text-white" style={{ background: it.bg }}>
              {it.mark}
            </i>
          </motion.a>
        ))}
      </div>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Đóng liên hệ nhanh" : "Liên hệ nhanh"}
        aria-expanded={open}
        className={`relative grid h-[62px] w-[62px] place-items-center rounded-full text-3xl shadow-[0_12px_30px_-6px_rgba(214,255,43,.5)] transition ${open ? "rotate-45 bg-red text-white" : "bg-lime text-[#111]"}`}
      >
        {!open && <span className="absolute inset-0 animate-ping-slow rounded-full border-2 border-lime" />}+
      </button>
    </div>
  );
}
