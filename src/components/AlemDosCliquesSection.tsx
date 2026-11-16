import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const ETAPAS = [
  { n: "01", title: "Visibilidade", text: "Ser encontrado." },
  { n: "02", title: "Interesse", text: "Atrair atenção relevante." },
  { n: "03", title: "Contato", text: "Facilitar a primeira conversa." },
  { n: "04", title: "Qualificação", text: "Identificar oportunidades." },
  { n: "05", title: "Análise", text: "Entender o desempenho." },
  { n: "06", title: "Crescimento", text: "Evoluir com estratégia." },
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
          <p className="eyebrow-premium text-accent mb-4">Além dos anúncios</p>
          <h2 className="text-h2 font-bold text-foreground">
            O clique é só o começo.
          </h2>
          <p className="mt-5 text-lead text-muted-foreground">
            De que adianta gerar contatos se você não sabe quais viram oportunidades?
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
          Seu marketing precisa trabalhar a favor do seu negócio.
        </p>
      </div>
    </section>
  );
};

export default AlemDosCliquesSection;
