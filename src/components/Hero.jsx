import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { images, firstName, profile, heroStats } from "../data/siteContent";
import { Underline, CurvedArrow, Sparkle } from "./Doodles";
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
  const rotateY = useTransform(sx, [-1, 1], [-9, 9]);
  const rotateX = useTransform(sy, [-1, 1], [5, -5]);
  const rotateZ = useTransform(sx, [-1, 1], [-2, 2]);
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
        className="absolute inset-x-[6%] bottom-0 top-[14%] rounded-[46%_54%_42%_58%/55%_45%_55%_45%] bg-sand"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: dotX }}
        className="absolute right-[2%] top-[22%] h-[22%] w-[22%] rounded-full bg-accent/85"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: blobY }}
        className="absolute bottom-[12%] left-[-2%] h-[14%] w-[14%] rounded-full border-[3px] border-dashed border-accent/60"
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
          className="absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-[0_20px_30px_rgba(60,40,20,0.25)]"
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
            initial={{ opacity: 0, y: 10, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-hand text-[1.75rem] text-accent sm:text-3xl"
          >
            Hi there, I'm <span className="inline-block origin-bottom-right animate-wave">👋</span>
          </motion.p>

          <h1 className="relative mt-1 inline-block font-display text-[clamp(3.4rem,15vw,8.5rem)] font-extrabold leading-[0.92] tracking-[-0.05em] text-ink">
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
            >
              {firstName}
              <span className="text-accent">.</span>
            </motion.span>
            <Underline inView={false} delay={0.9} className="absolute -bottom-3 left-[2%] h-5 w-[92%] sm:-bottom-4 sm:h-6" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7, ease: EASE }}
            className="mx-auto mt-8 max-w-xl text-base leading-relaxed sm:text-lg lg:mx-0"
          >
            <strong className="font-semibold text-ink">{profile.role}</strong>
            <Sparkle className="mx-1.5 inline-block h-3.5 w-3.5 -translate-y-px text-accent" />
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
                <dd className="font-display text-3xl font-bold tracking-tight text-ink">{s.value}</dd>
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
          <div className="pointer-events-none absolute -top-2 left-0 z-10 hidden -rotate-6 sm:block lg:-left-6 lg:top-6">
            <p className="font-hand text-2xl leading-tight text-accent">
              {fine ? (
                <>move your cursor,<br />I'll lean in!</>
              ) : (
                <>that's me,<br />say salaam!</>
              )}
            </p>
            <CurvedArrow className="ml-16 mt-1 h-10 w-16" />
          </div>
          <Portrait nx={nx} ny={ny} fine={fine} />
        </motion.div>
      </div>
    </section>
  );
}
