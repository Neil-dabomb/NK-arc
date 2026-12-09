import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Logo } from "./Logo";

const bolt = (x0, y0, x1, y1, seg = 14, amp = 70) => {
  let d = `M${x0} ${y0}`;
  for (let i = 1; i <= seg; i++) {
    const p = i / seg;
    const jitter = i === seg ? 0 : (Math.random() - 0.5) * amp * (1 - p * 0.75);
    d += ` L${(x0 + (x1 - x0) * p).toFixed(1)} ${(y0 + (y1 - y0) * p + jitter).toFixed(1)}`;
  }
  return d;
};

const DRAW = { duration: 0.8, delay: 0.25, ease: [0.85, 0, 0.15, 1] };

export const Intro = ({ onDone }) => {
  const bolts = useMemo(
    () => [
      { d: bolt(0, 430, 500, 500), w: 1.6 },
      { d: bolt(0, 640, 500, 500, 10, 50), w: 0.8 },
      { d: bolt(1000, 570, 500, 500), w: 1.6 },
      { d: bolt(1000, 350, 500, 500, 10, 50), w: 0.8 },
    ],
    []
  );

  useEffect(() => {
    const t = setTimeout(onDone, 1950);
    const onKey = (e) => {
      if (e.key === "Escape") onDone();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [onDone]);

  return (
    <motion.div
      data-testid="intro-overlay"
      className="fixed inset-0 z-[100] bg-black overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeOut" } }}
      role="presentation"
    >
      <svg className="absolute inset-0 h-full w-full bolt-glow" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        {bolts.map((b, i) => (
          <motion.path
            key={i}
            d={b.d}
            fill="none"
            stroke="#FF233D"
            strokeWidth={b.w}
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="bevel"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 1, 1, 0.15] }}
            transition={{ pathLength: DRAW, opacity: { duration: 1.5, delay: 0.25, times: [0, 0.1, 0.6, 1] } }}
          />
        ))}
      </svg>

      <motion.div
        className="absolute left-0 right-0 top-1/2 h-px bg-[#FF233D] origin-center"
        style={{ boxShadow: "0 0 18px 2px rgba(255,35,61,.55)" }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: [0, 1], opacity: [0.9, 0] }}
        transition={{ delay: 1.05, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-40 w-40 -ml-20 -mt-20 rounded-full border border-[#FF233D]"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0.2, 9], opacity: [0.6, 0] }}
        transition={{ delay: 1.05, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: [0.85, 1, 1.12, 1] }}
        transition={{ duration: 1.4, times: [0, 0.2, 0.78, 1] }}
      >
        <Logo className="h-14 w-14" draw />
      </motion.div>

      <div className="absolute bottom-8 left-6 sm:left-10 font-mono text-xs tracking-[0.3em] text-[#A1A1AA]">
        NK-ARC // BOOT SEQUENCE
      </div>
      <button
        data-testid="intro-skip-btn"
        onClick={onDone}
        autoFocus
        className="absolute bottom-6 right-6 sm:right-10 font-mono text-xs tracking-[0.25em] uppercase text-[#F5F5F7] border border-[#FF233D]/60 px-4 py-2 hover:bg-[#FF233D] hover:text-black transition-colors duration-200"
      >
        Skip intro
      </button>
    </motion.div>
  );
};
