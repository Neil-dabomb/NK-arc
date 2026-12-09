import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { LayoutGrid, User, FileText, Images, Terminal, RotateCcw } from "lucide-react";
import { Logo } from "./Logo";
import { scrollToId } from "../lib/scroll";

const LINKS = [
  ["projects", "Work", LayoutGrid],
  ["about", "About", User],
  ["resume", "Résumé", FileText],
  ["gallery", "Gallery", Images],
  ["contact", "Contact", Terminal],
];

const useActiveSection = () => {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["hero", ...LINKS.map((l) => l[0])].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
};

const ProgressRing = () => {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  return (
    <div className="relative h-9 w-9 shrink-0" data-testid="scroll-progress-ring" aria-hidden="true">
      <svg viewBox="0 0 36 36" className="h-9 w-9 -rotate-90">
        <circle cx="18" cy="18" r="15" fill="none" stroke="#1F1F28" strokeWidth="2" />
        <motion.circle cx="18" cy="18" r="15" fill="none" stroke="#FF233D" strokeWidth="2" style={{ pathLength: p }} />
      </svg>
      <span className="absolute inset-0 m-auto h-1.5 w-1.5 rounded-full bg-[#FF233D] diode" />
    </div>
  );
};

export const NavDock = ({ onReplay }) => {
  const active = useActiveSection();
  return (
    <div className="fixed z-50 inset-x-0 bottom-4 md:bottom-auto md:top-5 flex justify-center px-3 pointer-events-none">
    <motion.nav
      data-testid="nav-dock"
      aria-label="Primary"
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-auto flex items-center gap-1 sm:gap-2 bg-black/85 backdrop-blur-xl border border-[#1F1F28] px-2 py-1.5 dock-shape"
    >
      <button data-testid="nav-home-link" onClick={() => scrollToId("top")} aria-label="Back to top" className="p-1 hover:scale-105 transition-transform">
        <Logo className="h-8 w-8" />
      </button>
      <span className="h-6 w-px bg-[#1F1F28] mx-1" />
      {LINKS.map(([id, label, Icon]) => (
        <a
          key={id}
          href={`#${id}`}
          data-testid={`nav-${id}-link`}
          onClick={(e) => {
            e.preventDefault();
            scrollToId(id);
          }}
          aria-current={active === id ? "true" : undefined}
          className={`relative flex items-center gap-2 px-2.5 lg:px-3 py-2 font-mono text-[11px] tracking-[0.18em] uppercase transition-colors duration-200 ${
            active === id ? "text-[#F5F5F7]" : "text-[#A1A1AA] hover:text-[#F5F5F7]"
          }`}
        >
          <Icon className="h-4 w-4 lg:hidden" aria-hidden="true" />
          <span className="sr-only lg:not-sr-only">{label}</span>
          {active === id && (
            <motion.span layoutId="dock-active" className="absolute left-2 right-2 -bottom-0.5 h-px bg-[#FF233D]" style={{ boxShadow: "0 0 8px #FF233D" }} />
          )}
        </a>
      ))}
      <span className="h-6 w-px bg-[#1F1F28] mx-1" />
      <button
        data-testid="intro-replay-btn"
        onClick={onReplay}
        aria-label="Replay intro"
        title="Replay intro"
        className="p-2 text-[#A1A1AA] hover:text-[#FF233D] transition-colors group"
      >
        <RotateCcw className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180" />
      </button>
      <ProgressRing />
    </motion.nav>
    </div>
  );
};
