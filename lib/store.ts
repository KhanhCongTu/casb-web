"use client";
import { useSyncExternalStore } from "react";

/* ---------- Yêu thích (localStorage) ---------- */
const KEY = "casb_fav";
const EMPTY: number[] = [];
let cache: number[] | null = null;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

function read(): number[] {
  if (cache) return cache;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    cache = Array.isArray(v) ? v.filter((x) => typeof x === "number") : [];
  } catch {
    cache = [];
  }
  return cache!;
}

export function toggleFav(id: number) {
  const cur = read();
  const on = !cur.includes(id);
  cache = on ? [...cur, id] : cur.filter((x) => x !== id);
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {}
  emit();
  toast(on ? "Đã thêm vào yêu thích ♥" : "Đã bỏ yêu thích");
}

export function useFavorites() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    read,
    () => EMPTY
  );
}

/* ---------- Toast ---------- */
type ToastFn = (msg: string) => void;
const toastSubs = new Set<ToastFn>();
export const toast: ToastFn = (m) => toastSubs.forEach((f) => f(m));
export const onToast = (f: ToastFn) => {
  toastSubs.add(f);
  return () => {
    toastSubs.delete(f);
  };
};
