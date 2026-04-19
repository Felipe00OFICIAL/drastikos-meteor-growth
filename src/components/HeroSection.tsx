import { useState, useRef, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const desktopSlides = [
  { type: "video" as const, src: "/videos/hero.mp4" },
  { type: "image" as const, src: "/images/hero-slide-2.jpg" },
  { type: "image" as const, src: "/images/hero-slide-3.jpg" },
  { type: "image" as const, src: "/images/hero-slide-4.jpg" },
  { type: "image" as const, src: "/images/hero-slide-5.jpg" },
];

const mobileSlides = [
  { type: "video" as const, src: "/videos/hero.mp4" },
  { type: "image" as const, src: "/images/hero-mobile-1.jpg" },
  { type: "image" as const, src: "/images/hero-mobile-2.jpg" },
  { type: "image" as const, src: "/images/hero-mobile-3.jpg" },
  { type: "image" as const, src: "/images/hero-mobile-4.jpg" },
  { type: "image" as const, src: "/images/hero-mobile-5.jpg" },
  { type: "image" as const, src: "/images/hero-mobile-6.jpg" },
  { type: "image" as const, src: "/images/hero-mobile-7.jpg" },
  { type: "image" as const, src: "/images/hero-mobile-8.jpg" },
  { type: "image" as const, src: "/images/hero-mobile-9.jpg" },
  { type: "image" as const, src: "/images/hero-mobile-10.jpg" },
  { type: "image" as const, src: "/images/hero-mobile-11.jpg" },
  { type: "image" as const, src: "/images/hero-mobile-12.jpg" },
  { type: "image" as const, src: "/images/hero-mobile-13.jpg" },
  { type: "image" as const, src: "/images/hero-mobile-14.jpg" },
];

const HeroSection = () => {
  const isMobile = useIsMobile();
  const slides = isMobile ? mobileSlides : desktopSlides;
  const [current, setCurrent] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleWhatsAppClick = () => {
    openWhatsApp("Olá! Quero acelerar meus resultados com a Drastikos!", "hero_cta");
  };

  const goTo = useCallback((index: number) => {
    setCurrent(index);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1));
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));
  }, [slides.length]);

  // Autoplay: avança a cada 5s (vídeo fica 8s para dar tempo de assistir)
  useEffect(() => {
    const isVideo = slides[current]?.type === "video";
    const delay = isVideo ? 8000 : 5000;
    const timer = setTimeout(() => {
      setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [current, slides]);

  return (
    <section className="relative w-full h-[60vh] sm:h-[75vh] md:h-[85vh] overflow-hidden bg-background">
      {/* Slides */}
      <div
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div key={i} className="relative min-w-full h-full flex-shrink-0">
            {slide.type === "video" ? (
              <>
                <video
                  ref={videoRef}
                  src={slide.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-black/50" />
                {/* Hero text overlay - left side */}
                <div className="absolute inset-0 flex items-center z-10">
                  <div className="container mx-auto px-6 sm:px-8">
                    <div className="max-w-xl pr-12 sm:pr-16 md:pr-0">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-medium mb-6">
                        <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                        <span>Maior STARTUP de Marketing do Brasil</span>
                      </div>

                      <h1 className="font-bold text-white leading-[1.15] mb-4 font-display tracking-tight">
                        <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                          Agência de Marketing Digital Drastikos:
                        </span>
                        <span
                          className="block text-white/80 text-base sm:text-lg md:text-xl lg:text-2xl mt-2 font-normal"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          Impactante como um Meteoro
                        </span>
                      </h1>

                      <p className="text-sm md:text-base text-white/80 mb-6 leading-relaxed">
                        Tenha um time completo de Marketing a partir de{" "}
                        <span className="text-accent font-bold text-lg sm:text-xl whitespace-nowrap">R$ 199,99</span>
                        <span className="text-white/70"> /mês</span>
                      </p>

                      <div className="flex mb-6">
                        <Button
                          size="lg"
                          className="gradient-cta text-white border-0 px-8 py-4 text-base font-semibold"
                          onClick={handleWhatsAppClick}
                        >
                          Quero Vender Mais
                        </Button>
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-white/60 text-xs">
                        <span className="whitespace-nowrap">✓ Sem compromisso</span>
                        <span className="whitespace-nowrap">✓ Resposta em 24h</span>
                        <span className="whitespace-nowrap">✓ +150 clientes</span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-background">
                <img
                  src={slide.src}
                  alt={`Serviço Drastikos ${i}`}
                  className="max-w-full max-h-full w-auto h-auto object-contain"
                  loading={i <= 1 ? "eager" : "lazy"}
                  onError={(e) => console.error("Hero img falhou:", slide.src, e)}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Arrow buttons - desktop discreto, mobile destacado */}
      <button
        onClick={prev}
        className="flex absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-10 md:h-10 rounded-full bg-accent md:bg-black/40 backdrop-blur-sm items-center justify-center text-white shadow-lg shadow-accent/50 md:shadow-none ring-2 ring-white/80 md:ring-0 hover:bg-accent/90 md:hover:bg-black/60 transition-colors"
        aria-label="Slide anterior"
      >
        <ChevronLeft className="w-6 h-6 md:w-5 md:h-5" />
      </button>
      <button
        onClick={next}
        className="flex absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-10 md:h-10 rounded-full bg-accent md:bg-black/40 backdrop-blur-sm items-center justify-center text-white shadow-lg shadow-accent/50 md:shadow-none ring-2 ring-white/80 md:ring-0 hover:bg-accent/90 md:hover:bg-black/60 transition-colors"
        aria-label="Próximo slide"
      >
        <ChevronRight className="w-6 h-6 md:w-5 md:h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === current
                ? "bg-white scale-110"
                : "bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Ir para slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
