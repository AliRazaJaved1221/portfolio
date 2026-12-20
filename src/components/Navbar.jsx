import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { images, firstName, navLinks } from "../data/siteContent";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className={`container flex items-center justify-between transition-all duration-300 ${
          scrolled ? "mt-3 rounded-full border border-line bg-cream/95 py-2 shadow-card" : "mt-0 border border-transparent py-4"
        }`}
      >
        <a href="#hero" className="flex items-center gap-2.5" aria-label="Back to top">
          <img src={images.avatar} alt="" width="36" height="36" className="h-9 w-9 rounded-full border-2 border-cream object-cover shadow-sm" />
          <span className="font-display text-xl font-bold tracking-tight text-ink">
            {firstName.toLowerCase()}
            <span className="text-accent">.</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="group relative rounded-full px-3 py-2 text-sm font-medium text-ink/75 transition-colors hover:text-ink">
                {l.label}
                <span className="absolute inset-x-3 bottom-1 h-[2px] origin-left scale-x-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn-accent hidden !px-5 !py-2 text-sm md:inline-flex">
          Let's chat <span aria-hidden="true">✦</span>
        </a>

        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-line bg-cream text-xl text-ink md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="container mt-2 md:hidden"
          >
            <div className="flex flex-col gap-1 rounded-3xl border border-line bg-cream p-3 shadow-lift">
              {navLinks.map((l) => (
                <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 font-medium text-ink hover:bg-sand/60">
                  {l.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="btn-accent mt-1">
                Let's chat ✦
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
