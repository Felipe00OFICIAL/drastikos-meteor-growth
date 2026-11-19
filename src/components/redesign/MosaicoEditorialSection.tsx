import { motion, useReducedMotion } from "framer-motion";
import marca from "@/assets/redesign/mosaico-marca.jpg";
import execucao from "@/assets/redesign/mosaico-execucao.jpg";
import estrategia from "@/assets/redesign/mosaico-estrategia.jpg";
import autoridade from "@/assets/redesign/mosaico-autoridade.jpg";

const panels = [
  { img: marca, alt: "Meteorito de obsidiana com veios dourados sobre fundo verde", label: "Marca & Presença" },
  { img: execucao, alt: "Monograma D em metal escovado sobre azul-marinho", label: "Execução" },
  { img: estrategia, alt: "Escadaria de pedra em preto e branco", word: "Estratégia.", gray: true },
  { img: autoridade, alt: "Escritório de advocacia sofisticado ao anoitecer", label: "Autoridade" },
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
          <img src={p.img} alt={p.alt} width={1600} height={1000} loading="lazy" decoding="async"
            className={`h-full w-full object-cover scale-[1.04] transition-transform duration-700 ease-out group-hover:scale-[1.075] ${p.gray ? "grayscale" : ""}`} />
          {p.word && (
            <figcaption className="absolute inset-0 flex items-center justify-center">
              <span className="font-condensed uppercase leading-none text-ice text-[clamp(3.5rem,10vw,10rem)] tracking-tight drop-shadow-lg">{p.word}</span>
            </figcaption>
          )}
          {p.label && (
            <figcaption className="absolute left-5 bottom-5 rounded-full border border-ice/30 bg-charcoal/40 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ice backdrop-blur-md">
              {p.label}
            </figcaption>
          )}
          </motion.div>
        </motion.figure>
      ))}
    </section>
  );
};

export default MosaicoEditorialSection;
