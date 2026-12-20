import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { numbers } from "../data/siteContent";
import { SectionTitle, Sparkle } from "./Doodles";

// One rolling digit: a column of 0–9 that slides to the right number,
// like an odometer. Only transform changes, so it stays smooth on phones.
function Digit({ d, delay, on }) {
  return (
    <span className="relative inline-block h-[1em] w-[0.62em] overflow-hidden align-top leading-none">
      <motion.span
        className="absolute left-0 top-0 flex flex-col"
        initial={{ y: "0em" }}
        animate={{ y: on ? `-${d}em` : "0em" }}
        transition={{ duration: 1.6, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {Array.from({ length: 10 }, (_, n) => (
          <span key={n} className="block h-[1em] leading-none">{n}</span>
        ))}
      </motion.span>
    </span>
  );
}

function Counter({ value, suffix, label, i }) {
  const ref = useRef(null);
  const on = useInView(ref, { once: true, amount: 0.6 });
  const digits = String(value).split("").map(Number);
  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <div className="flex items-start font-display text-[clamp(3.5rem,12vw,6.5rem)] font-extrabold tracking-[-0.04em] text-ink" aria-label={`${value}${suffix}`}>
        <span aria-hidden="true" className="flex">
          {digits.map((d, k) => (
            <Digit key={k} d={d} on={on} delay={i * 0.12 + k * 0.08} />
          ))}
        </span>
        {suffix && <span aria-hidden="true" className="leading-none text-accent">{suffix}</span>}
        <Sparkle className="ml-1 mt-2 h-5 w-5 text-accent/80" />
      </div>
      <span className="mt-3 h-[2px] w-16 rounded-full bg-line" />
      <p className="mt-3 text-sm font-medium text-muted">{label}</p>
    </div>
  );
}

export default function Numbers() {
  return (
    <section id="numbers" className="relative py-20 sm:py-28">
      <div className="container">
        <SectionTitle before="By the" highlight="numbers" center />
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {numbers.map((n, i) => (
            <Counter key={n.label} {...n} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
