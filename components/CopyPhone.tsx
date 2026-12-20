"use client";
import { toast } from "@/lib/store";
import { CONTACT } from "@/lib/site";

export default function CopyPhone() {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.phoneShow);
      toast("Đã sao chép số điện thoại ✓");
    } catch {
      toast("Số điện thoại: " + CONTACT.phoneShow);
    }
  };
  return (
    <button onClick={copy} className="mt-7 inline-flex min-h-11 items-center gap-2.5 rounded-full border-2 border-dashed border-white/55 px-5 py-2.5 text-sm transition hover:bg-white/15">
      📋 Sao chép số điện thoại: <b>{CONTACT.phoneShow}</b>
    </button>
  );
}
