import { useEffect, useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

export const ProjectMedia = ({ project, className = "" }) => {
  const vref = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = vref.current;
    if (!v) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) {
        v.pause();
        setPlaying(false);
      }
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const canHover = () => window.matchMedia("(hover: hover)").matches;
  const hover = (on) => {
    const v = vref.current;
    if (!v || !canHover()) return;
    if (on) v.play().catch(() => {});
    else v.pause();
    setPlaying(on);
  };
  const toggle = () => {
    const v = vref.current;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div className={`media-frame relative overflow-hidden bg-black ${className}`} onMouseEnter={() => hover(true)} onMouseLeave={() => hover(false)}>
      {project.video ? (
        <video ref={vref} src={project.video} poster={project.image} muted loop playsInline preload="none" className="media-img h-full w-full object-cover" />
      ) : (
        <img src={project.image} alt={`${project.title} preview`} loading="lazy" className="media-img h-full w-full object-cover" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#08080C] via-transparent to-transparent" />
      <div className="absolute inset-0 media-spot" />
      <span className="media-sweep" aria-hidden="true" />
      {project.draft && (
        <span className="absolute left-3 top-3 font-mono text-[10px] tracking-[0.2em] uppercase bg-black/80 border border-[#1F1F28] px-2 py-1 text-[#A1A1AA]">
          Placeholder media
        </span>
      )}
      {project.video && (
        <button
          data-testid={`project-${project.id}-play-toggle`}
          onClick={toggle}
          aria-label={playing ? "Pause preview" : "Play preview"}
          className="absolute right-3 bottom-3 grid h-10 w-10 place-items-center bg-black/85 border border-[#FF233D]/60 text-[#F5F5F7] hover:bg-[#FF233D] hover:text-black transition-colors"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      )}
    </div>
  );
};
