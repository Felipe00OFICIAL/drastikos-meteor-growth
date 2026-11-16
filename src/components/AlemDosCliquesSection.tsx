import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const ETAPAS = [
  { n: "01", title: "Visibilidade", text: "Presença em buscas relevantes para as áreas de atuação do escritório." },
  { n: "02", title: "Interesse", text: "Acessos de pessoas que demonstram interesse nos assuntos e serviços jurídicos anunciados." },
  { n: "03", title: "Contatos", text: "Solicitações recebidas pelos canais de atendimento do escritório." },
  { n: "04", title: "Qualificação", text: "Análise da aderência dos contatos às especialidades, região e perfil de atendimento." },
  { n: "05", title: "Acompanhamento", text: "Indicadores que permitem compreender o desempenho das campanhas e apoiar decisões comerciais." },
  { n: "06", title: "Crescimento", text: "Uma estratégia orientada a desenvolver oportunidades e contribuir para o crescimento sustentável do escritório." },
];

const AlemDosCliquesSection = () => {
  const heading = useScrollAnimation(0.15);
  const grid = useScrollAnimation(0.1);
  const slide = (v: boolean) =>
    cn("transition-all duration-700 ease-out", v ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8");

  return (
    <section className="relative bg-background section-pad">
      <div className="container-premium max-w-container">
        <div ref={heading.ref} className={cn("text-center mx-auto max-w-4xl", slide(heading.isVisible))}>
          <p className="eyebrow-premium text-accent mb-4">Performance com visão de negócio</p>
          <h2 className="text-h2 font-bold text-foreground">
            Cliques são apenas o começo.{" "}
            <span className="font-editorial text-gold-stripe">O crescimento exige uma estratégia completa.</span>
          </h2>
          <p className="mt-5 text-lead text-muted-foreground">
            Uma campanha pode gerar visualizações, acessos e mensagens. Mas o desempenho comercial de um
            escritório depende de outros fatores.
          </p>
          <p className="mt-4 text-lead text-muted-foreground">
            Por isso, nossa visão não termina no anúncio. Analisamos a jornada de aquisição para
            identificar oportunidades de melhoria desde a primeira pesquisa até o contato com o escritório.
          </p>
        </div>

        <div
          ref={grid.ref}
          className={cn("mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6", slide(grid.isVisible))}
        >
          {ETAPAS.map((e) => (
            <article key={e.n} className="rounded-2xl border border-border bg-card card-pad">
              <span className="text-3xl font-bold text-gold-stripe leading-none">{e.n}</span>
              <h3 className="mt-4 text-card-title font-bold text-foreground">{e.title}</h3>
              <p className="mt-3 text-body text-muted-foreground">{e.text}</p>
            </article>
          ))}
        </div>

        <p className="mt-10 sm:mt-14 text-center text-h3 font-bold text-foreground max-w-3xl mx-auto">
          Não buscamos apenas mais tráfego. Buscamos fazer com que cada investimento tenha um propósito claro.
        </p>
      </div>
    </section>
  );
};

export default AlemDosCliquesSection;
