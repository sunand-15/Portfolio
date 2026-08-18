import React, { useState } from "react";
import { AnimatePresence } from "motion/react";

import Intro from "./components/Intropage/intro";
import Navbar from "./components/Navbar/navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/about";
import Services from "./components/Service/service";
import Work from "./components/Work/work";
import Contact from "./components/Contact/Contact";

const App = () => {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {/* Intro Screen */}
      <AnimatePresence mode="wait">
        {showIntro && (
          <Intro
            onEnter={() => setShowIntro(false)}
          />
        )}
      </AnimatePresence>

      {/* Main Portfolio */}
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Contact />
      </main>
    </>
  );
};

export default App;