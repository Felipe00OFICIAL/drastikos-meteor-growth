import { useState, useRef, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import { useIsMobile } from "@/hooks/use-mobile";
import profissoesCards from "@/assets/profissoes-cards.png.asset.json";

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
                {/* Mobile bottom image */}
                <img
                  src="/hero-bottom-mobile.png"
                  alt="Imagem decorativa inferior"
                  width={1024}
                  height={1024}
                  className="absolute bottom-0 left-0 right-0 w-full h-[35%] object-cover z-[5] block md:hidden"
                  loading="eager"
                />
                {/* Hero text overlay - left side */}
                <div className="absolute inset-0 flex flex-col items-start pt-20 z-10 h-full">
                  <div className="container mx-auto px-6 sm:px-8 h-full">
                    <div className="max-w-[980px] w-full flex flex-col flex-1 min-h-0">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-medium mb-6">
                        <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                        <span>Maior STARTUP de Marketing do Brasil</span>
                      </div>

                      <h1 className={`w-full font-bold text-white leading-[1.15] mb-4 font-display tracking-tight ${isMobile ? '[animation:none] [transition:none]' : ''}`}>
                        <span className={`block text-[clamp(1.125rem,4vw,3rem)] whitespace-nowrap ${isMobile ? '[animation:none] [transition:none]' : ''}`}>
                          Marketing para Doutores:
                        </span>
                        <div className="flex flex-col items-center text-center w-full">
                          <span className="block text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 font-medium mt-2 whitespace-nowrap">
                            Atraia 10x mais Clientes e Pacientes qualificados.
                          </span>
                          <img
                            src={profissoesCards.url}
                            alt="Especialistas Drastikos: Advogado, Dentista, Médico, Esteticista e Nutricionista"
                            width={940}
                            height={580}
                            className="mt-[5px] mb-[5px] relative left-1/2 -translate-x-1/2 w-[154vw] sm:w-full max-w-none max-h-[calc(84vh-356px)] sm:max-h-[calc(105vh-374px)] md:max-h-[calc(119vh-416px)] object-contain drop-shadow-2xl"
                            loading="eager"
                          />
                        </div>
                      </h1>
                    </div>
                  </div>
                </div>


                {/* CTA at bottom of hero */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-start pl-4 z-20">
                  <Button
                    size="lg"
                    className="gradient-cta text-white border-0 px-3 py-1.5 text-xs font-semibold"
                    onClick={handleWhatsAppClick}
                  >
                    Quero atrair mais Clientes/Pacientes.
                  </Button>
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

      {/* Setas e dots removidos: apenas um slide */}
    </section>
  );
};

export default HeroSection;
