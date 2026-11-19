import { motion, useReducedMotion } from "framer-motion";
import trafego from "@/assets/redesign/glass-trafego.jpg";
import branding from "@/assets/redesign/glass-branding.jpg";
import consultoria from "@/assets/redesign/glass-consultoria.jpg";
import automacao from "@/assets/redesign/glass-automacao.jpg";

const cards = [
  { chip: "Estratégia", title: "Tráfego Pago", img: trafego, featured: true,
    terms: ["Google Ads", "Meta Ads", "Captação qualificada", "Otimização", "Performance"] },
  { chip: "Identidade", title: "Branding", img: branding,
    terms: ["Logo", "Website", "Criativos", "Manual da marca", "Comunicação online e offline", "Materiais gráficos"] },
  { chip: "Direção", title: "Consultoria & Advisory", img: consultoria,
    terms: ["Diagnóstico", "Posicionamento", "Planejamento", "Acompanhamento", "Processos"] },
  { chip: "Eficiência", title: "Automação", img: automacao,
    terms: ["CRM", "Integrações", "Fluxos", "E-mail marketing", "Nutrição de leads", "Dashboards"] },
];

const Marquee = ({ terms }: { terms: string[] }) => {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {terms.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.08em] text-charcoal/60">
          <span className="px-3">{t}</span><span className="h-3 w-px bg-charcoal/20" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="rd-marquee group/marquee relative overflow-hidden" tabIndex={0} aria-label={terms.join(", ")}>
      <div className="rd-marquee-track flex w-max">{row(false)}{row(true)}</div>
    </div>
  );
};

const ServicosCardsSection = () => {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="servicos-cards-title" className="bg-ice py-16 sm:py-24">
      <div className="mx-auto max-w-[1920px] px-4 sm:px-8">
        <div className="mb-10 sm:mb-14 flex flex-col gap-3 max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Soluções</span>
          <h2 id="servicos-cards-title" className="text-charcoal text-[clamp(2.5rem,5vw,4.5rem)]">
            Tráfego pago no centro. Estrutura completa ao redor.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((c, i) => (
            <motion.article
              key={c.title}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: i * 0.09 }}
              className={`group min-w-0 flex flex-col rounded-[32px] bg-paper p-6 sm:p-8 shadow-[0_1px_0_hsl(var(--charcoal)/0.08)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_hsl(var(--charcoal)/0.35)] ${c.featured ? "ring-1 ring-gold/50" : ""}`}
            >
              <span className={`self-start rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-wide shadow-sm ${c.featured ? "border-gold/50 text-gold" : "border-charcoal/15 text-charcoal/60"}`}>
                {c.chip}
              </span>
              <div className="my-6 flex aspect-square items-center justify-center overflow-hidden">
                <img src={c.img} alt={`Escultura de vidro representando ${c.title}`} width={1024} height={1024} loading="lazy" decoding="async"
                  className="h-[88%] w-[88%] object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.03]" />
              </div>
              <h3 className="font-condensed uppercase text-charcoal text-[clamp(2.4rem,3.4vw,3.6rem)] leading-[0.95] tracking-tight mb-5">
                {c.title}
              </h3>
              <Marquee terms={c.terms} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicosCardsSection;
