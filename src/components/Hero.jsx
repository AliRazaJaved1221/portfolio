import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import {
  SiReact,
  SiPython,
  SiJavascript,
  SiTailwindcss,
  SiFastapi,
  SiGooglecloud,
  SiFirebase,
  SiRedux,
  SiGit,
  SiGithub,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiAirtable,
  SiN8N,
  SiZapier,
  SiMake,
} from "react-icons/si";
import { TbBrandOffice, TbGraph } from "react-icons/tb";
import { profile } from "../data/portfolioData";

// Custom SVG for GoHighLevel (GHL)
function GhlIcon({ size = 16, color = "currentColor", className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 14.5L12 6.5L20 14.5" />
      <path d="M7 18.5L12 13.5L17 18.5" />
    </svg>
  );
}

// Custom SVG for FalkorDB Graph Database
function FalkorDbIcon({ size = 16, color = "currentColor", className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="6" cy="6" r="3" fill={color} fillOpacity="0.25" />
      <circle cx="18" cy="6" r="3" fill={color} fillOpacity="0.25" />
      <circle cx="12" cy="18" r="3" fill={color} fillOpacity="0.25" />
      <line x1="8.5" y1="7" x2="15.5" y2="7" />
      <line x1="7.5" y1="8.5" x2="10.5" y2="15.5" />
      <line x1="16.5" y1="8.5" x2="13.5" y2="15.5" />
    </svg>
  );
}

// Marquee Row 1: Core Frameworks, Languages & Cloud
const MARQUEE_ROW_1 = [
  { label: "React.js", Icon: SiReact, color: "#8b5cf6" },
  { label: "Python", Icon: SiPython, color: "#ffa759" },
  { label: "FastAPI", Icon: SiFastapi, color: "#ff6b4a" },
  { label: "JavaScript", Icon: SiJavascript, color: "#f4883a" },
  { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#2dd4bf" },
  { label: "HTML5", Icon: SiHtml5, color: "#f97316" },
  { label: "CSS3", Icon: SiCss3, color: "#38bdf8" },
  { label: "Bootstrap", Icon: SiBootstrap, color: "#a855f7" },
  { label: "Google Cloud", Icon: SiGooglecloud, color: "#60a5fa" },
  { label: "Firebase", Icon: SiFirebase, color: "#f59e0b" },
  { label: "FalkorDB", Icon: FalkorDbIcon, color: "#f43f5e" },
  { label: "Redux", Icon: SiRedux, color: "#a685fa" },
];

// Marquee Row 2: Automation, Workflows & Productivity Tools
const MARQUEE_ROW_2 = [
  { label: "GoHighLevel", Icon: GhlIcon, color: "#22c55e" },
  { label: "n8n", Icon: SiN8N, color: "#fb7185" },
  { label: "Make.com", Icon: SiMake, color: "#a685fa" },
  { label: "Zapier", Icon: SiZapier, color: "#fb923c" },
  { label: "Airtable", Icon: SiAirtable, color: "#facc15" },
  { label: "Git", Icon: SiGit, color: "#f05032" },
  { label: "GitHub", Icon: SiGithub, color: "#f7f5ff" },
  { label: "Microsoft Office", Icon: TbBrandOffice, color: "#ea580c" },
  { label: "Cypher Queries", Icon: TbGraph, color: "#2dd4bf" },
];

const EASE = [0.22, 1, 0.36, 1];
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.25 } },
};
const item = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: EASE } },
};

// Each word of the headline rises out of a mask, one after another.
function MaskedWords({ text, className = "", wordClassName = "", delay = 0 }) {
  const words = text.split(" ");
  return (
    <span className={`inline-block ${className}`}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, delay: delay + i * 0.08, ease: EASE }}
            className={`inline-block ${wordClassName}`}
          >
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function MarqueeRow({ items, reverse = false }) {
  return (
    <div className={`flex w-max gap-4 sm:gap-6 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
      {[...items, ...items].map(({ label, Icon, color }, i) => (
        <div
          key={`${label}-${i}`}
          className="glass-chip flex items-center gap-2 rounded-full px-3.5 py-1.5 text-fog-300 transition-colors hover:text-fog-50"
        >
          <Icon size={15} color={color} />
          <span className="font-mono text-[11px] uppercase tracking-wider">{label}</span>
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  const firstName = profile.name.split(" ")[0];

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-10 sm:pt-32"
    >
      <div className="container grid items-center gap-10 lg:grid-cols-12">
        {/* On phones the 3D core floats above the headline; this keeps room for it. */}
        <div className="h-[30vh] lg:hidden" aria-hidden="true" />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center lg:col-span-7 lg:text-left"
        >
          <motion.div
            variants={item}
            className="glass-chip mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-fog-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint-400" />
            </span>
            Available for new work
          </motion.div>

          <h1 className="font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight text-fog-50 xs:text-5xl sm:text-6xl xl:text-7xl">
            <MaskedWords text={`Hi, I'm ${firstName}.`} delay={0.35} />
            <br />
            <MaskedWords text={profile.role} delay={0.6} wordClassName="text-gradient-animated" />
          </h1>

          <motion.p variants={item} className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-fog-300 sm:text-lg lg:mx-0">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a href="#projects" data-cursor-hover className="btn-primary">
              <span className="flex items-center gap-2">
                View my work <FiArrowUpRight />
              </span>
            </a>
            <a href="#contact" data-cursor-hover className="btn-secondary">
              <span>Get in touch</span>
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-fog-300 lg:justify-start"
          >
            <div className="flex items-center gap-4 text-xl">
              <a href={profile.socials.github} target="_blank" rel="noreferrer" data-cursor-hover aria-label="GitHub" className="transition-all hover:-translate-y-0.5 hover:text-violet-300">
                <FiGithub />
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" data-cursor-hover aria-label="LinkedIn" className="transition-all hover:-translate-y-0.5 hover:text-mint-300">
                <FiLinkedin />
              </a>
              <a href={`mailto:${profile.email}`} data-cursor-hover aria-label="Email" className="transition-all hover:-translate-y-0.5 hover:text-coral-300">
                <FiMail />
              </a>
              <a href={`tel:${profile.phone}`} data-cursor-hover aria-label="Phone" className="transition-all hover:-translate-y-0.5 hover:text-peach-300">
                <FiPhone />
              </a>
            </div>
            <span className="hidden h-4 w-px bg-white/15 sm:block" />
            <span className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider">
              <FiMapPin className="text-coral-400" /> {profile.location}
            </span>
          </motion.div>
        </motion.div>

        {/* Right column is left open for the 3D knowledge core on large screens */}
        <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
      </div>

      {/* Dual marquee tech streams */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="mt-16 flex w-full flex-col gap-3 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)] sm:mt-20"
      >
        <MarqueeRow items={MARQUEE_ROW_1} />
        <MarqueeRow items={MARQUEE_ROW_2} reverse />
      </motion.div>

      <motion.a
        href="#about"
        data-cursor-hover
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="mx-auto mt-10 flex flex-col items-center gap-2 text-fog-400 transition-colors hover:text-fog-50"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/20 pt-1.5">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="h-1.5 w-1 rounded-full bg-fog-200"
          />
        </span>
      </motion.a>
    </section>
  );
}
