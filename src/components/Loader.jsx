import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { images } from "../data/siteContent";
import { prefersReducedMotion } from "../lib/a11y";

// Short intro: avatar, a handwritten hello and a thin progress line.
// Shown once per visit (sessionStorage) so going back and forth between
// pages doesn't replay it, and skipped for reduced-motion users.
export default function Loader() {
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem("introSeen") && !prefersReducedMotion();
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!show) return undefined;
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => {
      setShow(false);
      try {
        sessionStorage.setItem("introSeen", "1");
      } catch {}
    }, 1500);
    return () => {
      clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-paper"
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
        >
          <div className="relative">
            <motion.img
              src={images.avatar}
              alt=""
              width="112"
              height="112"
              className="h-28 w-28 rounded-full border-4 border-cream object-cover shadow-lift"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            />
            <motion.span
              className="absolute -right-24 -top-6 rounded-2xl rounded-bl-sm bg-cream px-3 py-1.5 font-hand text-2xl text-ink shadow-card"
              initial={{ opacity: 0, y: 8, rotate: -6 }}
              animate={{ opacity: 1, y: 0, rotate: -4 }}
              transition={{ delay: 0.35, type: "spring", stiffness: 300, damping: 16 }}
            >
              salaam! <span className="inline-block origin-bottom-right animate-wave">👋</span>
            </motion.span>
          </div>
          <div className="mt-8 h-[3px] w-40 overflow-hidden rounded-full bg-line">
            <div className="h-full w-full origin-left animate-loader-bar rounded-full bg-accent" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
