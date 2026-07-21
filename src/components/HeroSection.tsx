import { useEffect, useRef } from "react";
import { ArrowRight, Star, Handshake, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";

const heroVideoWebmSrc = "/videos/hero.webm?v=20260707";
const heroVideoMp4Src = "/videos/hero.mp4?v=20260707";

const stats = [
  { value: "+ de 7", label: "anos de mercado", icon: Star },
  { value: "Atendimento", label: "em todo Brasil", icon: Handshake },
  { value: "+ 90%", label: "de satisfação", icon: Trophy },
];

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = () => {
      if (!video.paused) return;
      video.play().catch(() => {
        /* autoplay bloqueado — o navegador tentará novamente */
      });
    };

    tryPlay();
    document.addEventListener("visibilitychange", tryPlay);
    return () => document.removeEventListener("visibilitychange", tryPlay);
  }, []);

  return (
    <section className="relative w-full bg-[#F9FAF8] overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[60vh] lg:min-h-[75vh]">
          {/* Right on desktop / Top on mobile: looping video */}
          <div className="order-1 lg:order-2 w-full flex justify-center lg:justify-end">
            <video
              key={heroVideoWebmSrc}
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              tabIndex={-1}
              className="block w-full h-auto max-h-[38vh] sm:max-h-[50vh] lg:max-h-[80vh] max-w-[280px] sm:max-w-[360px] lg:max-w-none object-cover rounded-lg [clip-path:inset(2px)]"
            >
              <source src={heroVideoWebmSrc} type="video/webm" />
              <source src={heroVideoMp4Src} type="video/mp4" />
            </video>
          </div>

          {/* Left on desktop / Bottom on mobile: authority tagline + CTA + stats */}
          <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start gap-6 lg:gap-8">
            <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-normal text-black leading-tight max-w-md text-center lg:text-left">
              Drastikos — Agência de Marketing Digital
            </h1>
            <h3 className="font-heading text-base sm:text-lg lg:text-xl font-normal text-black/80 leading-snug max-w-md text-center lg:text-left -mt-2">
              Líderes na construção de autoridade e credibilidade para escritórios e consultórios de alto padrão.
            </h3>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Button
                size="lg"
                onClick={() =>
                  openWhatsApp(
                    "Olá! Quero transformar meu negócio com a Drastikos.",
                    "hero_cta_home"
                  )
                }
                className="rounded-full bg-gold-stripe text-white hover:brightness-110 px-6 py-6 text-sm sm:text-base font-semibold group shadow-lg"
              >
                Quero transformar meu negócio
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-x-1 sm:gap-x-4 gap-y-3 pt-2 w-full max-w-md lg:max-w-none mx-auto lg:mx-0">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="flex items-center justify-center gap-1 sm:gap-2"
                  >
                    <Icon
                      className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-gold-stripe shrink-0"
                      strokeWidth={2.5}
                    />
                    <div className="text-center leading-none">
                      <div className="text-[8px] sm:text-sm md:text-base font-bold text-black whitespace-nowrap">
                        {stat.value}
                      </div>
                      <div className="text-[7px] sm:text-[10px] md:text-xs text-muted-foreground whitespace-nowrap">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>

  );
};

export default HeroSection;
