import { Star } from "lucide-react";
import { advogadosTestimonials, type Depoimento } from "@/data/advogados-testimonials";
import SectionCTA from "@/components/SectionCTA";

const Card = ({ t }: { t: Depoimento }) => (
  <figure className="rounded-3xl bg-paper p-6 sm:p-7 shadow-[0_1px_0_hsl(var(--charcoal)/0.08)]">
    <div className="flex gap-0.5 mb-4" aria-label="Avaliação 5 de 5">
      {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />)}
    </div>
    <blockquote className="text-[15px] leading-relaxed text-charcoal">“{t.quote}”</blockquote>
    <figcaption className="mt-5">
      <span className="block font-bold text-charcoal">{t.name}</span>
      <span className="text-sm text-charcoal/60">{t.area}</span>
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
    <section aria-labelledby="depoimentos-title" className="bg-ice py-16 sm:py-24">
      <div className="container-premium">
        <div className="mb-12 max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal">Quem confiou na Drastikos</span>
          <h2 id="depoimentos-title" className="mt-3 text-charcoal text-[clamp(2.5rem,5vw,4.5rem)]">Experiências que merecem ser compartilhadas.</h2>
        </div>
        {/* Lista acessível: cada depoimento uma única vez */}
        <ul className="sr-only">
          {all.map((t) => <li key={t.name}>{t.name}, {t.area}: {t.quote}</li>)}
        </ul>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
          <Column items={cols[0]} duration={42} className="min-w-0" />
          <Column items={cols[1]} duration={50} className="hidden md:block" />
          <Column items={cols[2]} duration={46} className="hidden lg:block" />
        </div>
        <div className="mt-12"><SectionCTA label="Quero um diagnóstico estratégico" message="Olá! Quero um diagnóstico estratégico para o meu escritório." trackLabel="depoimentos_cta" /></div>
      </div>
    </section>
  );
};

export default DepoimentosColunasSection;
