"use client";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export type Option<T extends string> = { value: T; label: string; dot?: string };

/** Dropdown tự thiết kế, dùng được bằng chuột, cảm ứng và bàn phím. */
export default function Select<T extends string>({
  value,
  options,
  onChange,
  label,
  className = "",
}: {
  value: T;
  options: Option<T>[];
  onChange: (v: T) => void;
  label: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const selected = Math.max(0, options.findIndex((o) => o.value === value));

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  const show = () => {
    setActive(selected);
    setOpen(true);
  };
  const pick = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const n = options.length;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    if (e.key === "Tab") return setOpen(false);
    if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter", " ", "Escape"].includes(e.key)) return;
    e.preventDefault();
    if (e.key === "ArrowDown") setActive((a) => (a + 1) % n);
    else if (e.key === "ArrowUp") setActive((a) => (a - 1 + n) % n);
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(n - 1);
    else if (e.key === "Escape") setOpen(false);
    else pick(active);
  };

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKey}
        className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-full border-[1.5px] bg-s1 pl-4 pr-3.5 text-sm transition ${open ? "border-lime" : "border-line hover:border-mu"}`}
      >
        <span className="flex items-center gap-2 truncate">
          {options[selected].dot && <i className="h-2.5 w-2.5 flex-none rounded-full" style={{ background: options[selected].dot }} />}
          {options[selected].label}
        </span>
        <svg viewBox="0 0 16 16" aria-hidden className={`h-4 w-4 flex-none fill-none stroke-mu transition-transform ${open ? "rotate-180 !stroke-lime" : ""}`} strokeWidth={2}>
          <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            id={`${id}-list`}
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 top-[calc(100%+8px)] z-40 w-full min-w-[190px] origin-top rounded-2xl border border-line bg-s2 p-1.5 shadow-[0_20px_50px_-10px_rgba(0,0,0,.8)]"
          >
            {options.map((o, i) => (
              <li
                key={o.value}
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === selected}
                onPointerEnter={() => setActive(i)}
                onClick={() => pick(i)}
                className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl px-3 text-sm ${i === active ? "bg-white/10" : ""} ${i === selected ? "font-semibold text-lime" : "text-tx"}`}
              >
                <span className="flex items-center gap-2 whitespace-nowrap">
                  {o.dot && <i className="h-2.5 w-2.5 flex-none rounded-full" style={{ background: o.dot }} />}
                  {o.label}
                </span>
                {i === selected && <span aria-hidden>✓</span>}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
