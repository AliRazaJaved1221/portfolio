import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

// ────────────────────────────────────────────────────────────
// The site's signature element: one fixed WebGL canvas behind the
// whole page. As the visitor scrolls, the camera glides down through a
// field of stars and floating shapes, while the "knowledge core" (a
// morphing glass orb wrapped in a rotating knowledge-graph network,
// a nod to the AI and FalkorDB work) moves from the hero to the edge
// of the screen so it never competes with the content.
//
// Performance notes: a single canvas, capped pixel ratio, fewer
// particles on small screens, and the whole thing is lazy-loaded so
// the page paints before three.js downloads.
// ────────────────────────────────────────────────────────────

const SCROLL_DEPTH = 46; // world units the camera travels from top to bottom

function lerp(a, b, t) {
  return a + (b - a) * t;
}
function smooth(t) {
  const c = Math.min(Math.max(t, 0), 1);
  return c * c * (3 - 2 * c);
}

// Soft round sprite so points render as glowing dots, not squares.
function useDotTexture() {
  return useMemo(() => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.35, "rgba(255,255,255,0.65)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
}

// Shared scroll + pointer state, read inside useFrame (no React re-renders).
function useInputs() {
  const ref = useRef({ progress: 0, px: 0, py: 0 });
  useEffect(() => {
    const state = ref.current;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      state.progress = max > 0 ? window.scrollY / max : 0;
    };
    const onMove = (e) => {
      state.px = (e.clientX / window.innerWidth) * 2 - 1;
      state.py = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
  return ref.current;
}

// Evenly spread points on a sphere, linked to their nearest neighbours.
function buildGraph(count, radius) {
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const jitter = 1 + (Math.sin(i * 12.9898) * 0.5) * 0.12;
    pts.push(new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).multiplyScalar(radius * jitter));
  }
  const positions = new Float32Array(count * 3);
  pts.forEach((p, i) => p.toArray(positions, i * 3));

  const seen = new Set();
  const segs = [];
  pts.forEach((p, i) => {
    const nearest = pts
      .map((q, j) => ({ j, d: i === j ? Infinity : p.distanceToSquared(q) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 3);
    nearest.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (seen.has(key)) return;
      seen.add(key);
      segs.push(...p.toArray(), ...pts[j].toArray());
    });
  });
  return { positions, lines: new Float32Array(segs) };
}

function KnowledgeCore({ inputs, compact, dot }) {
  const root = useRef();
  const orb = useRef();
  const shell = useRef();
  const graph = useRef();
  const ringA = useRef();
  const ringB = useRef();

  const { positions, lines } = useMemo(() => buildGraph(compact ? 70 : 120, 1.85), [compact]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const p = inputs.progress;
    const intro = smooth(p / 0.12); // 0 while on the hero, 1 once past it

    // Matches the CSS layout: side-by-side hero from the lg breakpoint
    // (1024px), stacked with the core above the headline below it.
    const stacked = state.size.width < 1024;
    const vw = state.viewport.width; // visible width in world units
    const heroX = stacked ? 0 : Math.min(vw * 0.26, 2.6);
    const heroY = stacked ? 1.25 : 0.05;
    const heroScale = stacked ? Math.min(0.75, vw / 6.5) : 0.88;
    // After the hero: tucked against the right edge, smaller, behind content.
    const restX = vw * 0.5 - (stacked ? 0.35 : 0.9);
    const restY = -0.4 + Math.sin(p * Math.PI * 4) * 0.35;
    const restScale = stacked ? 0.42 : 0.6;

    const cam = state.camera;
    const targetX = lerp(heroX, restX, intro) + inputs.px * 0.15;
    const targetY = cam.position.y + lerp(heroY, restY, intro) + inputs.py * 0.12;
    root.current.position.x = THREE.MathUtils.damp(root.current.position.x, targetX, 3, delta);
    root.current.position.y = THREE.MathUtils.damp(root.current.position.y, targetY, 4, delta);
    const s = THREE.MathUtils.damp(root.current.scale.x, lerp(heroScale, restScale, intro), 3, delta);
    root.current.scale.setScalar(s);

    // Rotation reacts to the pointer and spins up as the page scrolls.
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, inputs.px * 0.5 + p * Math.PI * 2, 2, delta);
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -inputs.py * 0.35, 2, delta);

    orb.current.rotation.y += delta * 0.25;
    shell.current.rotation.x -= delta * 0.08;
    shell.current.rotation.y += delta * 0.12;
    graph.current.rotation.y -= delta * 0.06;
    graph.current.rotation.z = Math.sin(t * 0.2) * 0.15;
    ringA.current.rotation.z += delta * 0.35;
    ringB.current.rotation.z -= delta * 0.22;
  });

  return (
    <group ref={root} scale={0.2}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
        {/* Morphing glossy core */}
        <mesh ref={orb}>
          <icosahedronGeometry args={[1, compact ? 32 : 64]} />
          <MeshDistortMaterial
            color="#6d3df0"
            emissive="#2a0f7a"
            emissiveIntensity={0.55}
            roughness={0.12}
            metalness={0.55}
            distort={0.36}
            speed={1.8}
          />
        </mesh>

        {/* Faceted wireframe shell */}
        <mesh ref={shell}>
          <icosahedronGeometry args={[1.38, 1]} />
          <meshBasicMaterial color="#a685fa" wireframe transparent opacity={0.16} />
        </mesh>

        {/* Knowledge-graph network: nodes + links */}
        <group ref={graph}>
          <points>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            </bufferGeometry>
            <pointsMaterial
              map={dot}
              size={0.11}
              color="#5eead4"
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              sizeAttenuation
            />
          </points>
          <lineSegments>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[lines, 3]} />
            </bufferGeometry>
            <lineBasicMaterial color="#ff8a69" transparent opacity={0.22} depthWrite={false} blending={THREE.AdditiveBlending} />
          </lineSegments>
        </group>

        {/* Orbit rings with travelling satellites */}
        <group rotation={[Math.PI / 2.4, 0.3, 0]}>
          <group ref={ringA}>
            <mesh>
              <torusGeometry args={[2.45, 0.006, 8, 160]} />
              <meshBasicMaterial color="#a685fa" transparent opacity={0.5} />
            </mesh>
            <mesh position={[2.45, 0, 0]}>
              <sphereGeometry args={[0.07, 16, 16]} />
              <meshBasicMaterial color="#ffc584" />
            </mesh>
          </group>
        </group>
        <group rotation={[-Math.PI / 3, -0.5, 0.4]}>
          <group ref={ringB}>
            <mesh>
              <torusGeometry args={[2.85, 0.005, 8, 180]} />
              <meshBasicMaterial color="#5eead4" transparent opacity={0.32} />
            </mesh>
            <mesh position={[-2.85, 0, 0]}>
              <sphereGeometry args={[0.055, 16, 16]} />
              <meshBasicMaterial color="#ff8a69" />
            </mesh>
          </group>
        </group>
      </Float>
    </group>
  );
}

// Deep star field spanning the full scroll depth.
function StarField({ count, dot }) {
  const ref = useRef();
  const { positions, colors } = useMemo(() => {
    const palette = ["#ffffff", "#c9b8fb", "#a7f3e6", "#ffe0b8"].map((c) => new THREE.Color(c));
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = 12 - Math.random() * (SCROLL_DEPTH + 26);
      pos[i * 3 + 2] = -4 - Math.random() * 30;
      palette[i % palette.length].toArray(col, i * 3);
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    ref.current.rotation.y += delta * 0.006;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={dot}
        size={0.12}
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

// A handful of slowly tumbling shapes placed along the scroll path, so
// every section has something drifting past in the background.
const SHAPES = [
  { kind: "torusKnot", pos: [-4.2, -4, -6], color: "#8b5cf6", scale: 0.55 },
  { kind: "octa", pos: [4.8, -9, -7], color: "#ff6b4a", scale: 0.8 },
  { kind: "torus", pos: [-5.2, -15, -5], color: "#2dd4bf", scale: 0.7 },
  { kind: "ico", pos: [3.6, -21, -8], color: "#ffa759", scale: 0.9 },
  { kind: "torusKnot", pos: [-3.8, -27, -7], color: "#ff8a69", scale: 0.5 },
  { kind: "octa", pos: [5.2, -33, -6], color: "#a685fa", scale: 0.7 },
  { kind: "torus", pos: [-4.6, -39, -7], color: "#5eead4", scale: 0.8 },
  { kind: "ico", pos: [4.2, -45, -6], color: "#8b5cf6", scale: 0.75 },
];

function Shape({ kind, pos, color, scale, compact }) {
  const ref = useRef();
  const seed = useMemo(() => Math.random() * 10, []);
  useFrame((state, delta) => {
    ref.current.rotation.x += delta * 0.18;
    ref.current.rotation.y += delta * 0.24;
    ref.current.position.y = pos[1] + Math.sin(state.clock.elapsedTime * 0.5 + seed) * 0.35;
  });
  const x = compact ? pos[0] * 0.45 : pos[0];
  return (
    <mesh ref={ref} position={[x, pos[1], pos[2]]} scale={scale}>
      {kind === "torusKnot" && <torusKnotGeometry args={[1, 0.3, 120, 16]} />}
      {kind === "octa" && <octahedronGeometry args={[1, 0]} />}
      {kind === "torus" && <torusGeometry args={[1, 0.32, 24, 80]} />}
      {kind === "ico" && <icosahedronGeometry args={[1, 0]} />}
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.25}
        roughness={0.3}
        metalness={0.7}
        wireframe={kind === "ico" || kind === "octa"}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

// Camera glides down with the scroll and leans toward the pointer.
function CameraRig({ inputs }) {
  useFrame((state, delta) => {
    const cam = state.camera;
    const targetY = -inputs.progress * SCROLL_DEPTH;
    cam.position.y = THREE.MathUtils.damp(cam.position.y, targetY, 5, delta);
    cam.position.x = THREE.MathUtils.damp(cam.position.x, inputs.px * 0.35, 2.5, delta);
    cam.lookAt(cam.position.x * 0.5, cam.position.y, 0);
  });
  return null;
}

// Lights that follow the camera so the core stays lit at every depth.
function Lights({ inputs }) {
  const group = useRef();
  const key = useRef();
  useFrame((state) => {
    group.current.position.y = state.camera.position.y;
    key.current.position.x = 3 + inputs.px * 3;
    key.current.position.y = 2 + inputs.py * 2;
  });
  return (
    <group ref={group}>
      <ambientLight intensity={0.35} />
      <pointLight ref={key} position={[3, 2, 4]} intensity={40} color="#c9b8fb" />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#ff8a69" />
      <pointLight position={[0, 3, -3]} intensity={18} color="#5eead4" />
    </group>
  );
}

export default function Scene() {
  const inputs = useInputs();
  const dot = useDotTexture();
  const [dpr, setDpr] = useState(1.5);
  const [ready, setReady] = useState(false);
  const compact = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 transition-opacity duration-[1400ms] ease-out"
      style={{ opacity: ready ? 1 : 0 }}
    >
      <Canvas
        dpr={[1, dpr]}
        camera={{ position: [0, 0, 7], fov: 45, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={() => setReady(true)}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
        <fog attach="fog" args={["#05040b", 9, 34]} />
        <Lights inputs={inputs} />
        <CameraRig inputs={inputs} />
        <StarField count={compact ? 700 : 1600} dot={dot} />
        {SHAPES.map((s, i) => (
          <Shape key={i} {...s} compact={compact} />
        ))}
        <KnowledgeCore inputs={inputs} compact={compact} dot={dot} />
      </Canvas>
    </div>
  );
}
