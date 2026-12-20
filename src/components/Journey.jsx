import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { journey, images } from "../data/siteContent";
import { SectionTitle, CurvedArrow } from "./Doodles";
import Icon from "./Icons";

// Builds one smooth, winding path through the given points.
function buildPath(points, top, bottom) {
  if (!points.length) return "";
  const pts = [{ x: points[0].x, y: top }, ...points, { x: points[points.length - 1].x, y: bottom }];
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const my = (b.y - a.y) / 2;
    d += ` C ${a.x} ${a.y + my}, ${b.x} ${b.y - my}, ${b.x} ${b.y}`;
  }
  return d;
}

function Photo({ item, side }) {
  const tilt = side === "left" ? -4 : 4;
  return (
    <div className="relative mx-auto w-[min(100%,250px)]" style={{ transform: `rotate(${tilt}deg)` }}>
      <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]" />
      <div className="polaroid">
        {item.photo ? (
          <img src={item.photo} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-[3px] object-cover" />
        ) : (
          <div className="grid aspect-[4/5] w-full place-items-center rounded-[3px] bg-sand/80 paper-texture">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-cream text-accent shadow-sticker">
              <Icon name={item.icon} size={36} />
            </span>
          </div>
        )}
        <span className="absolute inset-x-3 bottom-2 truncate text-center font-hand text-xl text-ink">{item.note}</span>
      </div>
    </div>
  );
}

function Card({ item }) {
  return (
    <div className="rounded-2xl border border-line bg-cream p-5 shadow-card sm:p-6">
      <p className="font-hand text-3xl leading-none text-accent">{item.year}</p>
      <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-ink">{item.title}</h3>
      <p className="mt-1 text-[15px] text-ink/75">{item.org}</p>
      <p className="mt-3 text-sm text-muted">{item.meta}</p>
    </div>
  );
}

export default function Journey() {
  const wrapRef = useRef(null);
  const rowRefs = useRef([]);
  const pathRef = useRef(null);
  const [geo, setGeo] = useState({ w: 0, h: 0, points: [], d: "" });
  const [reached, setReached] = useState(-1);

  const measure = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const w = wrap.offsetWidth;
    const h = wrap.offsetHeight;
    const desktop = w >= 768;
    const points = rowRefs.current.filter(Boolean).map((el, i) => {
      const y = el.offsetTop + el.offsetHeight / 2;
      const sway = desktop ? (i % 2 ? 1 : -1) * Math.min(60, w * 0.05) : (i % 2 ? 1 : -1) * 6;
      return { x: (desktop ? w / 2 : 22) + sway, y };
    });
    setGeo({ w, h, points, d: buildPath(points, 0, h) });
  }, []);

  useLayoutEffect(() => {
    measure();
  }, [measure]);
  useEffect(() => {
    const ro = new ResizeObserver(measure);
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, [measure]);

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start 65%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.0005 });
  const ax = useMotionValue(0);
  const ay = useMotionValue(0);

  const place = useCallback(
    (p) => {
      const path = pathRef.current;
      if (!path || !geo.h || typeof path.getTotalLength !== "function") return;
      const len = path.getTotalLength();
      const pt = path.getPointAtLength(Math.max(0, Math.min(1, p)) * len);
      ax.set(pt.x);
      ay.set(pt.y);
      let r = -1;
      geo.points.forEach((q, i) => {
        if (pt.y >= q.y - 2) r = i;
      });
      setReached((old) => (old === r ? old : r));
    },
    [ax, ay, geo]
  );
  useMotionValueEvent(progress, "change", place);
  useEffect(() => {
    if (typeof pathRef.current?.getTotalLength === "function") place(progress.get());
  }, [geo, place, progress]);

  return (
    <section id="journey" className="relative py-20 sm:py-28">
      <div className="container">
        <div className="text-center">
          <SectionTitle label="Journey" before="How I" highlight="got here" center />
          <p className="mt-5 inline-flex items-center gap-2 font-hand text-2xl text-muted">
            scroll down and follow the line <CurvedArrow className="h-7 w-10 rotate-[70deg]" />
          </p>
        </div>

        <div ref={wrapRef} className="relative mt-14 sm:mt-20">
          {geo.h > 0 && typeof window !== "undefined" && (
            <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true">
              <path d={geo.d} fill="none" stroke="rgb(var(--line))" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
              <motion.path ref={pathRef} d={geo.d} fill="none" stroke="rgb(var(--accent))" strokeWidth="3" strokeLinecap="round" style={{ pathLength: progress }} />
              {geo.points.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="7" fill={i <= reached ? "rgb(var(--accent))" : "rgb(var(--cream))"} stroke="rgb(var(--accent))" strokeWidth="2.5" style={{ transition: "fill 0.3s" }} />
              ))}
            </svg>
          )}
          {geo.h > 0 && (
            <motion.img
              src={images.avatar}
              alt=""
              aria-hidden="true"
              style={{ x: ax, y: ay }}
              className="pointer-events-none absolute -left-5 -top-5 z-20 h-10 w-10 rounded-full border-[3px] border-cream object-cover shadow-lift"
            />
          )}

          <ol className="relative space-y-16 md:space-y-10">
            {journey.map((item, i) => {
              const photoLeft = i % 2 === 0;
              return (
                <li key={item.year + item.title} ref={(el) => (rowRefs.current[i] = el)} className="relative">
                  <div className="grid grid-cols-1 items-center gap-6 pl-14 md:grid-cols-2 md:gap-24 md:pl-0">
                    <motion.div
                      className={`min-w-0 ${photoLeft ? "md:order-1" : "md:order-2"}`}
                      initial={{ opacity: 0, x: photoLeft ? -40 : 40, rotate: photoLeft ? -3 : 3 }}
                      whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                      viewport={{ amount: 0.35 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Photo item={item} side={photoLeft ? "left" : "right"} />
                    </motion.div>
                    <motion.div
                      className={`min-w-0 ${photoLeft ? "md:order-2" : "md:order-1"}`}
                      initial={{ opacity: 0, x: photoLeft ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ amount: 0.35 }}
                      transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Card item={item} />
                    </motion.div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
