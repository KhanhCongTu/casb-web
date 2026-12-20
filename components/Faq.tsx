"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const QA = [
  ["Mình mới chơi phím cơ, nên chọn layout nào?", "Nếu cần gọn bàn mà vẫn có phím mũi tên, 65% là lựa chọn cân bằng nhất. Dân văn phòng cần hàng F có thể chọn 75%; thích tối giản thì 60%."],
  ["Linear, Tactile, Clicky khác nhau thế nào?", "Linear nhấn mượt, không có nấc. Tactile có điểm nấc nhẹ khi kích hoạt. Clicky có nấc kèm tiếng “click” rõ. Hãy thử ở mục Switch Lab phía trên."],
  ["Mua online có được test phím trước không?", "Có. Shop test và quay video trước khi gửi, hoặc bạn có thể hẹn ghé shop trải nghiệm trực tiếp."],
  ["Giao hàng và thanh toán như thế nào?", "Giao toàn quốc, kiểm tra hàng khi nhận. Thanh toán COD hoặc chuyển khoản. Nhắn Zalo để được báo phí ship chính xác."],
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 lg:py-28">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHead center eyebrow="Hỏi đáp" title="Bạn đang thắc mắc?" />
        <Reveal className="mx-auto max-w-3xl">
          {QA.map(([q, a], i) => (
            <div key={q} className="border-b border-line">
              <h3>
                <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-5 py-5 text-left text-base font-semibold sm:py-6 sm:text-lg">
                  {q}
                  <i className={`grid h-9 w-9 flex-none place-items-center rounded-full border-[1.5px] not-italic transition ${open === i ? "rotate-45 border-lime bg-lime text-[#111]" : "border-line"}`}>+</i>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="pb-6 text-mu">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
