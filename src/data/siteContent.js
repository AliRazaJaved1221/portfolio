// ────────────────────────────────────────────────────────────
// Everything the scrapbook layout shows, built from the facts in
// portfolioData.js. Edit wording, photos and captions here.
// ────────────────────────────────────────────────────────────
import { profile, about, projects, experience, education, certificates } from "./portfolioData";
import { TECH_LOGOS } from "../components/TechLogos";

const img = (name) => `${process.env.PUBLIC_URL}/images/${name}`;

export const images = {
  avatar: img("ali-avatar.webp"),
  contact: img("ali-contact.webp"),
  // The hero portrait. It leans toward the cursor. To make the face
  // actually turn, add photos looking left and right (same pose and
  // background) and fill in `left` and `right`; the hero swaps between
  // them automatically.
  portrait: {
    center: img("ali-hero.webp"),
    left: null,
    right: null,
  },
};

export const firstName = profile.name.split(" ")[0];
export const shortName = profile.name.split(" ").slice(0, 2).join(" ");

const startYear = 2024; // first engineering role (Xeven Solutions, May 2024)
const yearsShipping = Math.max(1, new Date().getFullYear() - startYear);

export const heroStats = [{ value: `${yearsShipping}+`, label: "years shipping" }];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "toolbox", label: "Toolbox" },
];

// Polaroid stack in the About section. Click the front photo to cycle.
export const polaroids = [
  { src: img("polaroid-coat.webp"), caption: "Software Engineer" },
  { src: img("polaroid-coat.webp"), caption: "Full Stack Developer" },
  { src: img("polaroid-coat.webp"), caption: "AI Automation Engineer" },
];

export const aboutCards = about.stats;

// Journey timeline, oldest first. `photo` shows a photo card;
// `icon` draws an illustrated card instead.
export const journey = [
  {
    year: "2020",
    title: education[0].degree.split(" — ")[0],
    org: education[0].org,
    meta: education[0].date,
    note: "Computer science",
    icon: "cap",
  },
  {
    year: "2021",
    title: certificates[1].name,
    org: certificates[1].org,
    meta: certificates[1].date,
    note: "Freelancing",
    icon: "spark",
  },
  {
    year: "2023",
    title: certificates[0].name,
    org: certificates[0].org,
    meta: certificates[0].date,
    note: "Networking",
    icon: "network",
  },
  {
    year: "2024",
    title: experience[1].role,
    org: experience[1].org,
    meta: experience[1].date,
    note: "Frontend engineering",
    photo: img("polaroid-outdoor.webp"),
  },
  {
    year: "2025",
    title: experience[0].role,
    org: experience[0].org,
    meta: experience[0].date,
    note: "AI and full-stack",
    photo: img("polaroid-coat.webp"),
  },
];

// Sticker board: the tech logos from the live site, one draggable tile each.
export const stickers = TECH_LOGOS;

export const numbers = [
  { value: yearsShipping, suffix: "+", label: "Years of engineering" },
  { value: 11, suffix: "", label: "International projects" },
  { value: stickers.length, suffix: "", label: "Tools in the toolbox" },
];

// Project card pictures, by project title. Put an image in
// public/images/projects/ and add its file name here; projects without
// one keep the drawn preview.
export const projectImages = {
  "Automation Builder": "automation-builder.webp",
  "Airtable Automation Developer": "airtable-automation.webp",
  "QuickBooks Automated Reporting Pipeline": "quickbooks-reporting.webp",
  "AI Agents": "ai-agents.webp",
  "Health Chatbot": "health-chatbot.webp",
  "Online Pets Buying and Selling Store": "pets-store.webp",
};
export const projectImage = (title) =>
  projectImages[title] ? `${process.env.PUBLIC_URL}/images/projects/${projectImages[title]}` : null;

export { profile, about, projects, experience };
