import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { PROFILE, RESUME } from "../data/portfolio";
import { SectionHead } from "./SectionHead";

const Entry = ({ e }) => (
  <div className="border-l border-[#1F1F28] pl-5 py-1 hover:border-[#FF233D] transition-colors duration-300">
    <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#FF233D]">{e.when}</p>
    <h4 className="mt-2 font-display text-base sm:text-lg font-bold uppercase tracking-wide text-[#F5F5F7]">{e.title}</h4>
    <p className="text-sm text-[#A1A1AA]">{e.org}</p>
    <ul className="mt-3 space-y-1.5">
      {e.notes.map((n) => (
        <li key={n} className="text-sm text-[#A1A1AA] flex gap-2">
          <span className="text-[#FF233D]">›</span>
          {n}
        </li>
      ))}
    </ul>
  </div>
);

const Col = ({ label, children }) => (
  <div>
    <h3 className="font-mono text-xs tracking-[0.3em] uppercase text-[#A1A1AA] mb-6">{label}</h3>
    <div className="space-y-8">{children}</div>
  </div>
);

export const Resume = () => (
  <section id="resume" className="relative bg-[#030305] px-5 sm:px-10 lg:px-16 py-24 sm:py-32" aria-labelledby="resume-title">
    <div className="mx-auto max-w-[1440px]">
      <SectionHead index="03" kicker="Résumé" title="The Dossier">
        <a data-testid="resume-download-btn" href={PROFILE.resume} download="Neil-Kent-Resume.pdf" target="_blank" rel="noreferrer" className="btn-primary group w-full sm:w-auto justify-center">
          Download PDF <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
        </a>
      </SectionHead>

      <motion.div data-testid="resume-panel" className="relative" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
        <motion.div
          className="pointer-events-none absolute left-0 right-0 z-10 h-px bg-[#FF233D]"
          style={{ boxShadow: "0 0 16px 2px rgba(255,35,61,.6)" }}
          variants={{ hidden: { top: "0%", opacity: 0 }, show: { top: ["0%", "100%"], opacity: [1, 1, 0], transition: { duration: 0.7, ease: [0.65, 0, 0.35, 1] } } }}
          aria-hidden="true"
        />
        <motion.div
          className="grid gap-12 lg:grid-cols-3 border border-[#1F1F28] bg-black p-6 sm:p-10"
          variants={{ hidden: { clipPath: "inset(0 0 100% 0)" }, show: { clipPath: "inset(0 0 0% 0)", transition: { duration: 0.7, ease: [0.65, 0, 0.35, 1] } } }}
        >
          <Col label="Education">
            {RESUME.education.map((e) => (
              <Entry key={e.title} e={e} />
            ))}
          </Col>
          <Col label="Experience">
            {RESUME.experience.map((e, i) => (
              <Entry key={i} e={e} />
            ))}
          </Col>
          <Col label="Technical skills">
            {RESUME.skills.map((s) => (
              <div key={s.group}>
                <p className="font-display text-sm font-bold uppercase tracking-wider text-[#F5F5F7]">{s.group}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <span key={it} className="font-mono text-[11px] tracking-[0.12em] uppercase border border-[#1F1F28] px-2.5 py-1 text-[#A1A1AA]">
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </Col>
        </motion.div>
      </motion.div>
    </div>
  </section>
);
