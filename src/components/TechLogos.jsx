import React from "react";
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

// The same logos and colors as the tech strip on the live site (main).

function GhlIcon({ size = 16, color = "currentColor", className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 14.5L12 6.5L20 14.5" />
      <path d="M7 18.5L12 13.5L17 18.5" />
    </svg>
  );
}

function FalkorDbIcon({ size = 16, color = "currentColor", className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="6" cy="6" r="3" fill={color} fillOpacity="0.25" />
      <circle cx="18" cy="6" r="3" fill={color} fillOpacity="0.25" />
      <circle cx="12" cy="18" r="3" fill={color} fillOpacity="0.25" />
      <line x1="8.5" y1="7" x2="15.5" y2="7" />
      <line x1="7.5" y1="8.5" x2="10.5" y2="15.5" />
      <line x1="16.5" y1="8.5" x2="13.5" y2="15.5" />
    </svg>
  );
}

export const TECH_LOGOS = [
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
