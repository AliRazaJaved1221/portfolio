import React from "react";
import Backdrop from "./components/Backdrop";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import Toolbox from "./components/Toolbox";
import Numbers from "./components/Numbers";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import useSmoothScroll from "./lib/useSmoothScroll";

function App() {
  useSmoothScroll();

  return (
    <div className="relative isolate min-h-screen overflow-x-clip">
      <Backdrop />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Journey />
        <Toolbox />
        <Numbers />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
