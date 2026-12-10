import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { GALLERY } from "../data/portfolio";
import { SectionHead } from "./SectionHead";
import { EASE, setScrollLocked } from "../lib/scroll";

const SPANS = { big: "col-span-2 row-span-2", tall: "row-span-2", wide: "col-span-2" };

const Lightbox = ({ index, setIndex }) => {
  const open = index !== null;
  const n = GALLERY.length;
  const go = (d) => setIndex((i) => (i + d + n) % n);

  useEffect(() => {
    setScrollLocked(open);
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const item = open ? GALLERY[index] : null;
  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && setIndex(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-black/95 backdrop-blur-md" />
        <Dialog.Content data-testid="gallery-lightbox-modal" className="fixed inset-0 z-[95] flex flex-col items-center justify-center p-4 sm:p-10 outline-none">
          <Dialog.Title className="sr-only">Gallery image {index + 1}</Dialog.Title>
          <Dialog.Description className="sr-only">{item?.caption}</Dialog.Description>
          {item && (
            <motion.img
              key={index}
              src={item.src}
              alt={item.caption}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="max-h-[78vh] max-w-full object-contain border border-[#FF233D]/50"
            />
          )}
          <div className="mt-5 flex w-full max-w-3xl items-center justify-between gap-4 font-mono text-xs tracking-[0.2em] uppercase text-[#A1A1AA]">
            <button data-testid="gallery-lightbox-prev" onClick={() => go(-1)} aria-label="Previous image" className="lb-btn">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-center" data-testid="gallery-lightbox-caption">
              <span className="text-[#FF233D]">{String(index + 1).padStart(2, "0")}/{String(n).padStart(2, "0")}</span> — {item?.caption}
            </span>
            <button data-testid="gallery-lightbox-next" onClick={() => go(1)} aria-label="Next image" className="lb-btn">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <Dialog.Close data-testid="gallery-lightbox-close" aria-label="Close" className="lb-btn absolute right-4 top-4 sm:right-8 sm:top-8">
            <X className="h-5 w-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export const Gallery = () => {
  const [index, setIndex] = useState(null);
  return (
    <section id="gallery" className="relative bg-black px-5 sm:px-10 lg:px-16 py-24 sm:py-32" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-[1440px]">
        <SectionHead index="04" kicker="Photo gallery" title="Field Log">
          Personal photos and HydroTwin captures. Select any frame to enlarge; use arrow keys to move through.
        </SectionHead>
        <motion.ul
          className="grid grid-flow-dense grid-cols-2 md:grid-cols-4 auto-rows-[150px] sm:auto-rows-[190px] lg:auto-rows-[230px] gap-3 sm:gap-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          {GALLERY.map((g, i) => (
            <motion.li
              key={g.src + i}
              className={SPANS[g.span] || ""}
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
            >
              <button
                data-testid={`gallery-thumb-${i}`}
                onClick={() => setIndex(i)}
                aria-label={`Enlarge: ${g.caption}`}
                className="thumb group relative block h-full w-full overflow-hidden bg-[#08080C]"
              >
                <img src={g.src} alt={g.caption} loading="lazy" style={{ objectPosition: g.pos || "50% 50%" }} className="h-full w-full object-cover grayscale-[60%] brightness-75 transition-[filter,transform] duration-700 ease-out group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-[1.04]" />
                <span className="absolute inset-0 border border-[#FF233D]/35 group-hover:border-[#FF233D] transition-colors duration-300" />
                <span className="absolute left-2 bottom-2 right-2 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-[#F5F5F7] opacity-90">
                  <span className="bg-black/80 px-1.5 py-0.5">{String(i + 1).padStart(2, "0")}</span>
                  <Maximize2 className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </div>
      <Lightbox index={index} setIndex={setIndex} />
    </section>
  );
};
