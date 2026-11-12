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
  <div className="w-[300px] sm:w-[380px] shrink-0 bg-card border border-border rounded-xl px-5 py-5 flex flex-col gap-4 shadow-sm mx-3">
    {/* Header: avatar left, name/profession/stars right */}
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white">
        <User className="w-5 h-5" />
      </div>
      <div className="flex flex-col">
        <span className="font-semibold text-foreground text-sm">{t.name}</span>
        <span className="text-muted-foreground text-xs">{t.area}</span>
        <div className="flex gap-0.5 mt-1">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star key={idx} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
      </div>
    </div>
    {/* Quote below */}
    <p className="text-foreground/90 text-sm leading-relaxed">
      “{t.quote}”
    </p>
  </div>
);

interface TestimonialsCarouselProps {
  testimonials?: Testimonial[];
  heading?: React.ReactNode;
  eyebrow?: string;
  showCta?: boolean;
}

const TestimonialsCarousel = ({
  testimonials: items = testimonials,
  heading,
  eyebrow,
  showCta = true,
}: TestimonialsCarouselProps = {}) => {
  const loop = [...items, ...items];
  const autoplay = useRef(
    Autoplay({ delay: 10000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  return (
    <section className="py-8 sm:py-12 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 mb-6">
        <div className="text-center">
          {eyebrow && (
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-accent mb-2 sm:mb-3">
              {eyebrow}
            </span>
          )}
          {heading ? (
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-foreground font-display">
              {heading}
            </h2>
          ) : (
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-foreground font-display flex flex-wrap items-baseline justify-center gap-x-2 sm:gap-x-3">
              <span>O que dizem nossos</span>
              <span className="text-gold-stripe">Clientes</span>
            </h2>
          )}
        </div>
      </div>

      {/* Desktop: marquee */}
      <div
        className="relative group hidden md:block"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>
      </div>

      {/* Mobile: one-at-a-time carousel with arrows + 10s autoplay */}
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
          label="Conversar sobre meu escritório"
          message="Olá! Li os depoimentos e quero conversar sobre o marketing digital do meu escritório."
          trackLabel="cta_depoimentos"
        />
      )}
    </section>
  );
};


export default TestimonialsCarousel;

