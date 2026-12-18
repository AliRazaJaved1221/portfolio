import React from "react";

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

function App() {
  useSmoothScroll();

  return (
    <div className="relative isolate min-h-screen overflow-x-clip font-sans">
      <Backdrop />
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
