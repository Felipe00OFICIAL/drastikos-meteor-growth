import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const INDICADORES = [
  { title: "Investimento", text: "Para onde vai sua verba." },
  { title: "Custo por contato", text: "Quanto custa cada oportunidade inicial." },
  { title: "Qualificação", text: "Quem realmente faz sentido." },
  { title: "Conversão", text: "O que acontece depois do clique." },
  { title: "Performance", text: "Quais campanhas funcionam melhor." },
  { title: "Resultados comerciais", text: "A evolução das oportunidades, quando mensurável." },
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
          <p className="eyebrow-premium text-accent mb-4">Inteligência em cada decisão</p>
          <h2 className="text-h2 font-bold text-foreground">
            Chega de investir no escuro.
          </h2>
          <p className="mt-5 text-lead text-muted-foreground">
            Acompanhamos o que importa para melhorar suas campanhas.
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
          Dados não são apenas relatórios. São direção.
        </p>
      </div>
    </section>
  );
};

export default IndicadoresSection;
