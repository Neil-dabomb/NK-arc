import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { LightTrails } from "./LightTrails";
import { CircuitCore } from "./CircuitCore";
import { PROFILE } from "../data/portfolio";
import { EASE, scrollToId } from "../lib/scroll";

const line = {
  hidden: { y: "110%" },
  show: (i) => ({ y: "0%", transition: { duration: 0.9, delay: 0.1 + i * 0.12, ease: EASE } }),
};
const fade = {
  hidden: { opacity: 0, y: 14 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.45 + i * 0.08, ease: EASE } }),
};

const MaskLine = ({ i, children, className = "" }) => (
  <span className="block overflow-hidden pb-[0.06em]">
    <motion.span className={`block ${className}`} variants={line} custom={i}>
      {children}
    </motion.span>
  </span>
);

export const Hero = ({ ready }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const yCore = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section id="hero" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-black" aria-label="Introduction">
      <LightTrails className="absolute inset-0 h-full w-full opacity-70" />
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px scanline-run" aria-hidden="true" />

      <motion.div
        initial="hidden"
        animate={ready ? "show" : "hidden"}
        className="relative z-10 mx-auto grid min-h-[100svh] max-w-[1440px] grid-cols-1 lg:grid-cols-12 items-center gap-10 px-5 sm:px-10 lg:px-16 pt-16 pb-28 md:pt-28 md:pb-16"
      >
        <motion.div style={{ y: yText, opacity: fadeOut }} className="lg:col-span-7">
          <motion.p variants={fade} custom={0} className="flex items-center gap-3 font-mono text-xs tracking-[0.3em] uppercase text-[#FF233D]">
            <span className="h-2 w-2 rounded-full bg-[#FF233D] diode" /> System online // UTD · CE
          </motion.p>
          <h1 data-testid="hero-title" className="mt-6 font-display font-black uppercase leading-[0.88] tracking-tight text-[#F5F5F7] text-[3.4rem] sm:text-7xl lg:text-[7.5rem] xl:text-[8.5rem]">
            <MaskLine i={0}>Neil</MaskLine>
            <MaskLine i={1} className="text-outline">Kent<span className="text-[#FF233D] [-webkit-text-stroke:0]">.</span></MaskLine>
          </h1>
          <motion.p variants={fade} custom={1} data-testid="hero-subtitle" className="mt-7 font-mono text-sm sm:text-base tracking-[0.12em] text-[#F5F5F7]">
            {PROFILE.subtitle.map((s, i) => (
              <span key={s}>
                {i > 0 && <span className="text-[#FF233D] mx-2">·</span>}
                {s}
              </span>
            ))}
          </motion.p>
          <motion.p variants={fade} custom={2} className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
            Computer Engineering student at UT Dallas, building across cloud, immersive web, and hardware.
          </motion.p>
          <motion.div variants={fade} custom={3} className="mt-10 flex flex-wrap gap-4">
            <button data-testid="hero-view-projects-btn" onClick={() => scrollToId("projects")} className="btn-primary group">
              View Projects <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
            <a data-testid="hero-download-resume-btn" href={PROFILE.resume} download="Neil-Kent-Resume.pdf" target="_blank" rel="noreferrer" className="btn-ghost group">
              Download Résumé <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: yCore }} className="lg:col-span-5 w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[540px] mx-auto">
          <motion.div variants={{ hidden: { opacity: 0, scale: 0.92 }, show: { opacity: 1, scale: 1, transition: { duration: 1, delay: 0.3, ease: EASE } } }}>
            <CircuitCore ready={ready} />
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-20 md:bottom-8 left-5 sm:left-10 lg:left-16 right-5 sm:right-10 lg:right-16 z-10 hidden sm:flex justify-between font-mono text-[11px] tracking-[0.25em] uppercase text-[#A1A1AA]">
        <span>32.9857° N / 96.7501° W</span>
        <span className="flex items-center gap-3">Scroll <span className="block h-px w-12 bg-[#FF233D] scroll-cue" /></span>
      </div>
    </section>
  );
};
