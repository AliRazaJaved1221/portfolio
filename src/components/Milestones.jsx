import React from "react";
import { motion } from "framer-motion";
import { FiArrowDownRight } from "react-icons/fi";
import { milestones } from "../data/siteContent";
import { SectionTitle } from "./Doodles";
import Icon from "./Icons";

export default function Milestones() {
  return (
    <section id="milestones" className="relative py-20 sm:py-28">
      <div className="container">
        <SectionTitle label="Milestones" before="The" highlight="wall of wins" center note="roles, certificates and the work I'm proud of" className="mx-auto max-w-3xl" />
        <div className="mt-14 grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {milestones.map((m, i) => (
            <motion.a
              key={m.title}
              href={m.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col items-center rounded-3xl border border-dashed border-ink/20 bg-cream px-5 pb-7 pt-7 text-center shadow-card transition-[border-color,box-shadow] duration-300 hover:border-accent/60 hover:shadow-lift"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sand text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                <Icon name={m.icon} size={26} />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold leading-snug tracking-tight text-ink">{m.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed">{m.text}</p>
              <span className="mt-5 grid h-9 w-9 place-items-center rounded-full border border-line text-ink transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                <FiArrowDownRight />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
