import { motion, useReducedMotion } from "framer-motion";
import { openWhatsApp } from "@/lib/tracking";

const ChapterHero = () => {
  const reduce = useReducedMotion();
  const handleClick = () =>
    openWhatsApp(
      "Olá! Quero construir uma marca que não pode ser ignorada.",
      "hero_narrative"
    );

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex items-center pt-28 pb-24 sm:pt-40 sm:pb-32"
    >
      <div className="container mx-auto px-6 sm:px-10 lg:px-16 max-w-[1360px]">
        {/* Eyebrow */}
        <motion.div
          initial={reduce ? {} : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 mb-10 sm:mb-14"
        >
          <span className="h-px w-10 bg-petrol/60" />
          <span className="uppercase tracking-[0.28em] text-[10px] sm:text-xs text-petrol font-medium">
            Drastikos · Trajetória
          </span>
        </motion.div>

        {/* Headline */}
        <div className="max-w-[16ch] sm:max-w-[22ch]">
          <motion.h1
            initial={reduce ? {} : { opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-ink-900 leading-[0.98] tracking-[-0.03em] text-[clamp(3rem,9vw,8.5rem)]"
          >
            Nós não fazemos <em className="not-italic text-petrol">marketing</em>.
            <br />
            Nós construímos empresas que não podem ser ignoradas.
          </motion.h1>
        </div>

        {/* Subhead */}
        <motion.p
          initial={reduce ? {} : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 sm:mt-16 font-body text-ink-500 text-lg sm:text-xl leading-[1.7] max-w-[52ch]"
        >
          Criamos posicionamentos. Construímos autoridade.
          <br className="hidden sm:block" />
          Transformamos percepção em valor. E estratégia em crescimento.
        </motion.p>

        <motion.div
          initial={reduce ? {} : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-14 sm:mt-20 flex items-center gap-6"
        >
          <button
            onClick={handleClick}
            className="group inline-flex items-center gap-3 text-ink-900 hover:text-petrol transition-colors duration-500"
          >
            <span className="font-body text-sm uppercase tracking-[0.22em]">
              Iniciar a trajetória
            </span>
            <span className="relative w-14 h-px bg-ink-900 group-hover:bg-petrol group-hover:w-20 transition-all duration-500" />
          </button>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="uppercase text-[10px] tracking-[0.3em] text-ink-400">scroll</span>
          <motion.span
            animate={reduce ? {} : { y: [0, 10, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="block w-px h-10 bg-ink-300"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ChapterHero;
