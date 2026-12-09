import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const C = 18;
const chamfer = (w, h) => `M${C} 0.75 H${w - 0.75} V${h - C} L${w - C} ${h - 0.75} H0.75 V${C} Z`;

// Self-drawing chamfered border. Observer lives on the unclipped wrapper.
export const TraceFrame = ({ children, className = "", innerClassName = "", testId, delay = 0, ...rest }) => {
  const ref = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      data-testid={testId}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className={`relative ${className}`}
      {...rest}
    >
      <div className={`chamfer h-full bg-[#08080C] ${innerClassName}`}>
        <motion.div
          className="h-full"
          variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: delay + 0.55, ease: [0.16, 1, 0.3, 1] } } }}
        >
          {children}
        </motion.div>
      </div>
      {size.w > 0 && (
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <path d={chamfer(size.w, size.h)} fill="none" stroke="#1F1F28" strokeWidth="1.5" />
          <motion.path
            d={chamfer(size.w, size.h)}
            fill="none"
            stroke="#FF233D"
            strokeWidth="1.5"
            className="trace-path"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              show: { pathLength: 1, opacity: [0, 1, 1, 0.45], transition: { pathLength: { duration: 0.9, delay, ease: [0.7, 0, 0.2, 1] }, opacity: { duration: 1.6, delay, times: [0, 0.05, 0.6, 1] } } },
            }}
          />
        </svg>
      )}
    </motion.div>
  );
};
