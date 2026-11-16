import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const INDICADORES = [
  { title: "Investimento publicitário", text: "Quanto está sendo investido e como a verba é distribuída entre as campanhas." },
  { title: "Custo por contato", text: "Quanto custa gerar uma solicitação de contato atribuída às campanhas." },
  { title: "Qualidade dos contatos", text: "Quais oportunidades correspondem ao perfil de atuação do escritório." },
  { title: "Taxa de conversão", text: "Qual proporção dos acessos resulta nas ações que foram definidas como relevantes." },
  { title: "Desempenho por campanha", text: "Quais estratégias apresentam melhores resultados de acordo com os objetivos estabelecidos." },
  { title: "Resultados comerciais", text: "Quando há integração e dados disponíveis, acompanhamos a evolução das oportunidades no processo comercial do escritório." },
];

/** Indicadores explicativos — sem números fictícios. */
const IndicadoresSection = () => {
  const heading = useScrollAnimation(0.15);
  const grid = useScrollAnimation(0.1);
  const slide = (v: boolean) =>
    cn("transition-all duration-700 ease-out", v ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8");

  return (
    <section className="relative bg-muted section-pad">
      <div className="container-premium max-w-container">
        <div ref={heading.ref} className={cn("text-center mx-auto max-w-4xl", slide(heading.isVisible))}>
          <p className="eyebrow-premium text-accent mb-4">Gestão orientada por dados</p>
          <h2 className="text-h2 font-bold text-foreground">
            O que realmente importa na gestão das suas campanhas?
          </h2>
          <p className="mt-5 text-lead text-muted-foreground">
            Investir sem acompanhar resultados dificulta decisões. Por isso, trabalhamos com indicadores
            que ajudam a compreender a eficiência das campanhas e as oportunidades de melhoria.
          </p>
        </div>

        <div
          ref={grid.ref}
          className={cn("mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6", slide(grid.isVisible))}
        >
          {INDICADORES.map((i) => (
            <article key={i.title} className="rounded-2xl border border-border bg-card card-pad border-t-4 border-t-accent">
              <h3 className="text-card-title font-bold text-foreground">{i.title}</h3>
              <p className="mt-3 text-body text-muted-foreground">{i.text}</p>
            </article>
          ))}
        </div>

        <p className="mt-10 sm:mt-14 text-center text-h3 font-bold text-foreground max-w-3xl mx-auto">
          Decisões melhores começam com dados que fazem sentido para o seu negócio.
        </p>
      </div>
    </section>
  );
};

export default IndicadoresSection;
