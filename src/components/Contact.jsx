import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiCopy, FiCheck, FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import { profile, images } from "../data/siteContent";
import { Underline } from "./Doodles";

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
    <section id="contact" className="relative pb-16 pt-28 sm:pb-24 sm:pt-36">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid grid-cols-1 rounded-[40px] bg-ink px-6 py-12 text-paper sm:px-12 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:px-16"
        >
          <div className="relative z-10 min-w-0">
            <span className="inline-flex rounded-full border border-paper/20 px-3.5 py-1 text-xs font-medium text-paper/80">Contact</span>
            <h2 className="mt-5 font-display text-[clamp(2.3rem,7vw,4.5rem)] font-extrabold leading-[1] tracking-[-0.04em]">
              Let's build something{" "}
              <span className="relative inline-block text-accent">
                together
                <Underline className="absolute -bottom-2 left-0 h-3 w-full sm:h-4" />
              </span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-paper/70 sm:text-lg">
              Have a product to build, a workflow to automate or an AI feature in mind? Send me a message and let's talk it through.
            </p>

            <div className="mt-8 flex max-w-full flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className="min-w-0 break-all font-display text-lg font-semibold text-paper underline decoration-accent decoration-2 underline-offset-[6px] sm:text-xl">
                {profile.email}
              </a>
              <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 rounded-full border border-paper/25 px-3 py-1.5 text-sm text-paper/85 transition-colors hover:bg-paper hover:text-ink" aria-live="polite">
                {copied ? <><FiCheck /> Copied</> : <><FiCopy /> Copy</>}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {links.map(({ href, label, Icon, ext }) => (
                <a
                  key={label}
                  href={href}
                  {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                    label === "Email" ? "bg-accent text-white" : "border border-paper/25 text-paper hover:bg-paper hover:text-ink"
                  }`}
                >
                  <Icon /> {label}
                </a>
              ))}
            </div>
          </div>

          <div className="relative mt-12 lg:mt-0">
            {/* Phones: the photo sits under the text, flush with the banner's
                bottom edge. Desktop: it stands at the bottom right and rises
                above the banner's top edge. */}
            <div className="relative mx-auto -mb-12 w-[min(80%,300px)] sm:-mb-14 lg:absolute lg:bottom-[-3.5rem] lg:left-1/2 lg:mb-0 lg:w-[400px] lg:-translate-x-1/2">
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
                className="block w-full drop-shadow-[0_20px_30px_rgba(0,0,0,0.35)]"
              />
              <div className="absolute -left-2 top-[6%] lg:-left-16">
                <motion.span
                  initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, type: "spring", stiffness: 260, damping: 14 }}
                  className="block whitespace-nowrap rounded-2xl rounded-br-sm bg-cream px-3.5 py-1.5 font-hand text-2xl text-ink shadow-lift"
                >
                  say salaam! 👋
                </motion.span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
