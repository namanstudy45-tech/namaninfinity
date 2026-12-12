import { useEffect } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';

interface LightMote {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
}

const LIGHT_MOTES: LightMote[] = [
  { id: 1, left: '6%', size: 5, duration: '22s', delay: '-4s', opacity: 0.7 },
  { id: 2, left: '16%', size: 4, duration: '26s', delay: '-11s', opacity: 0.5 },
  { id: 3, left: '28%', size: 6, duration: '20s', delay: '-2s', opacity: 0.62 },
  { id: 4, left: '41%', size: 4, duration: '24s', delay: '-15s', opacity: 0.48 },
  { id: 5, left: '55%', size: 6, duration: '21s', delay: '-7s', opacity: 0.64 },
  { id: 6, left: '68%', size: 4, duration: '27s', delay: '-13s', opacity: 0.52 },
  { id: 7, left: '81%', size: 5, duration: '23s', delay: '-9s', opacity: 0.58 },
  { id: 8, left: '92%', size: 3, duration: '25s', delay: '-17s', opacity: 0.45 },
];

export function SakuraBokehBackground() {
  const { scrollYProgress } = useScroll();
  const skyScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const skyY = useTransform(scrollYProgress, [0, 1], ['0%', '-4%']);

  const pointerX = useMotionValue(-600);
  const pointerY = useMotionValue(-600);
  const smoothX = useSpring(pointerX, { stiffness: 65, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 65, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const handleMove = (e: PointerEvent) => {
      pointerX.set(e.clientX - 340);
      pointerY.set(e.clientY - 340);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [pointerX, pointerY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Unified Twilight Sky Horizon Backdrop with subtle scroll dolly motion */}
      <motion.img
        src="./src/assets/images/twilight_cinema_horizon_1797002962648.jpg"
        alt=""
        referrerPolicy="no-referrer"
        style={{ scale: skyScale, y: skyY }}
        className="h-full w-full object-cover object-bottom opacity-45 will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b101b]/72 via-[#0b101b]/56 to-[#0b101b]/82" />

      {/* 35mm optical widescreen corner vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, transparent 42%, rgba(5, 8, 15, 0.72) 100%)',
        }}
      />

      {/* Interactive champagne-gold key light tracking desktop pointer */}
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        className="hidden md:block absolute top-0 left-0 h-[680px] w-[680px] rounded-full bg-amber-300/[0.075] blur-[110px] will-change-transform"
      />

      {/* Breathing celestial twilight diagonal light shafts */}
      <div
        className="animate-light-shaft absolute -top-36 left-[8%] h-[145vh] w-[30vw] bg-gradient-to-b from-amber-300/[0.11] via-sky-300/[0.045] to-transparent blur-3xl"
        style={{ ['--shaft-duration' as string]: '17s' }}
      />
      <div
        className="animate-light-shaft absolute -top-28 left-[54%] h-[135vh] w-[22vw] bg-gradient-to-b from-sky-300/[0.085] via-amber-200/[0.035] to-transparent blur-3xl"
        style={{
          ['--shaft-duration' as string]: '21s',
          ['--shaft-delay' as string]: '-6s',
        }}
      />

      {/* Soft dusk clouds & ambient atmospheric glows */}
      <div
        className="animate-bokeh-float absolute -top-28 -left-24 h-[500px] w-[500px] rounded-full bg-indigo-500/16 blur-3xl"
        style={{ ['--float-duration' as string]: '15s' }}
      />
      <div
        className="animate-bokeh-float absolute top-[20%] -right-28 h-[440px] w-[440px] rounded-full bg-amber-400/13 blur-3xl"
        style={{
          ['--float-duration' as string]: '18s',
          ['--float-delay' as string]: '-5s',
        }}
      />
      <div
        className="animate-bokeh-float absolute top-[56%] left-[6%] h-[380px] w-[380px] rounded-full bg-rose-300/10 blur-3xl"
        style={{
          ['--float-duration' as string]: '16s',
          ['--float-delay' as string]: '-8s',
        }}
      />
      <div
        className="animate-bokeh-float absolute bottom-[-6%] right-[12%] h-[360px] w-[360px] rounded-full bg-amber-500/15 blur-3xl"
        style={{
          ['--float-duration' as string]: '20s',
          ['--float-delay' as string]: '-3s',
        }}
      />

      {/* Rising golden twilight light motes */}
      {LIGHT_MOTES.map((mote) => (
        <span
          key={mote.id}
          className="animate-firefly-drift absolute bottom-0 block rounded-full bg-amber-200 shadow-[0_0_14px_rgba(251,191,36,0.8)]"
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

      {/* Subtle 35mm cinema film grain overlay */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.035] mix-blend-overlay">
        <filter id="cinema-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#cinema-grain)" />
      </svg>
    </div>
  );
}
