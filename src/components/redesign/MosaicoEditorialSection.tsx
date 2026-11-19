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
    lines: ["Atuação em todo o Brasil.", "+7 anos de mercado.", "90% de satisfação."],
  },
  {
    img: honorarios.url,
    alt: "Mãos ajustando placa metálica em painel de escritórios, com relatório financeiro à frente",
    scrim: "bg-charcoal/45",
    lines: ["42 Escritórios Atendidos Ativamente.", "+R$ 7M em Honorários Gerados.", "1 Escritório Internacional."],
  },
  {
    img: estrategia,
    alt: "Escadaria de pedra em preto e branco",
    gray: true,
    lines: ["Diagnóstico.", "Estratégia.", "Execução.", "Evolução."],
  },
  {
    img: autoridade,
    alt: "Escritório de advocacia sofisticado ao anoitecer",
    lines: ["Acompanhamento Contínuo.", "Processos Válidados.", "Time Especializado."],
  },
];

const MosaicoEditorialSection = () => {
  const reduce = useReducedMotion();
  return (
    <section aria-label="Direção de arte Drastikos" className="grid grid-cols-1 md:grid-cols-2 bg-charcoal">
      {panels.map((p, i) => (
        <motion.figure
          key={p.alt}
          initial={reduce ? false : "hidden"}
          whileInView="shown"
          viewport={{ once: true, amount: 0.2 }}
          className="group relative aspect-[16/10] overflow-hidden"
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
              <span className="flex flex-col items-center gap-[0.42em] font-condensed uppercase leading-[1.05] tracking-tight text-ice [text-shadow:0_0_14px_rgba(0,0,0,0.7),0_2px_22px_rgba(0,0,0,0.55)]">
                {p.lines.map((line) => (
                  <span key={line} className="text-[clamp(1.05rem,2.1vw,1.9rem)]">
                    {line}
                  </span>
                ))}
              </span>
            </figcaption>
          </motion.div>
        </motion.figure>
      ))}
    </section>
  );
};

export default MosaicoEditorialSection;
