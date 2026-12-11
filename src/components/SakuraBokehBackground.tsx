interface LightMote {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
}

const LIGHT_MOTES: LightMote[] = [
  { id: 1, left: '8%', size: 5, duration: '22s', delay: '-4s', opacity: 0.65 },
  { id: 2, left: '18%', size: 4, duration: '26s', delay: '-11s', opacity: 0.45 },
  { id: 3, left: '31%', size: 6, duration: '20s', delay: '-2s', opacity: 0.58 },
  { id: 4, left: '46%', size: 4, duration: '24s', delay: '-15s', opacity: 0.42 },
  { id: 5, left: '61%', size: 6, duration: '21s', delay: '-7s', opacity: 0.6 },
  { id: 6, left: '74%', size: 4, duration: '27s', delay: '-13s', opacity: 0.48 },
  { id: 7, left: '86%', size: 5, duration: '23s', delay: '-9s', opacity: 0.52 },
  { id: 8, left: '94%', size: 3, duration: '25s', delay: '-17s', opacity: 0.4 },
];

export function SakuraBokehBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Unified Twilight Sky Horizon Backdrop shared across all sections */}
      <img
        src="./src/assets/images/twilight_cinema_horizon_1797002962648.jpg"
        alt=""
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover object-bottom opacity-40 scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b101b]/75 via-[#0b101b]/60 to-[#0b101b]/82" />

      {/* Celestial twilight diagonal light shafts */}
      <div className="absolute -top-36 left-[10%] h-[140vh] w-[28vw] -rotate-[22deg] bg-gradient-to-b from-amber-300/[0.08] via-sky-300/[0.04] to-transparent blur-3xl" />
      <div className="absolute -top-28 left-[52%] h-[130vh] w-[20vw] -rotate-[22deg] bg-gradient-to-b from-sky-300/[0.07] via-amber-200/[0.03] to-transparent blur-3xl" />

      {/* Soft dusk clouds & ambient glows */}
      <div
        className="animate-bokeh-float absolute -top-28 -left-24 h-[480px] w-[480px] rounded-full bg-indigo-500/15 blur-3xl"
        style={{ ['--float-duration' as string]: '15s' }}
      />
      <div
        className="animate-bokeh-float absolute top-[22%] -right-28 h-[420px] w-[420px] rounded-full bg-amber-400/12 blur-3xl"
        style={{
          ['--float-duration' as string]: '18s',
          ['--float-delay' as string]: '-5s',
        }}
      />
      <div
        className="animate-bokeh-float absolute top-[56%] left-[6%] h-[360px] w-[360px] rounded-full bg-rose-300/10 blur-3xl"
        style={{
          ['--float-duration' as string]: '16s',
          ['--float-delay' as string]: '-8s',
        }}
      />
      <div
        className="animate-bokeh-float absolute bottom-[-6%] right-[14%] h-[340px] w-[340px] rounded-full bg-amber-500/14 blur-3xl"
        style={{
          ['--float-duration' as string]: '20s',
          ['--float-delay' as string]: '-3s',
        }}
      />

      {/* Rising golden twilight light motes */}
      {LIGHT_MOTES.map((mote) => (
        <span
          key={mote.id}
          className="animate-firefly-drift absolute bottom-0 block rounded-full bg-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.75)]"
          style={{
            left: mote.left,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            opacity: mote.opacity,
            ['--drift-duration' as string]: mote.duration,
            ['--drift-delay' as string]: mote.delay,
          }}
        />
      ))}

      {/* Subtle 35mm cinema grain overlay */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.03] mix-blend-overlay">
        <filter id="cinema-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#cinema-grain)" />
      </svg>
    </div>
  );
}
