import React from "react";
import { motion } from "framer-motion";
import { popUp } from "../lib/motion";

// Eyebrow like "Toolbelt // 02" is split into a label and an index number,
// shown as a large outlined numeral beside the title.
export default function SectionHeading({ eyebrow, title, align = "left" }) {
  const [label, index] = eyebrow.split("//").map((s) => s.trim());
  const centered = align === "center";

  return (
    <div className={centered ? "text-center" : ""}>
      <motion.div
        variants={popUp(0, 0, 0)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
        className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        {index && (
          <span className="font-mono text-xs text-violet-300/80">{index}</span>
        )}
        <span className="h-px w-10 bg-gradient-to-r from-violet-400 to-coral-400" />
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-fog-300">{label}</span>
      </motion.div>
      <motion.h2
        variants={popUp(0, 0, 0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
        className="mt-4 font-display text-[2rem] font-bold tracking-tight xs:text-4xl text-fog-50 sm:text-5xl"
      >
        {title}
        <span className="text-gradient">.</span>
      </motion.h2>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`underline-grow mt-5 block h-px w-full max-w-xs bg-gradient-to-r ${
          centered
            ? "mx-auto from-transparent via-violet-400/70 to-transparent"
            : "from-violet-400/70 via-coral-400/40 to-transparent"
        }`}
      />
    </div>
  );
}
