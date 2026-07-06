import { motion, useReducedMotion } from "framer-motion";
import { openWhatsApp } from "@/lib/tracking";

const ChapterCta = () => {
  const reduce = useReducedMotion();
  const handleClick = () =>
    openWhatsApp(
      "Quero transformar meu negócio com a Drastikos.",
      "final_cta_narrative"
    );

  return (
    <section
      id="cta"
      className="relative min-h-[100svh] w-full flex items-center py-32 sm:py-40"
    >
      <div className="container mx-auto px-6 sm:px-10 lg:px-16 max-w-[1360px]">
        <motion.div
          initial={reduce ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.4 }}
          className="max-w-[26ch] mx-auto text-center"
        >
          <div className="mb-12 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-petrol/60" />
            <span className="uppercase tracking-[0.28em] text-[10px] text-petrol">
              O convite
            </span>
            <span className="h-px w-10 bg-petrol/60" />
          </div>

          <motion.h2
            initial={reduce ? {} : { opacity: 0, y: 24, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-ink-900 leading-[1.02] tracking-[-0.03em] text-[clamp(2.6rem,7vw,6.8rem)]"
          >
            Seu próximo crescimento começa muito antes do primeiro <em className="text-petrol">anúncio</em>.
          </motion.h2>

          <motion.p
            initial={reduce ? {} : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.3 }}
            className="mt-10 font-body text-ink-500 text-lg sm:text-xl leading-[1.7] max-w-[52ch] mx-auto"
          >
            Começa pela decisão de construir uma empresa impossível de ser ignorada.
          </motion.p>

          <motion.div
            initial={reduce ? {} : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-16 flex flex-col items-center gap-6"
          >
            <button
              onClick={handleClick}
              className="group relative inline-flex items-center gap-4 px-10 py-5 border border-ink-900 hover:border-petrol bg-ink-900 hover:bg-petrol text-paper transition-all duration-500"
            >
              <span className="font-body text-sm uppercase tracking-[0.26em] whitespace-nowrap">
                Quero transformar meu negócio
              </span>
              <span className="w-10 h-px bg-paper group-hover:w-14 transition-all duration-500" />
            </button>

            <span className="font-body text-xs text-ink-400 uppercase tracking-[0.22em]">
              Conversa estratégica · sem compromisso
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ChapterCta;
