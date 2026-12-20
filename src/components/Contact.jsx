import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiCopy, FiCheck, FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import { profile, images } from "../data/siteContent";
import { Underline } from "./Doodles";
import ContactForm from "./ContactForm";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { href: `mailto:${profile.email}`, label: "Email", Icon: FiMail },
    { href: profile.socials.linkedin, label: "LinkedIn", Icon: FiLinkedin, ext: true },
    { href: profile.socials.github, label: "GitHub", Icon: FiGithub, ext: true },
    { href: `tel:${profile.phone.replace(/\s/g, "")}`, label: "Call", Icon: FiPhone },
  ];

  return (
    <section id="contact" className="relative pb-16 pt-20 sm:pb-24 sm:pt-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid grid-cols-1 overflow-hidden rounded-[32px] border border-line bg-gradient-to-br from-cream via-cream to-sand px-6 py-12 shadow-lift sm:px-12 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:px-16"
        >
          <div className="relative z-10 min-w-0">
            <span className="pill-label">Contact</span>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,6vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.035em] text-ink">
              Let's build something <span className="text-gradient">together</span>
            </h2>
            <Underline className="mt-5 w-24" />
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Have a product to build, a workflow to automate or an AI feature in mind? Send me a message and let's talk it through.
            </p>

            <div className="mt-8 flex max-w-full flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className="min-w-0 break-all font-display text-lg font-medium text-ink transition-colors hover:text-accent sm:text-xl">
                {profile.email}
              </a>
              <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-sm text-ink/85 transition-colors hover:border-accent/60 hover:bg-white/[0.06]" aria-live="polite">
                {copied ? <><FiCheck /> Copied</> : <><FiCopy /> Copy</>}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {links.map(({ href, label, Icon, ext }) => (
                <a
                  key={label}
                  href={href}
                  {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}
                  className={label === "Email" ? "btn-accent !px-5 !py-2.5 text-sm" : "btn-outline !px-5 !py-2.5 text-sm"}
                >
                  <Icon /> {label}
                </a>
              ))}
            </div>
          </div>

          <div className="relative mt-10 flex items-end justify-center lg:mt-0">
            {/* The photo stays inside the card: it sits on the card's bottom
                edge (phones under the text, desktop on the right), sized so
                it never rises past the top. A soft glow sits behind it. */}
            <div aria-hidden="true" className="absolute inset-x-0 bottom-[-3rem] top-0 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.3),transparent)] sm:bottom-[-3.5rem]" />
            <div className="relative -mb-12 w-[min(62%,240px)] sm:-mb-14 lg:w-[min(100%,280px)]">
              <motion.img
                src={images.contact}
                alt=""
                loading="lazy"
                width="451"
                height="649"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="block w-full drop-shadow-[0_24px_40px_rgba(0,0,0,0.6)]"
              />
            </div>
          </div>
        </motion.div>
        <ContactForm />
      </div>
    </section>
  );
}
