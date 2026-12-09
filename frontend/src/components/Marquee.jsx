import { Zap } from "lucide-react";
import { MARQUEE } from "../data/portfolio";

const Row = ({ hidden }) => (
  <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
    {MARQUEE.map((w) => (
      <span key={w} className="flex items-center">
        <span className="font-display font-bold uppercase text-4xl sm:text-6xl lg:text-7xl text-outline-soft px-8 whitespace-nowrap">{w}</span>
        <Zap className="h-6 w-6 text-[#FF233D]" aria-hidden="true" />
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <div data-testid="editorial-marquee" className="relative overflow-hidden border-y border-[#1F1F28] bg-black py-8 sm:py-10">
    <div className="marquee-track flex w-max">
      <Row />
      <Row hidden />
    </div>
  </div>
);
