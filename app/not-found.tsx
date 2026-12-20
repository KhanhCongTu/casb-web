import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto grid min-h-dvh w-[min(1200px,92%)] place-items-center py-32 text-center">
      <div>
        <p className="font-display text-8xl font-extrabold text-lime">404</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold">Trang này không tồn tại</h1>
        <p className="mt-3 text-mu">Có thể đường dẫn đã đổi hoặc sản phẩm đã ngừng bán.</p>
        <Link href="/san-pham/" className="mt-8 inline-flex rounded-full bg-lime px-7 py-3.5 font-semibold text-[#111]">Xem sản phẩm</Link>
      </div>
    </section>
  );
}
