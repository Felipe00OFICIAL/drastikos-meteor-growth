import { ArrowRight, Check } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

type Pilar = {
  n: string;
  title: string;
  description: string;
  items: string[];
};

const PILARES: Pilar[] = [
  {
    n: "01",
    title: "Posicionamento e autoridade",
    description:
      "A base que traduz o conhecimento do escritório em uma presença digital consistente.",
    items: [
      "Branding",
      "Sites profissionais",
      "Otimização para mecanismos de busca",
      "Conteúdo estratégico",
      "Presença digital",
    ],
  },
  {
    n: "02",
    title: "Visibilidade e oportunidades",
    description:
      "Canais e campanhas que ampliam o alcance junto a públicos realmente relevantes.",
    items: [
      "Google Ads",
      "Tráfego pago",
      "Estratégias de descoberta",
      "Otimização de campanhas",
      "Análise de contatos",
    ],
  },
  {
    n: "03",
    title: "Inteligência e performance",
    description:
      "Rotina, dados e atendimento organizados para decisões mais rápidas.",
    items: [
      "Automação",
      "Inteligência artificial",
      "CRM e processos de atendimento",
      "Acompanhamento de indicadores",
      "Consultoria estratégica",
    ],
  },
];

const goToServicos = () => {
  const el = document.getElementById("servicos");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

/**
 * Introdução estratégica ao portfólio: três pilares que agrupam os serviços
 * detalhados logo abaixo.
 */
const PilaresSection = () => {
  const heading = useScrollAnimation(0.15);
  const grid = useScrollAnimation(0.1);

  const slide = (visible: boolean) =>
    cn(
      "transition-all duration-700 ease-out will-change-transform",
      visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    );

  return (
    <section className="relative bg-muted py-16 sm:py-24 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <div ref={heading.ref} className={cn("text-center mx-auto max-w-3xl", slide(heading.isVisible))}>
          <p className="text-accent uppercase tracking-[0.25em] text-xs sm:text-sm font-semibold mb-4">
            Como atuamos
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Soluções <span className="text-gold-stripe">estratégicas</span>
          </h2>
          <p className="mt-5 text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed">
            Os serviços da Drastikos se organizam em três pilares, conforme o
            objetivo do escritório em cada momento.
          </p>
        </div>

        <div
          ref={grid.ref}
          className={cn(
            "mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6",
            slide(grid.isVisible)
          )}
        >
          {PILARES.map((p) => (
            <article
              key={p.n}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-8 transition-colors duration-300 hover:border-accent/50"
            >
              <span className="text-3xl sm:text-4xl font-bold text-gold-stripe leading-none">
                {p.n}
              </span>
              <h3 className="mt-4 text-lg sm:text-xl font-bold text-foreground leading-snug">
                {p.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {p.description}
              </p>
              <ul className="mt-5 pt-5 border-t border-border space-y-2">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-foreground/90">
                    <Check size={14} strokeWidth={3} className="mt-1 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={goToServicos}
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-accent transition-colors hover:text-foreground"
          >
            Ver os serviços em detalhe
            <ArrowRight
              size={14}
              strokeWidth={2.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default PilaresSection;
