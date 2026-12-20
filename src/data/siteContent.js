// ────────────────────────────────────────────────────────────
// Everything the scrapbook layout shows, built from the facts in
// portfolioData.js. Edit wording, photos and captions here.
// ────────────────────────────────────────────────────────────
import { profile, about, skillGroups, projects, experience, education, certificates } from "./portfolioData";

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
  { id: "milestones", label: "Milestones" },
];

// Polaroid stack in the About section. Click the front photo to cycle.
export const polaroids = [
  { src: img("polaroid-coat.webp"), caption: `${experience[0].role} @ ${experience[0].org}` },
  { src: img("polaroid-outdoor.webp"), caption: "Automation and AI" },
  { src: img("polaroid-park.webp"), caption: `Based in ${profile.location.split(",")[0]}` },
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

// Sticker board: every skill becomes a draggable sticker.
export const stickers = skillGroups.flatMap((g) => g.skills.map((s) => s.name));

export const milestones = [
  { icon: "briefcase", title: experience[0].org, text: `${experience[0].role} since ${experience[0].date.split(" — ")[0]}`, href: "#journey" },
  { icon: "rocket", title: experience[1].org, text: `${experience[1].role}, React.js e-commerce`, href: "#journey" },
  { icon: "cap", title: "BSCS graduate", text: `${education[0].org}, ${education[0].date.slice(-4)}`, href: "#journey" },
  { icon: "network", title: certificates[0].name, text: certificates[0].org, href: "#journey" },
  { icon: "brain", title: "AI agents", text: "Knowledge retrieval with FalkorDB and Cypher", href: "#work" },
  { icon: "bolt", title: "Automation", text: "GHL, Make.com, n8n and Zapier workflows", href: "#work" },
  { icon: "heart", title: "Health Chatbot", text: "Health chat and document processing", href: "#work" },
  { icon: "spark", title: certificates[1].name, text: certificates[1].org, href: "#journey" },
];

export const numbers = [
  { value: yearsShipping, suffix: "+", label: "Years of engineering" },
  { value: stickers.length, suffix: "", label: "Tools in the toolbox" },
];

// Project card pictures, by project title. Put an image in
// public/images/projects/ and add its file name here; projects without
// one keep the drawn preview.
export const projectImages = {
  "Automation Builder": null,
  "Airtable Automation Developer": null,
  "QuickBooks Automated Reporting Pipeline": null,
  "AI Agents": null,
  "Health Chatbot": null,
  "Online Pets Buying and Selling Store": null,
};
export const projectImage = (title) =>
  projectImages[title] ? `${process.env.PUBLIC_URL}/images/projects/${projectImages[title]}` : null;

export { profile, about, projects, experience };
