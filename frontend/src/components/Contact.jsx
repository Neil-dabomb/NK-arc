import { motion } from "framer-motion";
import { Instagram, Linkedin, Mail, Github, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { scrollToId } from "../lib/scroll";

const CHANNELS = [
  { id: "instagram", label: "instagram", value: PROFILE.instagramHandle, href: PROFILE.instagram, Icon: Instagram },
  { id: "linkedin", label: "linkedin", value: PROFILE.linkedin ? PROFILE.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : "[profile URL pending]", href: PROFILE.linkedin, Icon: Linkedin },
  { id: "email", label: "email", value: PROFILE.email || "[address pending]", href: PROFILE.email && `mailto:${PROFILE.email}`, Icon: Mail },
  ...(PROFILE.github ? [{ id: "github", label: "github", value: PROFILE.github.replace(/^https?:\/\//, ""), href: PROFILE.github, Icon: Github }] : []),
];

const Row = ({ c, i }) => {
  const inner = (
    <>
      <span className="flex items-center gap-3 text-[#A1A1AA] w-28 sm:w-40 shrink-0">
        <c.Icon className="h-4 w-4 text-[#FF233D]" /> {c.label}
      </span>
      <span className={`min-w-0 truncate ${c.href ? "text-[#F5F5F7]" : "text-[#A1A1AA]"}`}>{c.value}</span>
      {c.href && <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-[#A1A1AA] group-hover:text-[#FF233D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-px w-1/3 bg-gradient-to-r from-transparent via-[#FF233D] to-transparent"
        variants={{ hidden: { x: "-100%", opacity: 0 }, show: { x: "320%", opacity: [0, 1, 1, 0], transition: { duration: 0.9, delay: 0.5 + i * 0.18, ease: [0.7, 0, 0.2, 1] } } }}
      />
    </>
  );
  const cls = "group relative flex items-center gap-4 overflow-hidden border-b border-[#1F1F28] py-4 font-mono text-sm";
  return (
    <motion.li variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 0.3 + i * 0.1 } } }}>
      {c.href ? (
        <a data-testid={`social-${c.id}-link`} href={c.href} target={c.id === "email" ? undefined : "_blank"} rel="noreferrer" className={`${cls} hover:bg-[#FF233D]/[0.06] transition-colors px-2 -mx-2`}>
          {inner}
        </a>
      ) : (
        <div data-testid={`social-${c.id}-pending`} className={`${cls} px-2 -mx-2`}>{inner}</div>
      )}
    </motion.li>
  );
};

export const Contact = () => (
  <section id="contact" className="relative bg-black px-5 sm:px-10 lg:px-16 pt-24 sm:pt-32 pb-36 md:pb-16" aria-labelledby="contact-title">
    <div className="mx-auto max-w-[1440px] grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-6">
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#FF233D]">05 / Socials & contact</p>
        <h2 id="contact-title" className="mt-4 font-display font-black uppercase tracking-tight text-[#F5F5F7] text-4xl sm:text-6xl lg:text-7xl leading-[0.92]">
          Open a <span className="text-outline">channel</span><span className="text-[#FF233D]">_</span>
        </h2>
        <p className="mt-6 max-w-md text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
          Internships, collaborations, or a good engineering problem. Reach out through any open line.
        </p>
      </div>

      <motion.div
        data-testid="terminal-contact-panel"
        className="lg:col-span-6 border border-[#1F1F28] bg-[#08080C]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className="flex items-center gap-2 border-b border-[#1F1F28] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF233D]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#1F1F28]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#1F1F28]" />
          <span className="ml-3 font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA]">neil@utd:~/contact</span>
        </div>
        <div className="p-5 sm:p-7 font-mono text-sm">
          <p className="text-[#A1A1AA]"><span className="text-[#FF233D]">$</span> whoami</p>
          <p className="mt-1 text-[#F5F5F7]">neil kent — computer engineering @ ut dallas</p>
          <p className="mt-5 text-[#A1A1AA]"><span className="text-[#FF233D]">$</span> ls ./channels</p>
          <motion.ul className="mt-2" variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
            {CHANNELS.map((c, i) => (
              <Row key={c.id} c={c} i={i} />
            ))}
          </motion.ul>
          <p className="mt-5 text-[#A1A1AA]">
            <span className="text-[#FF233D]">$</span> <span className="cursor-blink">▍</span>
          </p>
        </div>
      </motion.div>
    </div>

    <footer className="mx-auto mt-24 max-w-[1440px] flex flex-col sm:flex-row gap-4 justify-between border-t border-[#1F1F28] pt-6 font-mono text-[11px] tracking-[0.2em] uppercase text-[#A1A1AA]">
      <span>© {new Date().getFullYear()} Neil Kent · NK-ARC</span>
      <button data-testid="footer-back-to-top" onClick={() => scrollToId("top")} className="text-left sm:text-right hover:text-[#FF233D] transition-colors">
        Back to top ↑
      </button>
    </footer>
  </section>
);

