const WORDS = ["KEYBOARD", "CUSTOM BUILD", "HOT-SWAP", "KEYCAP PBT", "SWITCH LAB", "GASKET MOUNT"];

export default function Marquee() {
  const row = Array.from({ length: 4 }, () => WORDS).flat();
  return (
    <div aria-hidden className="relative z-[4] -mx-[2%] mt-[-14px] -rotate-[1.6deg] overflow-hidden border-y-[3px] border-[#111] bg-lime py-3 text-[#111] sm:py-4">
      <div className="flex w-max animate-marquee">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="whitespace-nowrap pr-8 font-display text-xl font-extrabold sm:text-[26px]">
            {w}
            <span className="ml-8 text-red">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
