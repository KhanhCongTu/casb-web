import Reveal from "./Reveal";

export default function SectionHead({
  eyebrow,
  title,
  desc,
  light = false,
  center = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={`mb-10 flex flex-wrap items-end gap-6 ${center ? "justify-center text-center" : "justify-between"}`}>
      <div>
        <span className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] ${light ? "text-red" : "text-lime"}`}>
          <i className="eyebrow-bar" />
          {eyebrow}
        </span>
        <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">{title}</h2>
      </div>
      {desc && <p className={`max-w-sm ${light ? "text-[#55555c]" : "text-mu"}`}>{desc}</p>}
    </Reveal>
  );
}
