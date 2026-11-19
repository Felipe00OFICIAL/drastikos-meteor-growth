import { motion, useReducedMotion } from "framer-motion";
import marca from "@/assets/redesign/mosaico-marca.jpg";
import execucao from "@/assets/redesign/mosaico-execucao.jpg";
import estrategia from "@/assets/redesign/mosaico-estrategia.jpg";
import autoridade from "@/assets/redesign/mosaico-autoridade.jpg";

const panels = [
  { img: marca, alt: "Meteorito de obsidiana com veios dourados sobre fundo verde", word: "Diagnóstico" },
  { img: execucao, alt: "Monograma D em metal escovado sobre azul-marinho", word: "Estratégia" },
  { img: estrategia, alt: "Escadaria de pedra em preto e branco", word: "Execução", gray: true },
  { img: autoridade, alt: "Escritório de advocacia sofisticado ao anoitecer", word: "Autoridade" },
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
          <figcaption className="absolute inset-0 flex items-center justify-center">
            <span className="font-condensed uppercase leading-none text-ice text-[clamp(3.5rem,10vw,10rem)] tracking-tight drop-shadow-lg">{p.word}</span>
          </figcaption>
          </motion.div>
        </motion.figure>
      ))}
    </section>
  );
};

export default MosaicoEditorialSection;
