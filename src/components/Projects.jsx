import React, { useState } from "react";
import { motion } from "framer-motion";
import { projects, projectImage } from "../data/siteContent";
import { SectionTitle } from "./Doodles";

// Small hand-built previews, one per kind of project, so each card has
// a picture without needing screenshots.
function Preview({ kind }) {
  const box = "relative h-full w-full overflow-hidden rounded-2xl border border-line bg-sand/70";
  if (kind === "flow")
    return (
      <div className={`${box} flex items-center justify-center gap-3 p-6`}>
        {["Trigger", "Filter", "Send"].map((t, i) => (
          <React.Fragment key={t}>
            <div className={`rounded-xl px-3 py-2 text-xs font-semibold shadow-sticker ${i === 1 ? "bg-gradient-primary text-white" : "bg-cream text-ink border border-line"}`}>{t}</div>
            {i < 2 && <div className="h-[2px] w-6 rounded bg-ink/30" />}
          </React.Fragment>
        ))}
      </div>
    );
  if (kind === "chart")
    return (
      <div className={`${box} flex items-end gap-2 p-6`}>
        {[40, 62, 48, 80, 66, 92].map((h, i) => (
          <div key={i} className={`flex-1 rounded-t-md ${i === 5 ? "bg-gradient-primary" : "bg-ink/15"}`} style={{ height: `${h}%` }} />
        ))}
      </div>
    );
  if (kind === "docs")
    return (
      <div className={`${box} flex items-center justify-center p-6`}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="absolute h-24 w-20 rounded-lg bg-cream p-2 shadow-sticker" style={{ transform: `translateX(${(i - 1) * 34}px) rotate(${(i - 1) * 8}deg)` }}>
            <div className="h-1.5 w-10 rounded bg-accent/70" />
            <div className="mt-2 space-y-1.5">
              {[1, 2, 3, 4].map((l) => <div key={l} className="h-1 rounded bg-ink/15" style={{ width: `${90 - l * 12}%` }} />)}
            </div>
          </div>
        ))}
      </div>
    );
  if (kind === "graph")
    return (
      <div className={box}>
        <svg viewBox="0 0 200 120" className="h-full w-full p-4" aria-hidden="true">
          {[[40, 30, 100, 60], [100, 60, 160, 28], [100, 60, 150, 96], [40, 30, 50, 92], [50, 92, 100, 60]].map(([a, b, c, d], i) => (
            <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="rgb(var(--ink) / 0.3)" strokeWidth="2" />
          ))}
          {[[40, 30], [160, 28], [150, 96], [50, 92]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="9" fill="rgb(var(--cream))" stroke="rgb(var(--ink) / 0.4)" strokeWidth="2" />)}
          <circle cx="100" cy="60" r="14" fill="rgb(var(--accent))" />
        </svg>
      </div>
    );
  if (kind === "chat")
    return (
      <div className={`${box} flex flex-col justify-center gap-2 p-6`}>
        <div className="max-w-[70%] rounded-2xl rounded-bl-sm bg-cream px-3 py-2 text-xs text-ink shadow-sticker">How can I sleep better?</div>
        <div className="ml-auto max-w-[75%] rounded-2xl rounded-br-sm bg-gradient-primary px-3 py-2 text-xs text-white">Here are three small habits…</div>
        <div className="flex gap-1 pl-2">{[0, 1, 2].map((d) => <span key={d} className="h-1.5 w-1.5 rounded-full bg-ink/30" />)}</div>
      </div>
    );
  return (
    <div className={`${box} grid grid-cols-3 gap-2 p-5`}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="rounded-lg bg-cream p-1.5 shadow-sticker">
          <div className={`aspect-square rounded-md ${i === 1 ? "bg-accent/70" : "bg-sand"}`} />
          <div className="mt-1 h-1 w-3/4 rounded bg-ink/15" />
        </div>
      ))}
    </div>
  );
}

function kindFor(p) {
  const t = `${p.title} ${p.tags.join(" ")}`.toLowerCase();
  if (t.includes("quickbooks")) return "docs";
  if (t.includes("airtable automation") || t.includes("shopify")) return "chart";
  if (t.includes("falkordb") || t.includes("agent")) return "graph";
  if (t.includes("wellness") || t.includes("health")) return "chat";
  if (t.includes("store") || t.includes("shop")) return "shop";
  return "flow";
}

function ProjectCard({ p, i }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="group flex flex-col rounded-3xl border border-line bg-cream p-3 shadow-card transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-lift"
    >
      <div className="aspect-[16/10]">
        {projectImage(p.title) ? (
          <img src={projectImage(p.title)} alt={`${p.title} preview`} loading="lazy" className="h-full w-full rounded-2xl border border-line object-cover" />
        ) : (
          <Preview kind={kindFor(p)} />
        )}
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{p.tags[0]}</span>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight text-ink">{p.title}</h3>
        <p className={`mt-2 text-[15px] leading-relaxed ${open ? "" : "line-clamp-3"}`}>{p.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tags.slice(1, 4).map((t) => (
            <span key={t} className="rounded-full border border-line bg-sand/60 px-2.5 py-0.5 font-mono text-[11px] text-muted">{t}</span>
          ))}
        </div>
        <button type="button" onClick={() => setOpen((o) => !o)} className="mt-auto self-start pt-5 text-sm font-medium text-ink transition-colors hover:text-accent">
          {open ? "Show less" : "Read more"} <span aria-hidden="true">→</span>
        </button>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div className="container">
        <SectionTitle label="Selected work" before="Selected" highlight="projects" note="Client and product work across automation, data and AI." />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
