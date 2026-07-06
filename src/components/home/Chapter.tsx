import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

type ChapterProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  full?: boolean; // full viewport height
};

/**
 * Editorial narrative wrapper. Every chapter fades in from below with a
 * soft blur, giving the impression of a single continuous story unfolding.
 * Uses transparent backgrounds so the global MeteorTrail canvas stays visible.
 */
const Chapter = ({ id, children, className = "", full = false }: ChapterProps) => {
  const reduce = useReducedMotion();
  return (
    <motion.section
      id={id}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 30, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.02, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className={
        (full ? "min-h-[100svh] " : "min-h-[70svh] ") +
        "relative w-full flex items-center py-24 sm:py-32 md:py-40 " +
        className
      }
    >
      <div className="container mx-auto px-6 sm:px-10 lg:px-16 max-w-[1360px] w-full">
        {children}
      </div>
    </motion.section>
  );
};

export default Chapter;

export const ChapterLabel = ({ number, label }: { number: string; label: string }) => (
  <div className="flex items-center gap-4 mb-10 sm:mb-14">
    <span className="font-serif text-petrol text-2xl sm:text-3xl italic">{number}</span>
    <span className="h-px w-10 bg-ink-200" />
    <span className="uppercase tracking-[0.22em] text-[10px] sm:text-xs text-ink-400 font-medium">
      {label}
    </span>
  </div>
);

export const Serif = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h2
    className={
      "font-serif text-ink-900 leading-[1.02] tracking-[-0.02em] " +
      "text-[clamp(2.4rem,6vw,5.6rem)] " +
      className
    }
  >
    {children}
  </h2>
);

export const Body = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p
    className={
      "font-body text-ink-500 text-lg sm:text-xl leading-[1.7] max-w-[62ch] " + className
    }
  >
    {children}
  </p>
);
