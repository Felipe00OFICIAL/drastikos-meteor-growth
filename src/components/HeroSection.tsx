import { useState, useRef, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import { ChevronLeft, ChevronRight, AlertCircle } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const desktopSlides = [
  { type: "video" as const, src: "/videos/hero.mp4" },
];

const mobileSlides = [
  { type: "video" as const, src: "/videos/hero.mp4" },
];

const HeroSection = () => {
  const isMobile = useIsMobile();
  const slides = isMobile ? mobileSlides : desktopSlides;
  const [current, setCurrent] = useState(0);
  const [showNote, setShowNote] = useState(false);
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
                {isMobile ? (
                  /* Mobile: vídeo otimizado mais leve */
                  <video
                    src="/videos/hero-mobile.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    poster="/videos/hero-poster.jpg"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  /* Desktop: vídeo com autoplay */
                  <video
                    ref={videoRef}
                    src={slide.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    poster="/videos/hero-poster.jpg"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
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

                      <h1 className={`font-bold text-white leading-[1.15] mb-4 font-display tracking-tight ${isMobile ? '[animation:none] [transition:none]' : ''}`}>
                        <span className={`block text-2xl sm:text-3xl md:text-4xl lg:text-5xl ${isMobile ? '[animation:none] [transition:none]' : ''}`}>
                          Agência de Marketing Digital Drastikos:
                        </span>
                        <span
                          className={`block text-white/80 text-base sm:text-lg md:text-xl lg:text-2xl mt-2 font-normal ${isMobile ? '[animation:none] [transition:none]' : ''}`}
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          Impactante como um Meteoro
                        </span>
                      </h1>

                      <p className="text-sm md:text-base text-white/80 mb-6 leading-relaxed">
                        Tenha um time completo de Marketing a partir de{" "}
                        <span className="text-accent font-bold text-lg sm:text-xl whitespace-nowrap">R$ 199,99</span>
                        <span className="text-white/70"> /mês</span>
                        <span className="relative inline-flex items-center align-middle ml-2">
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); setShowNote((v) => !v); }}
                            aria-label={showNote ? "Fechar aviso" : "Mostrar aviso"}
                            className={`relative inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-red-600 text-white shadow-lg ${showNote ? "" : "animate-pulse"}`}
                          >
                            {!showNote && (
                              <span className="absolute inset-0 rounded-full bg-red-600 animate-ping opacity-60" />
                            )}
                            <AlertCircle className="relative w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                          {showNote && (
                            <button
                              type="button"
                              onClick={() => setShowNote(false)}
                              className="absolute left-7 top-1/2 -translate-y-1/2 z-30 max-w-[240px] sm:max-w-xs text-left bg-white/95 text-red-600 text-[10px] sm:text-xs leading-snug rounded-lg shadow-lg px-3 py-2 animate-fade-in"
                              aria-label="Fechar aviso"
                            >
                              Obs: Projeto com execução progressiva em até 12 meses. Entrega integral antecipada mediante quitação total.
                            </button>
                          )}
                        </span>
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

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-white/75 text-xs">
                        <span className="whitespace-nowrap">✓ Sem compromisso</span>
                        <span className="whitespace-nowrap">✓ Resposta em 24h</span>
                        <span className="whitespace-nowrap">✓ +150 clientes ou pacientes</span>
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
                  width={1920}
                  height={1080}
                  className="max-w-full max-h-full w-auto h-auto object-contain"
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  decoding={i === 0 ? "sync" : "async"}
                  onError={(e) => console.error("Hero img falhou:", slide.src, e)}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Aviso piscante: bolinha com exclamação que abre/fecha a observação */}
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 flex items-end gap-2">
        {showNote && (
          <button
            type="button"
            onClick={() => setShowNote(false)}
            className="max-w-[260px] sm:max-w-xs text-left bg-white/95 text-red-600 text-[10px] sm:text-xs leading-snug rounded-lg shadow-lg px-3 py-2 animate-fade-in"
            aria-label="Fechar aviso"
          >
            Obs: Projeto com execução progressiva em até 12 meses. Entrega integral antecipada mediante quitação total.
          </button>
        )}
        <button
          type="button"
          onClick={() => setShowNote((v) => !v)}
          aria-label={showNote ? "Fechar aviso" : "Mostrar aviso"}
          className={`relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-red-600 text-white shadow-lg ${showNote ? "" : "animate-pulse"}`}
        >
          {!showNote && (
            <span className="absolute inset-0 rounded-full bg-red-600 animate-ping opacity-60" />
          )}
          <AlertCircle className="relative w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      {/* Setas e dots removidos: apenas um slide */}
    </section>
  );
};

export default HeroSection;
