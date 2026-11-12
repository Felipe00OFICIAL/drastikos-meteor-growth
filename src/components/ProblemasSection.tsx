import { Compass, Filter, Award, Share2, type LucideIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import SectionCTA from "@/components/SectionCTA";
import { Hexagon } from "@/components/SegmentosAtuamos";

type Problema = {
  n: string;
  title: string;
  text: string;
  icon: LucideIcon;
};

const PROBLEMAS: Problema[] = [
  {
    n: "01",
    title: "Dependência de indicações",
    text: "O escritório tem qualidade técnica, mas poucas ações estruturadas para ampliar sua visibilidade.",
    icon: Share2,
  },
  {
    n: "02",
    title: "Autoridade pouco percebida",
    text: "A experiência dos profissionais nem sempre está representada adequadamente no site, nas buscas e nos conteúdos digitais.",
    icon: Award,
  },
  {
    n: "03",
    title: "Contatos sem aderência",
    text: "A equipe dedica tempo a solicitações que não correspondem às especialidades, à localização ou ao perfil de atendimento do escritório.",
    icon: Filter,
  },
  {
    n: "04",
    title: "Marketing sem direção",
    text: "Existem publicações, anúncios e investimentos, mas faltam indicadores e uma estratégia integrada.",
    icon: Compass,
  },
];

/**
 * Bloco "O Problema" — abre a jornada logo após o hero, antes das provas.
 */
const ProblemasSection = () => {
  const heading = useScrollAnimation(0.15);
  const grid = useScrollAnimation(0.1);

  const slide = (visible: boolean) =>
    cn(
      "transition-all duration-700 ease-out will-change-transform",
      visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    );

  return (
    <section className="relative bg-background section-pad">
      <div className="container-premium max-w-container">
        <div ref={heading.ref} className={cn("text-center mx-auto max-w-3xl", slide(heading.isVisible))}>
          <p className="eyebrow-premium text-accent mb-4">
            O problema
          </p>
          <h2 className="text-h2 font-bold text-foreground">
            Seu escritório construiu uma reputação.{" "}
            <span className="text-gold-stripe">
              Mas ela está sendo percebida no ambiente digital?
            </span>
          </h2>
          <p className="mt-5 text-lead text-muted-foreground">
            Muitos escritórios possuem experiência e conhecimento relevantes,
            mas ainda dependem excessivamente de indicações para alcançar novos
            potenciais clientes.
          </p>
        </div>

        <div
          ref={grid.ref}
          className={cn(
            "mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6",
            slide(grid.isVisible)
          )}
        >
          {PROBLEMAS.map((p) => (
            <article
              key={p.n}
              className="flex flex-col rounded-2xl border border-border bg-card card-pad transition-colors duration-300 hover:border-accent/50"
            >
              <div className="flex items-center justify-between mb-5">
                <Hexagon Icon={p.icon} />
                <span className="text-aux font-bold tracking-[0.2em] text-muted-foreground/60">
                  {p.n}
                </span>
              </div>
              <h3 className="text-card-title font-bold text-foreground">
                {p.title}
              </h3>
              <p className="mt-3 text-body text-muted-foreground">
                {p.text}
              </p>
            </article>
          ))}
        </div>

        <SectionCTA
          label="Entender como podemos ajudar"
          message="Olá! Quero entender como a Drastikos pode ajudar meu escritório."
          trackLabel="cta_problema"
          anchor="solucoes"
        />
      </div>
    </section>
  );
};

export default ProblemasSection;
