export function PikooOsShowcaseArt({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0e1526] via-[#131b31] to-[#1f192d] px-6 text-center select-none ${
        compact ? 'min-h-[210px] py-10' : 'min-h-[280px] sm:min-h-[360px] py-14 sm:py-20'
      }`}
    >
      {/* Warm twilight horizon glow behind the wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-16 h-56 bg-gradient-to-t from-amber-400/20 via-rose-400/10 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-amber-300/10 blur-3xl"
      />

      {/* Subtle architectural lens rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-56 w-56 sm:h-72 sm:w-72 rounded-full border border-white/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 sm:h-[26rem] sm:w-[26rem] rounded-full border border-amber-200/[0.07]"
      />

      {/* Monumental Typographic Centerpiece */}
      <div className="relative z-10 flex flex-col items-center">
        <span
          className={`font-display font-semibold tracking-tight text-slate-50 leading-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)] ${
            compact
              ? 'text-4xl sm:text-5xl'
              : 'text-5xl sm:text-7xl lg:text-[5.5rem]'
          }`}
        >
          Pikoo{' '}
          <span className="italic font-normal text-amber-200">OS</span>
        </span>
      </div>
    </div>
  );
}
