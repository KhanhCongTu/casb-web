import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const FEATURES = [
  { ic: "✓", t: "Chính hãng 100%", d: "Nguồn hàng rõ ràng, có tem và hóa đơn. Không hàng nhái, không hàng dựng." },
  { ic: "⌨", t: "Test phím tại shop", d: "Hẹn lịch qua Zalo, ghé trải nghiệm trực tiếp từng loại switch trước khi chốt." },
  { ic: "🛠", t: "Build theo yêu cầu", d: "Chọn case, switch, keycap, lube và mod âm thanh theo gu riêng của bạn." },
  { ic: "🛡", t: "Bảo hành 12 tháng", d: "Lỗi phần cứng đổi mới trong 7 ngày, hỗ trợ kỹ thuật trọn đời qua Zalo." },
];

export default function Features() {
  return (
    <section id="why" className="bg-cream py-24 text-[#141414] lg:py-28">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHead light eyebrow="Vì sao CASB" title={<>Mua phím,<br />không lo nghĩ</>} desc="Shop nhỏ nhưng làm kỹ. Mỗi bàn phím đều được test và lube trước khi đến tay bạn." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <Reveal key={f.t} delay={i * 0.08}>
              <div className="h-full rounded-[22px] border-[1.5px] border-[#141414] bg-white p-7 shadow-[6px_6px_0_#141414] transition hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0_#E5231F]">
                <div className={`mb-5 grid h-14 w-14 place-items-center rounded-2xl border-[1.5px] border-[#141414] text-2xl ${i % 2 ? "bg-red" : "bg-lime"}`}>{f.ic}</div>
                <h3 className="mb-2 font-display text-xl font-extrabold">{f.t}</h3>
                <p className="text-sm text-[#55555c]">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
