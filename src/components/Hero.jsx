import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { images, shortName, profile, heroStats } from "../data/siteContent";
import { Underline } from "./Doodles";
import { prefersReducedMotion } from "../lib/a11y";

const EASE = [0.22, 1, 0.36, 1];

// Pointer position across the whole window, as -1..1 on each axis.
// It drifts back to the middle when the mouse rests for a moment.
function usePointer() {
  const nx = useMotionValue(0);
  const ny = useMotionValue(0);
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover || prefersReducedMotion()) return undefined;
    setFine(true);
    let idle;
    const onMove = (e) => {
      nx.set((e.clientX / window.innerWidth) * 2 - 1);
      ny.set((e.clientY / window.innerHeight) * 2 - 1);
      clearTimeout(idle);
      idle = setTimeout(() => {
        nx.set(0);
        ny.set(0);
      }, 2500);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      clearTimeout(idle);
    };
  }, [nx, ny]);

  return { nx, ny, fine };
}

function Portrait({ nx, ny, fine }) {
  const sx = useSpring(nx, { stiffness: 90, damping: 18, mass: 0.6 });
  const sy = useSpring(ny, { stiffness: 90, damping: 18, mass: 0.6 });

  // The portrait leans toward the cursor; the shapes behind move the
  // other way, which gives a sense of depth.
  const rotateY = useTransform(sx, [-1, 1], [-6, 6]);
  const rotateX = useTransform(sy, [-1, 1], [3, -3]);
  const rotateZ = useTransform(sx, [-1, 1], [-1, 1]);
  const x = useTransform(sx, [-1, 1], [-14, 14]);
  const blobX = useTransform(sx, [-1, 1], [18, -18]);
  const blobY = useTransform(sy, [-1, 1], [12, -12]);
  const dotX = useTransform(sx, [-1, 1], [-26, 26]);

  // Optional direction photos: when present, fade between them.
  const { center, left, right } = images.portrait;
  const leftOpacity = useTransform(sx, [-1, -0.35, -0.15], [1, 1, 0]);
  const rightOpacity = useTransform(sx, [0.15, 0.35, 1], [0, 1, 1]);

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] lg:max-w-[480px]" style={{ perspective: 1000 }}>
      <motion.div
        aria-hidden="true"
        style={{ x: blobX, y: blobY }}
        className="absolute inset-x-[4%] bottom-[2%] top-[18%] rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.38),rgba(56,189,248,0.12)_60%,transparent)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: dotX }}
        className="absolute inset-x-[12%] bottom-0 top-[24%] rounded-t-full border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent"
      />

      <motion.div
        style={fine ? { rotateY, rotateX, rotate: rotateZ, x, transformStyle: "preserve-3d" } : undefined}
        className={`absolute inset-0 ${fine ? "" : "animate-floaty"}`}
      >
        <img
          src={center}
          alt={`Portrait of ${profile.name}`}
          width="614"
          height="867"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,0.55)] [mask-image:linear-gradient(to_bottom,black_82%,transparent)]"
        />
        {left && (
          <motion.img src={left} alt="" style={{ opacity: leftOpacity }} className="absolute inset-0 h-full w-full object-contain object-bottom" />
        )}
        {right && (
          <motion.img src={right} alt="" style={{ opacity: rightOpacity }} className="absolute inset-0 h-full w-full object-contain object-bottom" />
        )}
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const { nx, ny, fine } = usePointer();

  return (
    <section id="hero" className="relative overflow-hidden pb-16 pt-24 sm:pt-28 lg:min-h-[100svh] lg:pb-10 lg:pt-28">
      <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        <div className="min-w-0 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="pill-label"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Available for new work
          </motion.p>

          <h1 className="mt-6 font-display text-[clamp(2.9rem,11vw,6.25rem)] font-bold leading-[0.95] tracking-[-0.045em] text-ink">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8, ease: EASE }}
            >
              {shortName}
            </motion.span>
            <motion.span
              className="text-gradient mt-2 block text-[0.5em] leading-tight tracking-[-0.03em]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: EASE }}
            >
              {profile.role}
            </motion.span>
          </h1>
          <Underline inView={false} delay={0.8} className="mx-auto mt-6 w-28 lg:mx-0" />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7, ease: EASE }}
            className="mx-auto mt-7 max-w-xl text-base leading-relaxed sm:text-lg lg:mx-0"
          >
            {profile.tagline}
          </motion.p>

          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7, ease: EASE }}
            className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-4 lg:justify-start"
          >
            {heroStats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold tracking-tight text-ink">{s.value}</dd>
                <dd className="text-sm text-muted">{s.label}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.7, ease: EASE }}
            className="mt-9 flex flex-col gap-3 xs:flex-row xs:justify-center lg:justify-start"
          >
            <a href="#work" className="btn-accent">
              See my work <FiArrowRight />
            </a>
            <a href="#contact" className="btn-outline">
              Message me
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.9, ease: EASE }}
          className="relative min-w-0"
        >
          <Portrait nx={nx} ny={ny} fine={fine} />
        </motion.div>
      </div>
    </section>
  );
}
