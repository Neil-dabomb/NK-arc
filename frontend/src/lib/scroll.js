import Lenis from "lenis";

let lenis = null;
export const EASE = [0.16, 1, 0.3, 1];

const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initLenis() {
  if (prefersReduced()) return () => {};
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  let id = requestAnimationFrame(function raf(t) {
    lenis?.raf(t);
    id = requestAnimationFrame(raf);
  });
  return () => {
    cancelAnimationFrame(id);
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToId(id) {
  const el = id === "top" ? document.body : document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(id === "top" ? 0 : el, { offset: 0 });
  else if (id === "top") window.scrollTo({ top: 0, behavior: prefersReduced() ? "auto" : "smooth" });
  else el.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth" });
}

export function jumpToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true });
  window.scrollTo(0, 0);
}

export function setScrollLocked(locked) {
  if (lenis) (locked ? lenis.stop() : lenis.start());
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
