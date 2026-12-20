import React, { useState } from "react";
import { motion } from "framer-motion";
import { polaroids, about, aboutCards } from "../data/siteContent";
import { SectionTitle, CurvedArrow, reveal } from "./Doodles";

const SPOTS = [
  { rotate: -3, x: 0, y: 0 },
  { rotate: 6, x: 26, y: 10 },
  { rotate: -9, x: -24, y: 16 },
];

function PolaroidStack() {
  const [order, setOrder] = useState(polaroids.map((_, i) => i));
  const [leaving, setLeaving] = useState(null);

  const next = () => {
    if (leaving !== null) return;
    const front = order[0];
    setLeaving(front);
    setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setLeaving(null);
    }, 320);
  };

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]">
      <div className="relative aspect-[4/5]">
        {polaroids.map((p, i) => {
          const depth = order.indexOf(i);
          const spot = SPOTS[depth] || SPOTS[SPOTS.length - 1];
          const isLeaving = leaving === i;
          return (
            <motion.button
              type="button"
              key={p.src}
              onClick={depth === 0 ? next : undefined}
              tabIndex={depth === 0 ? 0 : -1}
              aria-label={depth === 0 ? `Photo: ${p.caption}. Show next photo` : undefined}
              aria-hidden={depth !== 0}
              className={`polaroid absolute inset-0 flex flex-col text-left ${depth === 0 ? "cursor-pointer" : "cursor-default"}`}
              style={{ zIndex: polaroids.length - depth }}
              animate={
                isLeaving
                  ? { x: "70%", y: -20, rotate: 14, scale: 0.98 }
                  : { x: spot.x, y: spot.y, rotate: spot.rotate, scale: 1 - depth * 0.03 }
              }
              whileHover={depth === 0 ? { y: -6, rotate: spot.rotate - 1 } : undefined}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
            >
              <img src={p.src} alt="" loading="lazy" className="min-h-0 w-full flex-1 rounded-[3px] object-cover" draggable="false" />
              <span className="absolute inset-x-3 bottom-2 truncate text-center font-hand text-xl text-ink">{p.caption}</span>
            </motion.button>
          );
        })}
      </div>
      <div className="mt-10 flex items-center justify-center gap-2 font-hand text-xl text-accent">
        <CurvedArrow className="h-7 w-10 -rotate-[100deg]" />
        tap the photo to flip through
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="container grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <motion.div {...reveal(0)} className="min-w-0">
          <PolaroidStack />
        </motion.div>

        <div className="min-w-0">
          <SectionTitle label="About me" before="A little" highlight="about me" />
          <motion.div {...reveal(1)} className="mt-8 space-y-4 text-base leading-relaxed sm:text-[17px]">
            {about.bio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </motion.div>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            {aboutCards.map((c, i) => (
              <motion.div key={c.label} {...reveal(i + 2)} className="rounded-2xl border border-line bg-cream p-4 shadow-card sm:p-5">
                <dd className="font-display text-lg font-bold leading-tight tracking-tight text-accent sm:text-2xl">{c.value}</dd>
                <dt className="mt-1 text-xs text-muted sm:text-sm">{c.label}</dt>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
