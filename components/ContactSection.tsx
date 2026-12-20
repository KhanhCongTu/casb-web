import Reveal from "./Reveal";
import CopyPhone from "./CopyPhone";
import { CONTACT, CONTACT_LINKS } from "@/lib/site";

const CH = [
  { k: "call", href: CONTACT_LINKS.call, label: "Hotline", title: CONTACT.phoneShow, mark: "☎", bg: "#E5231F", ext: false },
  { k: "zalo", href: CONTACT_LINKS.zalo, label: "Zalo", title: "Chat qua Zalo", mark: "Z", bg: "#0068FF", ext: true },
  { k: "fb", href: CONTACT_LINKS.fb, label: "Facebook", title: "@casbkeyboard", mark: "f", bg: "#1877F2", ext: true },
  { k: "ig", href: CONTACT_LINKS.ig, label: "Instagram", title: "@casbkeyboard", mark: "◎", bg: "linear-gradient(45deg,#F9A825,#E1306C,#7B3FE4)", ext: true },
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-red py-24 text-white lg:py-28">
      <div aria-hidden className="absolute -right-10 -top-10 h-[340px] w-[340px] rotate-12 opacity-50 [background:conic-gradient(#0003_25%,transparent_0_50%,#0003_0_75%,transparent_0)_0_0/60px_60px]" />
      <div className="relative mx-auto w-[min(1200px,92%)]">
        <Reveal>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em]"><i className="eyebrow-bar" /> Liên hệ</span>
          <h2 className="mt-3.5 max-w-3xl font-display text-[clamp(2.6rem,7vw,5.2rem)] font-extrabold leading-[1.02] tracking-tight">
            Ưng rồi?
            <br />
            Nhắn <em className="inline-block -rotate-2 rounded-xl bg-lime px-[.18em] not-italic text-[#111]">CASB</em> thôi!
          </h2>
          <p className="mb-10 mt-5 max-w-lg text-base text-[#ffe3e1] sm:text-lg">Chọn kênh bạn quen nhất. Shop trả lời trong vài phút, {CONTACT.hours}.</p>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-4">
          {CH.map((c, i) => (
            <Reveal key={c.k} delay={i * 0.07}>
              <a
                href={c.href}
                target={c.ext ? "_blank" : undefined}
                rel={c.ext ? "noopener noreferrer" : undefined}
                className="group relative flex h-full flex-col gap-1.5 rounded-[22px] border-2 border-[#111] bg-[#111] p-6 text-tx transition hover:-translate-y-2 hover:-rotate-1 hover:bg-lime hover:text-[#111]"
              >
                <span className="absolute right-5 top-6 text-2xl transition group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                <div className="mb-3.5 grid h-12 w-12 place-items-center rounded-[14px] font-display text-[22px] font-extrabold text-white" style={{ background: c.bg }}>{c.mark}</div>
                <small className="text-[13px] text-mu group-hover:text-[#333]">{c.label}</small>
                <b className="font-display text-lg">{c.title}</b>
              </a>
            </Reveal>
          ))}
        </div>
        <CopyPhone />
      </div>
    </section>
  );
}
