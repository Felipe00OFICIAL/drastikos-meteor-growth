import { motion, useReducedMotion } from "framer-motion";
import atuacao from "@/assets/redesign/mosaico-atuacao-paulista.jpg.asset.json";
import honorarios from "@/assets/redesign/mosaico-honorarios.jpg.asset.json";
import estrategia from "@/assets/redesign/mosaico-estrategia.jpg";
import autoridade from "@/assets/redesign/mosaico-autoridade.jpg";

const panels: {
  img: string;
  alt: string;
  gray?: boolean;
  scrim?: string;
  lines: string[];
}[] = [
  {
    img: atuacao.url,
    alt: "Avenida Paulista ao anoitecer, vista elevada com trânsito e ciclovia vermelha entre arranha-céus",
    scrim: "bg-charcoal/45",
    lines: ["3 em cada 4 advogados já usam IA.", "Com IA, quase 3x mais chance de crescer.", "Quem não automatiza, fica para trás."],
  },
  {
    img: honorarios.url,
    alt: "Mãos ajustando placa metálica em painel de escritórios, com relatório financeiro à frente",
    scrim: "bg-charcoal/45",
    lines: ["+R$ 7M em honorários gerados.", "42 escritórios ativos em todo o Brasil.", "+7 anos de mercado."],
  },
  {
    img: estrategia,
    alt: "Escadaria de pedra em preto e branco",
    gray: true,
    lines: ["Diagnóstico.", "A gente implanta.", "Você aprova.", "Seu escritório roda."],
  },
  {
    img: autoridade,
    alt: "Escritório de advocacia sofisticado ao anoitecer",
    lines: ["Só 3 de cada 8 horas viram honorário.", "A automação tira o operacional da sua mesa.", "Você volta a advogar."],
  },
];

const MosaicoEditorialSection = () => {
  const reduce = useReducedMotion();
  return (
    <>
    <section aria-label="Direção de arte Drastikos" className="bg-background px-4 sm:px-8 pt-4">
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
      {panels.map((p, i) => (
        <motion.figure
          key={p.alt}
          initial={reduce ? false : "hidden"}
          whileInView="shown"
          viewport={{ once: true, amount: 0.2 }}
          className="group relative aspect-[16/10] overflow-hidden rounded-[20px] bg-charcoal"
        >
          <motion.div
            className="absolute inset-0"
            variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)" } }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.12 }}
          >
            <img
              src={p.img}
              alt={p.alt}
              width={1600}
              height={1000}
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover scale-[1.04] transition-transform duration-700 ease-out group-hover:scale-[1.075] ${p.gray ? "grayscale" : ""}`}
            />
            {p.scrim ? <div aria-hidden className={`pointer-events-none absolute inset-0 ${p.scrim}`} /> : null}
            <figcaption className="absolute inset-0 flex items-center justify-center px-5 text-center">
              <span className="flex flex-col items-center gap-[0.35em] font-heading font-medium leading-[1.1] tracking-[-0.03em] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.55)]">
                {p.lines.map((line) => (
                  <span key={line} className="text-[clamp(1.15rem,2.1vw,2rem)]">
                    {line}
                  </span>
                ))}
              </span>
            </figcaption>
          </motion.div>
        </motion.figure>
      ))}
      </div>
    </section>
    <p className="bg-background px-4 py-4 text-center font-mono text-[11px] uppercase tracking-[0.05em] text-muted-foreground">
      Fontes: pesquisa OAB SP, Jusbrasil, Trybe e ITS Rio (2026); Clio Legal Trends Report (2025).
    </p>
    </>
  );
};

export default MosaicoEditorialSection;
