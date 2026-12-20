import React from "react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import Toolbox from "./components/Toolbox";
import Milestones from "./components/Milestones";
import Numbers from "./components/Numbers";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useSmoothScroll from "./lib/useSmoothScroll";

function App() {
  useSmoothScroll();

  return (
    <div className="paper-texture relative isolate min-h-screen overflow-x-clip">
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Journey />
        <Toolbox />
        <Milestones />
        <Numbers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
