import React from "react";
import { motion } from "framer-motion";
import { FiTrendingUp, FiBriefcase, FiBarChart2 } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import AnimatedIcon from "./AnimatedIcon";
import { popUpX } from "../lib/motion";
import { experience } from "../data/portfolioData";

const ROLE_ICONS = [
  { icon: FiTrendingUp, variant: "bounce" }, // current role
  { icon: FiBriefcase, variant: "wiggle" },
  { icon: FiBarChart2, variant: "float" },
];

export default function Experience() {
  return (
    <section id="experience" className="container py-24 sm:py-32">
      <SectionHeading eyebrow="The journey // 04" title="Experience" />

      <div className="relative mt-14 ml-3">
        <div className="absolute top-0 bottom-0 left-0 w-px bg-gradient-to-b from-violet-500/60 via-coral-400/60 to-transparent" />

        {experience.map((role, i) => {
          const { icon, variant } = ROLE_ICONS[i] || ROLE_ICONS[1];
          return (
            <motion.div
              key={role.role + role.org}
              variants={popUpX(i)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              className="relative py-4 pl-10 sm:pl-12"
            >
              {/* Animated icon dot on the timeline */}
              <div className="absolute left-0 top-10 flex h-9 w-9 -translate-x-1/2 ring-4 ring-night-950 items-center justify-center rounded-full bg-gradient-primary shadow-glow-violet">
                <AnimatedIcon icon={icon} variant={variant} size={15} color="#ffffff" />
              </div>

              <div className="glass card-hover max-w-3xl rounded-3xl p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-fog-50">
                    {role.role} <span className="text-fog-400">·</span>{" "}
                    <span className="text-gradient">{role.org}</span>
                  </h3>
                  <p className="glass-chip rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-violet-200">
                    {role.date}
                  </p>
                </div>
                <p className="mt-3 leading-relaxed text-fog-300">{role.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
