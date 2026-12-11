export function ClassSyncWhiteboard({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div className="relative h-full w-full min-h-[220px] flex flex-col justify-between rounded-xl bg-gradient-to-br from-[#fcfcfa] via-[#f7f6f1] to-[#eeece5] border-[6px] border-[#262b38] shadow-2xl shadow-black/50 overflow-hidden select-none">
      {/* Subtle whiteboard dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            'radial-gradient(#94a3b8 0.85px, transparent 0.85px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Subtle corner studio light reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-56 w-56 rounded-full bg-white/80 blur-2xl"
      />

      {/* Top minimal corner pins */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-3">
        <span className="h-2 w-2 rounded-full bg-slate-300 shadow-inner" />
        <span className="h-2 w-2 rounded-full bg-slate-300 shadow-inner" />
      </div>

      {/* Main Whiteboard Message */}
      <div
        className={`relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center ${
          compact ? 'py-6' : 'py-10 sm:py-14'
        }`}
      >
        <p className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
          Classroom Whiteboard
        </p>

        <div className="mt-2.5 inline-flex flex-col items-center">
          <span
            className={`font-display font-semibold tracking-tight text-slate-900 leading-tight ${
              compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-5xl'
            }`}
          >
            Opening{' '}
            <span className="italic font-normal text-amber-700">
              ClassSync
            </span>
          </span>

          {/* Hand-drawn dry-erase marker underline */}
          <svg
            viewBox="0 0 220 14"
            fill="none"
            aria-hidden="true"
            className="mt-1.5 w-40 sm:w-52 h-3 text-amber-500"
          >
            <path
              d="M4 9.5C58 4.2 142 3.1 216 8.2"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Bottom whiteboard aluminum marker tray */}
      <div className="relative z-10 flex items-center justify-between px-5 py-2.5 bg-gradient-to-b from-[#e4e4df] to-[#d5d4cd] border-t border-slate-300/80">
        <div className="flex items-center gap-2.5">
          {/* Two minimalist dry-erase markers resting on tray */}
          <span
            aria-hidden="true"
            className="inline-block h-2 w-10 rounded-full bg-slate-800 shadow-sm"
          />
          <span
            aria-hidden="true"
            className="inline-block h-2 w-8 rounded-full bg-amber-600 shadow-sm"
          />
        </div>
        <span className="font-mono text-[10px] font-medium text-slate-600">
          KLYVEN EdTech
        </span>
      </div>
    </div>
  );
}
