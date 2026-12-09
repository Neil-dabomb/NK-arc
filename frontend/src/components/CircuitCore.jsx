import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";

const TRACES = [
  "M130 165 H92 V112 H38",
  "M130 200 H56",
  "M130 235 H100 V298 H48",
  "M270 165 H318 V88 H364",
  "M270 200 H350",
  "M270 235 H302 V312 H362",
  "M170 130 V72 H118 V30",
  "M230 130 V52 H302",
  "M170 270 V340 H108",
  "M230 270 V362 H292 V384",
];
const endPoint = (d) => {
  const segs = d.match(/[MHV][\d.]+(?: [\d.]+)?/g);
  let x = 0, y = 0;
  segs.forEach((s) => {
    const [c, ...n] = [s[0], ...s.slice(1).split(" ").map(Number)];
    if (c === "M") [x, y] = n;
    if (c === "H") x = n[0];
    if (c === "V") y = n[0];
  });
  return [x, y];
};

const Pins = () =>
  [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const p = 142 + i * 19.3;
    return (
      <g key={i} stroke="#3a3a46" strokeWidth="3">
        <line x1={p} y1="118" x2={p} y2="130" />
        <line x1={p} y1="270" x2={p} y2="282" />
        <line x1="118" y1={p} x2="130" y2={p} />
        <line x1="270" y1={p} x2="282" y2={p} />
      </g>
    );
  });

export const CircuitCore = ({ ready = true, className = "" }) => {
  const wrap = useRef(null);
  const svgRef = useRef(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, (v) => v * -22), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, (v) => v * 26), { stiffness: 120, damping: 18 });

  useEffect(() => {
    const el = wrap.current;
    const svg = svgRef.current;
    const io = new IntersectionObserver(([e]) => {
      el.classList.toggle("is-paused", !e.isIntersecting);
      if (svg?.pauseAnimations) e.isIntersecting && !reduce ? svg.unpauseAnimations() : svg.pauseAnimations();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  const onMove = (e) => {
    if (reduce || e.pointerType === "touch") return;
    const r = wrap.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={wrap}
      data-testid="hero-circuit-core"
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`relative aspect-square w-full [perspective:1100px] ${className}`}
      aria-label="Interactive circuit core illustration"
      role="img"
    >
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="absolute inset-0">
        <div className="absolute inset-[6%] rounded-full border border-dashed border-[#FF233D]/25 core-spin" style={{ transform: "translateZ(-40px)" }} />
        <div className="absolute inset-[14%] rounded-full border border-[#1F1F28]" style={{ transform: "translateZ(-20px)" }} />

        <svg ref={svgRef} viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" style={{ transform: "translateZ(0px)" }}>
          {TRACES.map((d, i) => {
            const [ex, ey] = endPoint(d);
            return (
              <g key={i}>
                <path d={d} fill="none" stroke="#1F1F28" strokeWidth="2" />
                <motion.path
                  id={`trace-${i}`}
                  d={d}
                  fill="none"
                  stroke="#FF233D"
                  strokeWidth="1.4"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={ready ? { pathLength: 1, opacity: 0.85 } : { pathLength: 0, opacity: 0 }}
                  transition={{ duration: 0.9, delay: 0.4 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                />
                <circle cx={ex} cy={ey} r="4" fill="#000" stroke="#FF233D" strokeWidth="1.4" />
                {!reduce && (
                  <circle r="2.6" fill="#F5F5F7" className="drop-shadow-[0_0_6px_#FF233D]">
                    <animateMotion dur={`${2.2 + (i % 4) * 0.6}s`} begin={`${1.2 + i * 0.25}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                      <mpath href={`#trace-${i}`} />
                    </animateMotion>
                  </circle>
                )}
              </g>
            );
          })}
          <Pins />
        </svg>

        <div className="absolute inset-0" style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}>
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
            <defs>
              <radialGradient id="die" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#FF233D" stopOpacity="0.55" />
                <stop offset="55%" stopColor="#3b0710" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#08080C" />
              </radialGradient>
            </defs>
            <path d="M144 130H270V256L256 270H130V144Z" fill="#08080C" stroke="#FF233D" strokeWidth="1.5" />
            <rect x="160" y="160" width="80" height="80" fill="url(#die)" className="core-breathe" />
            <path d="M176 222V178L196 222V178M206 178V222M206 205L224 178M213 196L225 222" fill="none" stroke="#F5F5F7" strokeWidth="3" strokeLinecap="square" />
            <text x="146" y="263" fill="#A1A1AA" fontSize="7" fontFamily="Kode Mono, monospace" letterSpacing="1.5">NK-ARC · REV 01</text>
          </svg>
        </div>
        <div className="absolute left-1/2 top-1/2 h-1/3 w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF233D]/20 blur-3xl" style={{ transform: "translateZ(90px)" }} />
      </motion.div>
    </div>
  );
};
