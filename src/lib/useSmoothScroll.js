import { useEffect } from "react";
import Lenis from "lenis";
import { prefersReducedMotion } from "./webgl";

// Buttery inertial scrolling for mouse and trackpad (touch keeps the
// native feel), plus smooth in-page anchor jumps that land clear of the
// fixed navbar. Skipped entirely when the OS asks for reduced motion.
export default function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) {
      document.documentElement.style.scrollBehavior = "smooth";
      return undefined;
    }
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      anchors: { offset: -88 },
    });
    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);
}
