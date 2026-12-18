import React, { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

// A glass card that tilts in 3D toward the pointer, with a soft glare
// that follows the cursor across its surface. Touch devices and
// reduced-motion users get a flat card.
export default function TiltCard({ children, className = "", max = 9, depth = 28, as = "div" }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 220, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 220, damping: 20 });

  function onMove(e) {
    if (reduced || e.pointerType === "touch") return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mx.set(x);
    my.set(y);
    ref.current.style.setProperty("--gx", `${x * 100}%`);
    ref.current.style.setProperty("--gy", `${y * 100}%`);
  }
  function onLeave() {
    mx.set(0.5);
    my.set(0.5);
  }

  const Comp = motion[as] || motion.div;

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <Comp
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={reduced ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`glass group relative h-full overflow-hidden ${className}`}
      >
        <div className="tilt-glare pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="relative h-full" style={reduced ? undefined : { transform: `translateZ(${depth}px)` }}>
          {children}
        </div>
      </Comp>
    </div>
  );
}
