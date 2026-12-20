import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiShuffle } from "react-icons/fi";
import { stickers } from "../data/siteContent";
import { SectionTitle } from "./Doodles";

function shuffled(n) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Lays stickers out on a loose grid with some jitter, so they look
// scattered but never pile up or leave the board.
function layout(w, widths, seedOrder) {
  const pad = w < 640 ? 14 : 28;
  const avg = widths.reduce((t, x) => t + x, 0) / Math.max(1, widths.length);
  const cols = Math.max(3, Math.min(9, Math.floor((w - pad * 2) / (avg + (w < 640 ? 10 : 40)))));
  const rowH = w < 640 ? 96 : 120;
  const cellW = (w - pad * 2) / cols;
  const n = widths.length;
  const rows = Math.ceil(n / cols);
  const pos = new Array(n);
  seedOrder.forEach((stickerIdx, cell) => {
    const c = cell % cols;
    const r = Math.floor(cell / cols);
    const sw = widths[stickerIdx] || 64;
    const jx = (Math.random() - 0.5) * Math.max(0, cellW - sw) * 0.8;
    const jy = (Math.random() - 0.5) * rowH * 0.35;
    const x = Math.min(Math.max(pad, pad + c * cellW + (cellW - sw) / 2 + jx), w - pad - sw);
    pos[stickerIdx] = { x, y: pad + r * rowH + rowH * 0.2 + jy, rotate: (Math.random() - 0.5) * 6 };
  });
  return { pos, h: pad * 2 + rows * rowH };
}

export default function Toolbox() {
  const boardRef = useRef(null);
  const itemRefs = useRef([]);
  const [state, setState] = useState({ pos: [], h: 420 });
  const [ready, setReady] = useState(false);

  const arrange = useCallback(() => {
    const board = boardRef.current;
    if (!board) return;
    const widths = itemRefs.current.map((el) => (el ? el.offsetWidth : 64));
    setState(layout(board.offsetWidth, widths, shuffled(stickers.length)));
    setReady(true);
  }, []);

  useLayoutEffect(() => {
    arrange();
  }, [arrange]);

  useEffect(() => {
    let last = boardRef.current ? boardRef.current.offsetWidth : 0;
    const ro = new ResizeObserver(() => {
      const w = boardRef.current ? boardRef.current.offsetWidth : 0;
      if (Math.abs(w - last) > 40) {
        last = w;
        arrange();
      }
    });
    if (boardRef.current) ro.observe(boardRef.current);
    return () => ro.disconnect();
  }, [arrange]);

  return (
    <section id="toolbox" className="relative py-20 sm:py-28">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle label="Toolbox" before="Skills &" highlight="tools" />
          <button type="button" onClick={arrange} className="btn-outline !py-2.5 text-sm">
            Shuffle <FiShuffle />
          </button>
        </div>

        <div
          ref={boardRef}
          className="dot-grid relative mt-10 overflow-hidden rounded-3xl border border-line bg-cream/60 shadow-card"
          style={{ height: state.h, transition: "height 0.4s ease" }}
        >
          {stickers.map(({ label, Icon, color }, i) => {
            const p = state.pos[i] || { x: 0, y: 0, rotate: 0 };
            return (
              <motion.div
                key={label}
                ref={(el) => (itemRefs.current[i] = el)}
                drag
                dragConstraints={boardRef}
                dragElastic={0.12}
                dragMomentum={false}
                whileDrag={{ scale: 1.1, zIndex: 30, rotate: 0, cursor: "grabbing" }}
                whileHover={{ scale: 1.06 }}
                initial={false}
                animate={{ x: p.x, y: p.y, rotate: p.rotate, opacity: ready ? 1 : 0 }}
                transition={{ type: "spring", stiffness: 170, damping: 16, mass: 0.8, delay: ready ? (i % 8) * 0.015 : 0 }}
                className="absolute left-0 top-0 flex w-[78px] cursor-grab select-none flex-col items-center gap-1.5 rounded-2xl border border-line bg-sand px-1.5 pb-2 pt-3 shadow-sticker sm:w-24 sm:pt-3.5"
                style={{ touchAction: "none" }}
              >
                <Icon size={28} color={color} aria-hidden="true" />
                <span className="text-center text-[10.5px] font-medium leading-tight text-ink/85 sm:text-xs">{label}</span>
              </motion.div>
            );
          })}
        </div>
        <p className="mt-4 text-right font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Drag the logos around, or press Shuffle</p>
      </div>
    </section>
  );
}
