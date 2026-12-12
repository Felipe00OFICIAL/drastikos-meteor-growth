import { Star } from "lucide-react";
import { advogadosTestimonials, type Depoimento } from "@/data/advogados-testimonials";
import SectionCTA from "@/components/SectionCTA";

const Card = ({ t }: { t: Depoimento }) => (
  <figure className="rounded-[16px] bg-paper border border-border p-7 sm:p-8">
    <div className="flex gap-1 mb-5" aria-label="Avaliação 5 de 5">
      {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-foreground text-foreground" aria-hidden="true" />)}
    </div>
    {t.headline && <p className="mb-3 font-medium tracking-[-0.02em] text-charcoal text-lg">{t.headline}</p>}
    <blockquote className="text-[15px] sm:text-base leading-relaxed text-muted-foreground">“{t.quote}”</blockquote>
    <figcaption className="mt-6">
      <span className="block font-medium text-charcoal text-base">{t.name}</span>
      <span className="font-mono text-[11.5px] uppercase tracking-[0.05em] text-muted-foreground">{t.area}</span>
    </figcaption>
  </figure>
);

const Column = ({ items, duration, className = "" }: { items: Depoimento[]; duration: number; className?: string }) => (
  <div className={`rd-vcol relative h-[640px] overflow-hidden ${className}`}>
    <div className="rd-vtrack flex flex-col gap-5" style={{ animationDuration: `${duration}s` }}>
      <div className="flex flex-col gap-5">{items.map((t) => <Card key={t.name} t={t} />)}</div>
      <div className="flex flex-col gap-5" aria-hidden="true">{items.map((t) => <Card key={t.name} t={t} />)}</div>
    </div>
  </div>
);

const DepoimentosColunasSection = () => {
  const all = advogadosTestimonials;
  const cols = [
    [all[0], all[3], all[2]],
    [all[1], all[4]],
    [all[2], all[0], all[3]],
  ];
  return (
    <section aria-label="Depoimentos de clientes" className="bg-ice py-20 sm:py-28">
      {/* Lista acessível: cada depoimento uma única vez */}
      <ul className="sr-only">
        {all.map((t) => <li key={t.name}>{t.headline ? `${t.headline}. ` : ""}{t.name}, {t.area}: {t.quote}</li>)}
      </ul>
      <div className="container-premium text-center mb-10 sm:mb-12">
        <h2 className="text-h2 font-bold text-foreground">Não acredite em nós. Acredite neles.</h2>
      </div>
      <div className="grid gap-5 px-3 sm:px-6 md:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
        <Column items={cols[0]} duration={42} className="min-w-0" />
        <Column items={cols[1]} duration={50} className="hidden md:block" />
        <Column items={cols[2]} duration={46} className="hidden lg:block" />
      </div>
      <div className="container-premium mt-12"><SectionCTA label="Quero esses resultados no meu escritório" message="Olá! Quero um diagnóstico estratégico para o meu escritório." trackLabel="depoimentos_cta" /></div>
    </section>
  );
};

export default DepoimentosColunasSection;
