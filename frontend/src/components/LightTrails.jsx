import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export const LightTrails = ({ className = "" }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    let w = 0, h = 0, raf = 0, running = false, inView = true;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const make = (x) => ({
      x: x ?? -Math.random() * w * 0.5,
      y: Math.random() * h,
      len: 90 + Math.random() * 300,
      v: 6 + Math.random() * 18,
      a: 0.12 + Math.random() * 0.5,
      red: Math.random() > 0.22,
      lw: 0.5 + Math.random() * 1.1,
    });
    const trails = Array.from({ length: w < 640 ? 14 : 30 }, () => make(Math.random() * w));
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const t of trails) {
        const col = t.red ? "255,35,61" : "245,245,247";
        const g = ctx.createLinearGradient(t.x - t.len, 0, t.x, 0);
        g.addColorStop(0, `rgba(${col},0)`);
        g.addColorStop(1, `rgba(${col},${t.a})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = t.lw;
        ctx.beginPath();
        ctx.moveTo(t.x - t.len, t.y);
        ctx.lineTo(t.x, t.y);
        ctx.stroke();
      }
    };
    const step = () => {
      for (const t of trails) {
        t.x += t.v;
        if (t.x - t.len > w) Object.assign(t, make());
      }
      draw();
      raf = requestAnimationFrame(step);
    };
    const sync = () => {
      const should = inView && !document.hidden && !reduce;
      if (should && !running) {
        running = true;
        raf = requestAnimationFrame(step);
      } else if (!should && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };
    draw();
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      sync();
    });
    io.observe(c);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("resize", resize);
    };
  }, [reduce]);

  return <canvas ref={ref} className={`pointer-events-none ${className}`} aria-hidden="true" />;
};
