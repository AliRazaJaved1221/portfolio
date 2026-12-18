import React, { Suspense, lazy, useEffect, useState } from "react";

import Backdrop from "./components/Backdrop";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useSmoothScroll from "./lib/useSmoothScroll";
import { prefersReducedMotion, supportsWebGL } from "./lib/webgl";

// three.js is large, so the 3D scene loads in its own chunk after the
// page has painted. Devices without WebGL simply keep the CSS backdrop.
const Scene = lazy(() => import("./components/three/Scene"));

function App() {
  useSmoothScroll();
  const [webgl, setWebgl] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setWebgl(supportsWebGL());
    setReduced(prefersReducedMotion());
  }, []);

  return (
    <div className="grain relative isolate min-h-screen font-sans">
      <Backdrop />
      {/* Reduced-motion visitors keep the calm CSS backdrop instead. */}
      {webgl && !reduced && (
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      )}
      <CustomCursor />

      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
