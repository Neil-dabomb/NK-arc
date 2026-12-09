import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { Intro } from "./components/Intro";
import { NavDock } from "./components/NavDock";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Projects } from "./components/Projects";
import { About } from "./components/About";
import { Resume } from "./components/Resume";
import { Gallery } from "./components/Gallery";
import { Contact } from "./components/Contact";
import { initLenis, jumpToTop, setScrollLocked } from "./lib/scroll";

const reducedAtStart = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function App() {
  const [introKey, setIntroKey] = useState(0);
  const [introOn, setIntroOn] = useState(() => !reducedAtStart());

  useEffect(() => {
    const destroy = initLenis();
    return destroy;
  }, []);

  useEffect(() => {
    setScrollLocked(introOn);
  }, [introOn]);

  const endIntro = useCallback(() => setIntroOn(false), []);
  const replay = useCallback(() => {
    jumpToTop();
    setIntroKey((k) => k + 1);
    setIntroOn(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#projects" className="skip-link" data-testid="skip-to-content">Skip to content</a>
      <AnimatePresence>{introOn && <Intro key={introKey} onDone={endIntro} />}</AnimatePresence>
      <NavDock onReplay={replay} />
      <main className="bg-black text-[#F5F5F7] noise">
        <Hero key={introKey} ready={!introOn} />
        <Marquee />
        <Projects />
        <About />
        <Resume />
        <Gallery />
        <Contact />
      </main>
    </MotionConfig>
  );
}

export default App;
