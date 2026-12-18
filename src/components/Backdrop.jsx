import React from "react";

// CSS-only layer that sits under the 3D canvas. It paints instantly
// (before three.js loads), and stays as the full background on devices
// without WebGL: deep night gradient, soft aurora glows, a faint
// perspective grid and a vignette that keeps text contrast high.
export default function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-night-950">
      <div className="absolute -top-40 left-1/2 h-[42rem] w-[60rem] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[140px]" />
      <div className="absolute top-1/3 -right-40 h-[30rem] w-[30rem] rounded-full bg-coral-500/15 blur-[130px] animate-blob-slow" />
      <div className="absolute bottom-0 -left-32 h-[28rem] w-[28rem] rounded-full bg-mint-500/10 blur-[120px] animate-blob-slower" />

      {/* Perspective floor grid */}
      <div className="absolute inset-x-0 bottom-0 h-[55vh] [perspective:600px]">
        <div
          className="absolute inset-0 origin-bottom [transform:rotateX(62deg)] opacity-[0.18] [mask-image:linear-gradient(to_top,black,transparent_85%)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(166,133,250,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(166,133,250,0.6) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,4,11,0.85)_100%)]" />
    </div>
  );
}
