import { ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "../data/portfolio";
import { SectionHead } from "./SectionHead";
import { TraceFrame } from "./TraceFrame";
import { ProjectMedia } from "./ProjectMedia";

const SPAN = {
  hero: "md:col-span-2 lg:col-span-8 lg:row-span-2",
  compact: "lg:col-span-4",
  tall: "md:col-span-2 lg:col-span-4 lg:row-span-2",
  wide: "md:col-span-2 lg:col-span-12",
};
const MEDIA = {
  hero: "aspect-[16/10] lg:aspect-auto lg:absolute lg:inset-0",
  compact: "aspect-[2/1]",
  tall: "aspect-[2/1] lg:aspect-auto lg:flex-1 lg:min-h-[280px]",
  wide: "aspect-[16/9] lg:aspect-auto lg:w-[58%] lg:h-[380px] lg:shrink-0",
};

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

const Links = ({ p }) =>
  p.demo || p.source ? (
    <div className="mt-6 flex flex-wrap gap-3">
      {p.demo && (
        <a data-testid={`project-${p.id}-demo-link`} href={p.demo} target="_blank" rel="noreferrer" className="chip-link">
          Live demo <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}
      {p.source && (
        <a data-testid={`project-${p.id}-source-link`} href={p.source} target="_blank" rel="noreferrer" className="chip-link">
          Source <Github className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  ) : null;

const ProjectCard = ({ p, i }) => (
  <TraceFrame testId={`project-card-${p.id}`} delay={i * 0.12} className={`group ${SPAN[p.layout]}`} onPointerMove={spot}>
    <article className={`relative flex h-full flex-col ${p.layout === "wide" ? "lg:flex-row" : ""} ${p.layout === "hero" ? "lg:justify-end lg:min-h-[680px]" : ""}`}>
      <ProjectMedia project={p} className={MEDIA[p.layout]} />
      <div className={`relative flex flex-col p-6 sm:p-8 ${p.layout === "wide" ? "lg:flex-1 lg:justify-center" : ""} ${p.layout === "hero" ? "lg:p-10 lg:pt-40 lg:bg-gradient-to-t lg:from-[#08080C] lg:via-[#08080C]/90 lg:to-transparent" : ""}`}>
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.25em] uppercase">
          <span className="text-[#FF233D]">{p.code}</span>
          <span className="text-[#A1A1AA]">{p.tagline}</span>
        </div>
        <h3 className={`mt-4 font-display font-bold uppercase tracking-tight text-[#F5F5F7] ${p.layout === "hero" ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"}`}>
          {p.title}
        </h3>
        <p className="mt-2 font-mono text-[11px] tracking-[0.2em] uppercase text-[#A1A1AA]">What I built</p>
        <p className={`mt-2 text-sm sm:text-base leading-relaxed text-[#A1A1AA] ${p.layout === "hero" ? "max-w-xl" : ""}`}>{p.built}</p>
        {p.stack.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools used">
          {p.stack.map((s) => (
            <li key={s} className="font-mono text-[11px] tracking-[0.12em] uppercase border border-[#1F1F28] px-2.5 py-1 text-[#F5F5F7] group-hover:border-[#FF233D]/40 transition-colors duration-300">
              {s}
            </li>
          ))}
        </ul>
        )}
        <Links p={p} />
      </div>
    </article>
  </TraceFrame>
);

export const Projects = () => (
  <section id="projects" className="relative bg-black px-5 sm:px-10 lg:px-16 py-24 sm:py-32" aria-labelledby="projects-title">
    <div className="mx-auto max-w-[1440px]">
      <SectionHead index="01" kicker="Work" title="Featured Projects">
        Each card is wired with a live trace. Placeholder visuals stay in until the real screenshots and clips arrive.
      </SectionHead>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.id} p={p} i={i} />
        ))}
      </div>
    </div>
  </section>
);
