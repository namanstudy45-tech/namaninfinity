const MARQUEE_ITEMS = [
  'Naman Sharma',
  'Naman Infinity',
  'KLYVEN',
  'Pikoo OS',
  'ClassSync',
  'AI Systems & Product Strategy',
];

export function CinemaMarqueeDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full overflow-hidden border-y border-white/10 bg-[#0b101b]/55 backdrop-blur-md py-3.5 select-none"
    >
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#0b101b] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#0b101b] to-transparent" />

      <div className="animate-cinema-marquee flex w-max items-center gap-10">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-10 shrink-0">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="flex items-center gap-10 text-xs sm:text-[13px] tracking-[0.14em] text-slate-300/80 whitespace-nowrap"
              >
                <span className="font-display italic text-amber-200/85">
                  {item}
                </span>
                <span className="text-amber-300/40">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
