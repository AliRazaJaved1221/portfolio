import React from "react";
import { motion } from "framer-motion";

// Shared pieces: an animated underline bar and the section heading.

export function Underline({ className = "", delay = 0.2, inView = true }) {
  const anim = { scaleX: 1 };
  return (
    <motion.span
      aria-hidden="true"
      className={`block h-[3px] origin-left rounded-full bg-gradient-primary ${className}`}
      initial={{ scaleX: 0 }}
      {...(inView ? { whileInView: anim, viewport: { once: true, amount: 0.8 } } : { animate: anim })}
      transition={{ duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] }}
    />
  );
}

// Small label, a large heading with one highlighted phrase, and an
// optional one-line subtitle.
export function SectionTitle({ label, before, highlight, after = "", note, center = false, className = "" }) {
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      {label && <span className="pill-label">{label}</span>}
      <h2 className="mt-4 font-display text-[clamp(2rem,6vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">
        {before} <span className="text-gradient">{highlight}</span>
        {after}
      </h2>
      <Underline className={`mt-5 w-24 ${center ? "mx-auto" : ""}`} />
      {note && <p className="mt-5 max-w-xl text-base text-muted sm:text-lg" style={center ? { marginInline: "auto" } : undefined}>{note}</p>}
    </div>
  );
}

export const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
});
