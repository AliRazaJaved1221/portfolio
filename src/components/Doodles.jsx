import React from "react";
import { motion } from "framer-motion";

// Hand-drawn pieces shared by every section. All are SVG strokes that
// draw themselves with pathLength, which animates on the GPU-friendly
// stroke-dashoffset and costs very little.

export function Underline({ className = "", delay = 0.2, inView = true }) {
  const anim = { pathLength: 1, opacity: 1 };
  return (
    <svg viewBox="0 0 300 24" fill="none" preserveAspectRatio="none" className={className} aria-hidden="true">
      <motion.path
        d="M4 16 C 60 6, 120 4, 170 9 S 260 18, 296 8"
        stroke="rgb(var(--accent))"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        {...(inView ? { whileInView: anim, viewport: { once: true, amount: 0.8 } } : { animate: anim })}
        transition={{ duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}

export function CurvedArrow({ className = "", flip = false }) {
  return (
    <svg viewBox="0 0 80 50" fill="none" className={className} aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <motion.path
        d="M4 8 C 30 4, 58 14, 66 38"
        stroke="rgb(var(--ink))"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6 }}
      />
      <motion.path
        d="M56 32 L 66 40 L 72 28"
        stroke="rgb(var(--ink))"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.3 }}
      />
    </svg>
  );
}

export function Sparkle({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 2 C 13 8, 16 11, 22 12 C 16 13, 13 16, 12 22 C 11 16, 8 13, 2 12 C 8 11, 11 8, 12 2 Z" fill="currentColor" />
    </svg>
  );
}

// Section heading: small pill label, big heading with one highlighted
// phrase underlined by hand, and a handwritten subtitle.
export function SectionTitle({ label, before, highlight, after = "", note, center = false, className = "" }) {
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      {label && <span className="pill-label">{label}</span>}
      <h2 className="mt-4 font-display text-[clamp(2.1rem,6.5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink">
        {before}{" "}
        <span className="relative inline-block whitespace-nowrap text-accent">
          {highlight}
          <Underline className="absolute -bottom-2 left-0 h-3 w-full sm:-bottom-3 sm:h-4" />
        </span>
        {after}
      </h2>
      {note && (
        <p className={`mt-5 font-hand text-2xl text-muted ${center ? "" : ""}`}>{note}</p>
      )}
    </div>
  );
}

export const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
});
