import React from "react";
import { motion } from "framer-motion";
import {
  FiZap,
  FiDatabase,
  FiBarChart2,
  FiCpu,
  FiHeart,
  FiShoppingBag,
} from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import AnimatedIcon from "./AnimatedIcon";
import TiltCard from "./TiltCard";
import { popUp } from "../lib/motion";
import { projects } from "../data/portfolioData";

// Distinct animated icon per project — keyed by title so the icon stays
// attached to its project regardless of display order.
const PROJECT_ICON_BY_TITLE = {
  "Automation Builder": { icon: FiZap, variant: "wiggle" },
  "Airtable Automation Developer": { icon: FiDatabase, variant: "pulse" },
  "QuickBooks Automated Reporting Pipeline": { icon: FiBarChart2, variant: "float" },
  "AI Agents": { icon: FiCpu, variant: "pulse" },
  "Wellness Core AI": { icon: FiHeart, variant: "heartbeat" },
  "Online Pets Buying and Selling Store": { icon: FiShoppingBag, variant: "float" },
};
const DEFAULT_PROJECT_ICON = { icon: FiCpu, variant: "float" };

function ProjectCard({ project, index }) {
  const { icon: ProjectIcon, variant } = PROJECT_ICON_BY_TITLE[project.title] || DEFAULT_PROJECT_ICON;
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      variants={popUp(index)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="h-full"
    >
      <TiltCard className="rounded-3xl p-7 sm:p-8">
        <div className="flex h-full flex-col">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow-violet">
              <AnimatedIcon icon={ProjectIcon} variant={variant} size={22} color="#ffffff" />
            </div>
            <span
              className="font-display text-5xl font-bold leading-none text-transparent transition-colors duration-500 group-hover:text-white/5"
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.14)" }}
            >
              {number}
            </span>
          </div>
          <h3 className="font-display text-xl font-semibold tracking-tight text-fog-50 sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-fog-300">{project.description}</p>
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-fog-200 transition-colors group-hover:border-violet-400/30"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="container py-24 sm:py-32">
      <SectionHeading eyebrow="Built things // 03" title="Selected Projects" />
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
