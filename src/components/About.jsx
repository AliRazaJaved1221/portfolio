import React, { useState } from "react";
import { motion } from "framer-motion";
import { polaroids, about, aboutCards } from "../data/siteContent";
import { SectionTitle, reveal } from "./Doodles";

const SPOTS = [
  { rotate: -2, x: 0, y: 0 },
  { rotate: 4, x: 18, y: 8 },
  { rotate: -5, x: -16, y: 12 },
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
              key={p.caption}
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
              <img src={p.src} alt="" loading="lazy" className="min-h-0 w-full flex-1 rounded-lg object-cover" draggable="false" />
              <span className="absolute inset-x-3 bottom-2.5 truncate text-center font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{p.caption}</span>
            </motion.button>
          );
        })}
      </div>
      <p className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Click the photo to see the next one</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="container grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <motion.div {...reveal(0)} className="hidden min-w-0 lg:block">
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
              <motion.div key={c.label} {...reveal(i + 2)} className="card p-4 sm:p-5">
                <dd className="font-display text-lg font-semibold leading-tight tracking-tight text-ink sm:text-2xl">{c.value}</dd>
                <dt className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:text-[11px]">{c.label}</dt>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
