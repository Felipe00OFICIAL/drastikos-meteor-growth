import { Star, Quote } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface Testimonial {
  quote: string;
  name: string;
  area: string;
  initial: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "Sempre tive medo do CFM. A Drastikos cuidou de tudo dentro do CODAME. Hoje meu Instagram atrai pacientes toda semana.",
    name: "Dra. Camila R.",
    area: "Dermatologia · RJ",
    initial: "C",
  },
  {
    quote: "Aumentei meus honorários, porque agora o cliente já chega me vendo como especialista. A qualidade dos casos mudou completamente.",
    name: "Dr. Carlos V.",
    area: "Direito Tributário · SP",
    initial: "C",
  },
  {
    quote: "Saí do convênio com medo de ficar sem pacientes. A Drastikos montou minha estratégia particular e em 3 meses faturei mais do que no semestre inteiro de convênio.",
    name: "Dr. Rafael S.",
    area: "Estética Dental · Campinas",
    initial: "R",
  },
  {
    quote: "Lancei meu programa high ticket com a estratégia da Drastikos. Fechei 6 vagas em 3 semanas. Nunca imaginei que teria fila de espera.",
    name: "Nutricionista Carolina R.",
    area: "Emagrecimento Hormonal · BH",
    initial: "C",
  },
  {
    quote: "A Drastikos transformou completamente nosso posicionamento. Hoje atraímos exatamente o público que queríamos.",
    name: "Juliana C.",
    area: "Estética Corporal",
    initial: "J",
  },
  {
    quote: "Saí do MEI engessado e hoje tenho fila de espera. A diferença é parecer profissional.",
    name: "Rafael S.",
    area: "Personal Trainer",
    initial: "R",
  },
];

const TestimonialCard = ({ t }: { t: Testimonial }) => (
  <div className="w-[280px] sm:w-[420px] shrink-0 bg-card border border-border rounded-xl px-5 py-4 flex items-center gap-4 shadow-sm mx-3">
    <div className="w-11 h-11 shrink-0 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white font-bold text-sm">
      {t.initial}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2 mb-1">
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star key={idx} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
      </div>
      <p className="text-foreground/90 text-xs sm:text-sm leading-snug line-clamp-3">
        {t.quote}
      </p>
      <div className="mt-2 flex items-center gap-1.5 text-xs">
        <span className="font-semibold text-foreground truncate">{t.name}</span>
        <span className="text-muted-foreground truncate">· {t.area}</span>
      </div>
    </div>
  </div>
);

const TestimonialsCarousel = () => {
  const loop = [...testimonials, ...testimonials];
  const autoplay = useRef(
    Autoplay({ delay: 10000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  return (
    <section className="py-8 sm:py-12 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 mb-6">
        <div className="text-center">
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-foreground font-display flex flex-wrap items-baseline justify-center gap-x-2 sm:gap-x-3">
          <span>O que dizem nossos</span>
          <span className="text-accent">Clientes</span>
        </h2>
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
            {testimonials.map((t, i) => (
              <CarouselItem key={i} className="flex justify-center">
                <TestimonialCard t={t} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-2" />
          <CarouselNext className="-right-2" />
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
