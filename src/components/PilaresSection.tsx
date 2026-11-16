import { BarChart3, Compass, Search, UserCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionCTA from "@/components/SectionCTA";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

type Pilar = { n: string; title: string; description: string; icon: LucideIcon };

const PILARES: Pilar[] = [
  {
    n: "01",
    title: "Estratégia",
    icon: Compass,
    description: "Cada campanha começa com um objetivo claro.",
  },
  {
    n: "02",
    title: "Google Ads",
    icon: Search,
    description: "Presença em pesquisas relevantes para sua atuação.",
  },
  {
    n: "03",
    title: "Otimização",
    icon: BarChart3,
    description: "Dados que orientam cada ajuste.",
  },
  {
    n: "04",
    title: "Qualificação",
    icon: UserCheck,
    description: "Foco em contatos alinhados ao seu escritório.",
  },
];

/** Serviço principal: gestão estratégica de tráfego pago (maior destaque visual). */
const PilaresSection = () => {
  const heading = useScrollAnimation(0.15);
  const grid = useScrollAnimation(0.1);

  const slide = (visible: boolean) =>
    cn(
      "transition-all duration-700 ease-out will-change-transform",
      visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    );

  return (
    <section className="relative bg-muted section-pad">
      <div className="container-premium max-w-container">
        <div ref={heading.ref} className={cn("text-center mx-auto max-w-4xl", slide(heading.isVisible))}>
          <p className="eyebrow-premium text-accent mb-4">Gestão estratégica de tráfego pago</p>
          <h2 className="text-h2 font-bold text-foreground">
            Menos cliques vazios.{" "}
            <span className="font-editorial text-gold-stripe">Mais oportunidades relevantes.</span>
          </h2>
          <p className="mt-5 text-lead text-muted-foreground">
            Seu escritório merece campanhas planejadas para alcançar as pessoas certas, no momento certo.
          </p>
        </div>

        <div
          ref={grid.ref}
          className={cn("mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6", slide(grid.isVisible))}
        >
          {PILARES.map((p) => {
            const Icon = p.icon;
            return (
              <article
                key={p.n}
                className="flex flex-col rounded-2xl border border-accent/40 bg-card card-pad shadow-lg transition-colors duration-300 hover:border-accent"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl sm:text-4xl font-bold text-gold-stripe leading-none">{p.n}</span>
                  <Icon size={28} strokeWidth={2} className="text-accent" aria-hidden />
                </div>
                <h3 className="mt-4 text-card-title font-bold text-foreground">{p.title}</h3>
                <p className="mt-3 text-body text-muted-foreground">{p.description}</p>
              </article>
            );
          })}
        </div>

        <SectionCTA
          label="Quero uma estratégia para meu escritório"
          message="Olá! Quero uma estratégia de tráfego pago para o meu escritório."
          trackLabel="cta_trafego_pago"
          anchor="formulario"
        />
      </div>
    </section>
  );
};

export default PilaresSection;
