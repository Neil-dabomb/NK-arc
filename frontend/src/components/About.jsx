import { motion } from "framer-motion";
import { Cloud, Glasses, Cpu, Code2 } from "lucide-react";
import { INTERESTS, PROFILE } from "../data/portfolio";
import { SectionHead } from "./SectionHead";
import { Logo } from "./Logo";
import { EASE } from "../lib/scroll";

const ICONS = { cloud: Cloud, xr: Glasses, hw: Cpu, sw: Code2 };
const PATHS = [
  "M0 60 H180 L220 100 H420 L460 60 H800",
  "M0 200 H120 L160 160 H520 L560 200 H800",
  "M0 340 H260 L300 300 H640 L680 340 H800",
  "M220 100 V300",
  "M560 200 V420",
  "M420 100 V20",
];

const draw = (i) => ({
  hidden: { pathLength: 0 },
  show: { pathLength: 1, transition: { duration: 1.4, delay: 0.2 + i * 0.12, ease: [0.7, 0, 0.2, 1] } },
});

const Portrait = () => (
  <div className="group relative chamfer aspect-[4/5] w-full overflow-hidden bg-[#08080C] border border-[#1F1F28]" data-testid="about-portrait">
    {PROFILE.portrait ? (
      <img src={PROFILE.portrait} alt="Portrait of Neil Kent" className="h-full w-full object-cover object-[50%_30%] grayscale-[70%] contrast-110 transition-[filter,transform] duration-700 ease-out group-hover:grayscale-0 group-hover:scale-[1.03]" />
    ) : (
      <div className="flex h-full w-full flex-col items-center justify-center gap-6 grid-bg">
        <Logo className="h-24 w-24 opacity-90" />
        <span className="font-mono text-xs tracking-[0.25em] uppercase text-[#A1A1AA]">[ Portrait — upload pending ]</span>
      </div>
    )}
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
    <span className="absolute left-4 bottom-4 font-mono text-[11px] tracking-[0.25em] uppercase text-[#F5F5F7]">ID // N.KENT</span>
  </div>
);

export const About = () => (
  <section id="about" className="relative bg-black px-5 sm:px-10 lg:px-16 py-24 sm:py-32 overflow-hidden" aria-labelledby="about-title">
    <div className="mx-auto max-w-[1440px]">
      <SectionHead index="02" kicker="About me" title="Silicon to Cloud" />
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <Portrait />
        </motion.div>

        <motion.div className="relative lg:col-span-7" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 800 420" preserveAspectRatio="none" aria-hidden="true">
            {PATHS.map((d, i) => (
              <g key={d}>
                <path d={d} fill="none" stroke="#14141B" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <motion.path d={d} fill="none" stroke="#FF233D" strokeOpacity="0.45" strokeWidth="1" vectorEffect="non-scaling-stroke" variants={draw(i)} />
              </g>
            ))}
          </svg>
          <div className="relative">
            <p className="text-lg sm:text-2xl leading-snug text-[#F5F5F7] max-w-2xl">
              I'm Neil Kent, a Computer Engineering student at The University of Texas at Dallas. I build projects across{" "}
              <span className="text-[#FF233D]">cloud</span>, <span className="text-[#FF233D]">immersive web</span>, and{" "}
              <span className="text-[#FF233D]">hardware</span>, from logic gates to deployed services.
            </p>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2" aria-label="Technical interests">
              {INTERESTS.map((it, i) => {
                const Icon = ICONS[it.key];
                return (
                  <motion.li
                    key={it.key}
                    data-testid={`interest-${it.key}`}
                    variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, delay: 0.4 + i * 0.08, ease: EASE } } }}
                    className="group relative border border-[#1F1F28] bg-black/85 backdrop-blur-sm p-5 hover:border-[#FF233D]/60 transition-colors duration-300"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center border border-[#FF233D]/40 text-[#FF233D] group-hover:bg-[#FF233D] group-hover:text-black transition-colors duration-300">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-display text-sm font-bold uppercase tracking-wider text-[#F5F5F7]">{it.label}</span>
                    </div>
                    <p className="mt-3 font-mono text-xs leading-relaxed tracking-wide text-[#A1A1AA]">{it.detail}</p>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);
