import { motion } from "framer-motion";

export const Logo = ({ className = "h-9 w-9", draw = false }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <motion.path
      d="M11 4H44V37L37 44H4V11Z"
      fill="none"
      stroke="#FF233D"
      strokeWidth="2.4"
      initial={draw ? { pathLength: 0 } : false}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    />
    <path
      d="M13 33V15L22.5 33V15M27 15V33M27 25.5L36 15M30.5 22L36.5 33"
      fill="none"
      stroke="#F5F5F7"
      strokeWidth="2.8"
      strokeLinecap="square"
    />
  </svg>
);
