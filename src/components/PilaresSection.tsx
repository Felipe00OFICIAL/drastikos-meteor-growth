import { BarChart3, Compass, Search, UserCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionCTA from "@/components/SectionCTA";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

type Pilar = { n: string; title: string; description: string; icon: LucideIcon };

const PILARES: Pilar[] = [
  {
    n: "01",
    title: "Planejamento estratégico",
    icon: Compass,
    description:
      "Entendemos a realidade do escritório, suas especialidades, região de atuação, posicionamento e objetivos antes de estruturar as campanhas.",
  },
  {
    n: "02",
    title: "Google Ads e aquisição",
    icon: Search,
    description:
      "Planejamos campanhas de pesquisa para ampliar a presença do escritório em buscas relevantes, considerando intenção de pesquisa, localização e regras aplicáveis à publicidade jurídica.",
  },
  {
    n: "03",
    title: "Gestão e otimização",
    icon: BarChart3,
    description:
      "Acompanhamos o desempenho das campanhas, analisamos indicadores e realizamos ajustes para buscar maior eficiência no uso da verba publicitária.",
  },
  {
    n: "04",
    title: "Qualidade das oportunidades",
    icon: UserCheck,
    description:
      "Mais do que contabilizar cliques e mensagens, buscamos compreender se os contatos gerados estão alinhados ao perfil e aos objetivos do escritório.",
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
          <p className="eyebrow-premium text-accent mb-4">Nossa principal especialidade</p>
          <h2 className="text-h2 font-bold text-foreground">
            Tráfego pago não é apenas anunciar.{" "}
            <span className="font-editorial text-gold-stripe">É investir com estratégia.</span>
          </h2>
          <p className="mt-5 text-lead text-muted-foreground">
            A Drastikos desenvolve e gerencia campanhas de tráfego pago para escritórios de advocacia
            que desejam ampliar sua visibilidade e atrair contatos alinhados às suas áreas de atuação.
          </p>
          <p className="mt-4 text-lead text-muted-foreground">
            Nossa gestão combina planejamento, segmentação, análise de dados e otimização contínua
            para utilizar o investimento publicitário com mais inteligência.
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
          label="Quero melhorar meu investimento em marketing"
          message="Olá! Quero melhorar o investimento em marketing do meu escritório."
          trackLabel="cta_trafego_pago"
          anchor="formulario"
        />
      </div>
    </section>
  );
};

export default PilaresSection;
