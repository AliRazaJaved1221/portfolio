import { useEffect } from "react";
import Lenis from "lenis";
import { prefersReducedMotion } from "./a11y";

// Inertial scrolling for mouse and trackpad only. Phones and tablets keep
// their native scrolling, which is already smooth and costs nothing, and
// reduced-motion users get plain native scrolling too.
export default function useSmoothScroll() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer || prefersReducedMotion()) {
      document.documentElement.style.scrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
      return undefined;
    }
    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      anchors: { offset: -88 },
      autoRaf: true,
    });
    return () => lenis.destroy();
  }, []);
}
