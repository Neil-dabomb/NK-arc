import { motion } from "framer-motion";
import { EASE } from "../lib/scroll";

export const SectionHead = ({ index, kicker, title, children }) => (
  <motion.header
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.15 }}
    className="mb-12 sm:mb-16 grid gap-6 lg:grid-cols-12 lg:items-end"
  >
    <div className="lg:col-span-8">
      <motion.p
        variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } } }}
        className="font-mono text-xs tracking-[0.3em] uppercase text-[#FF233D]"
      >
        {index} / {kicker}
      </motion.p>
      <h2 className="mt-4 font-display font-black uppercase tracking-tight text-[#F5F5F7] text-3xl sm:text-5xl lg:text-6xl leading-[0.95]">
        <span className="block overflow-hidden">
          <motion.span className="block" variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 0.8, ease: EASE, delay: 0.05 } } }}>
            {title}
          </motion.span>
        </span>
      </h2>
      <motion.div
        className="mt-6 h-px bg-gradient-to-r from-[#FF233D] via-[#FF233D]/40 to-transparent origin-left"
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease: EASE, delay: 0.15 } } }}
      />
    </div>
    {children && (
      <motion.div
        className="lg:col-span-4 text-sm sm:text-base leading-relaxed text-[#A1A1AA]"
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6, delay: 0.3 } } }}
      >
        {children}
      </motion.div>
    )}
  </motion.header>
);
