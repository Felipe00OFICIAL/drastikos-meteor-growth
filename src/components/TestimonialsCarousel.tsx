import { Star, User } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import SectionCTA from "@/components/SectionCTA";


interface Testimonial {
  quote: string;
  name: string;
  area: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "Sempre tive medo do CFM. A Drastikos cuidou de tudo dentro do CODAME. Hoje meu Instagram atrai pacientes toda semana.",
    name: "Dra. Camila R.",
    area: "Dermatologia · RJ",
  },
  {
    quote: "Aumentei meus honorários, porque agora o cliente já chega me vendo como especialista. A qualidade dos casos mudou completamente.",
    name: "Dr. Carlos V.",
    area: "Direito Tributário · SP",
  },
  {
    quote: "Saí do convênio com medo de ficar sem pacientes. A Drastikos montou minha estratégia particular e em 3 meses faturei mais do que no semestre inteiro de convênio.",
    name: "Dr. Rafael S.",
    area: "Estética Dental · Campinas",
  },
  {
    quote: "Lancei meu programa high ticket com a estratégia da Drastikos. Fechei 6 vagas em 3 semanas. Nunca imaginei que teria fila de espera.",
    name: "Nutricionista Carolina R.",
    area: "Emagrecimento Hormonal · BH",
  },
  {
    quote: "A Drastikos transformou completamente nosso posicionamento. Hoje atraímos exatamente o público que queríamos.",
    name: "Juliana C.",
    area: "Estética Corporal",
  },
  {
    quote: "Saí do MEI engessado e hoje tenho fila de espera. A diferença é parecer profissional.",
    name: "Rafael S.",
    area: "Personal Trainer",
  },
];

const TestimonialCard = ({ t }: { t: Testimonial }) => (
  <div className="w-[320px] sm:w-[420px] shrink-0 bg-card border border-border rounded-xl card-pad flex flex-col gap-4 shadow-sm mx-3">
    {/* Header: avatar left, name/profession/stars right */}
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white">
        <User className="w-6 h-6" />
      </div>
      <div className="flex flex-col">
        <span className="font-extrabold text-foreground text-card-title">{t.name}</span>
        <span className="text-muted-foreground text-aux">{t.area}</span>
        <div className="flex gap-0.5 mt-1">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star key={idx} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
      </div>
    </div>
    {/* Quote below */}
    <p className="text-lead text-foreground leading-relaxed">
      “{t.quote}”
    </p>
  </div>
);

interface TestimonialsCarouselProps {
  testimonials?: Testimonial[];
  heading?: React.ReactNode;
  eyebrow?: string;
  description?: string;
  ctaLabel?: string;
  showCta?: boolean;
}

const TestimonialsCarousel = ({
  testimonials: items = testimonials,
  heading,
  eyebrow,
  description,
  ctaLabel = "Conversar sobre meu escritório",
  showCta = true,
}: TestimonialsCarouselProps = {}) => {
  const loop = [...items, ...items];
  const autoplay = useRef(
    Autoplay({
      delay: 15000,
      stopOnInteraction: true,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
    })
  );

  return (
    <section className="section-pad relative overflow-hidden">
      <div className="container-premium max-w-container mb-6">
        <div className="text-center">
          {eyebrow && (
            <span className="inline-block eyebrow-premium text-accent mb-2 sm:mb-3">
              {eyebrow}
            </span>
          )}
          {heading ? (
            <h2 className="text-h2 font-bold text-foreground font-display">
              {heading}
            </h2>
          ) : (
            <h2 className="text-h2 font-bold text-foreground font-display flex flex-wrap items-baseline justify-center gap-x-2 sm:gap-x-3">
              <span>O que dizem nossos</span>
              <span className="text-gold-stripe">Clientes</span>
            </h2>
          )}
          {description && (
            <p className="mt-4 mx-auto max-w-2xl text-lead text-muted-foreground">{description}</p>
          )}
        </div>
      </div>

      {/* Desktop: marquee */}
      <div
        className="relative group hidden md:block"
        tabIndex={0}
        role="region"
        aria-label="Depoimentos de clientes"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div
          className="flex w-max animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none"
          style={{ animationDuration: "120s" }}
        >
          {loop.map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>
      </div>

      {/* Mobile: one-at-a-time carousel with arrows + 15s autoplay */}
      <div className="md:hidden px-6">
        <Carousel
          opts={{ loop: true, align: "center" }}
          plugins={[autoplay.current]}
          className="w-full max-w-sm mx-auto"
        >
          <CarouselContent>
            {items.map((t, i) => (
              <CarouselItem key={i} className="flex justify-center">
                <TestimonialCard t={t} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-2" />
          <CarouselNext className="-right-2" />
        </Carousel>
      </div>

      {showCta && (
        <SectionCTA
          label={ctaLabel}
          message="Olá! Li os depoimentos e quero conversar sobre o marketing digital do meu escritório."
          trackLabel="cta_depoimentos"
        />
      )}
    </section>
  );
};


export default TestimonialsCarousel;

