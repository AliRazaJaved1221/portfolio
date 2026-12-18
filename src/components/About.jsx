import React from "react";
import { motion } from "framer-motion";
import { FiBriefcase, FiMapPin } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import AnimatedIcon from "./AnimatedIcon";
import TiltCard from "./TiltCard";
import { popUp } from "../lib/motion";
import { about, profile } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="container py-24 sm:py-32">
      <SectionHeading eyebrow="Say hello // 01" title="About" />

      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-5">
        {/* Bio Text */}
        <motion.div
          variants={popUp(0)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="space-y-4 md:col-span-3"
        >
          {/* Waving hello beside the bio heading */}
          <div className="flex items-center gap-3 mb-2">
            <AnimatedIcon emoji="👋" variant="wave" size={30} />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet-300">
              Hey there!
            </span>
          </div>

          {about.bio.map((p, i) => (
            <p key={i} className="text-lg leading-relaxed text-fog-200">
              {p}
            </p>
          ))}
        </motion.div>

        {/* Stats card with animated icons */}
        <motion.div
          variants={popUp(1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="md:col-span-2"
        >
          <TiltCard className="rounded-3xl p-6" max={7} depth={20}>
          <div className="flex items-center gap-2 mb-4">
            <AnimatedIcon icon={FiBriefcase} variant="bounce" size={18} color="#ff6b4a" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-coral-500">
              System readout
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-6">
            {about.stats.map((s) => (
              <div key={s.label}>
                <dt className="font-mono text-[11px] uppercase tracking-wide text-fog-300">
                  {s.label}
                </dt>
                <dd className="mt-1 font-display text-xl font-semibold text-fog-50 sm:text-2xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Location */}
          <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4">
            <AnimatedIcon icon={FiMapPin} variant="bounce" size={16} color="#8b5cf6" />
            <span className="text-sm text-fog-300">{profile.location}</span>
          </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
