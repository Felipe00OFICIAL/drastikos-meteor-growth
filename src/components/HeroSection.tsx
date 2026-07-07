import { useEffect, useRef } from "react";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const heroVideoWebmSrc = "/videos/hero.webm?v=20260707";
const heroVideoMp4Src = "/videos/hero.mp4?v=20260707";

const stats = [
  { value: "+ de 7", label: "anos\nde mercado" },
  { value: "Atendimento", label: "em todo Brasil" },
  { value: "90%+", label: "de\nsatisfação" },
];

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;

    const tryPlay = () => {
      video.play().catch(() => {
        /* autoplay bloqueado — nada a fazer, o navegador tentará novamente */
      });
    };

    tryPlay();
    video.addEventListener("canplay", tryPlay, { once: true });
    document.addEventListener("visibilitychange", tryPlay);

    return () => {
      video.removeEventListener("canplay", tryPlay);
      document.removeEventListener("visibilitychange", tryPlay);
    };
  }, []);

  return (
    <section className="relative w-full bg-[#F9FAF8] overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[60vh] lg:min-h-[75vh]">
          {/* Left: authority tagline + CTA + stats */}
          <div className="flex flex-col items-center lg:items-start gap-6 lg:gap-8">
            <p className="font-heading text-2xl sm:text-3xl lg:text-4xl text-black leading-tight max-w-md text-center lg:text-left">
              Drastikos — Líderes na construção de autoridade e credibilidade para escritórios e consultórios de alto padrão.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Button
                size="lg"
                className="rounded-full bg-black text-white hover:bg-black/90 px-6 py-6 text-sm sm:text-base font-semibold group"
              >
                Quero transformar meu negócio
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>

              <button className="flex items-center gap-3 text-black hover:text-black/80 transition-colors">
                <span className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center">
                  <Play className="w-4 h-4 fill-black text-black ml-0.5" />
                </span>
                <span className="text-sm sm:text-base font-medium">Ver resultados</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 pt-2">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-sm sm:text-base font-bold text-black leading-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground whitespace-pre-line leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: looping video */}
          <div className="w-full flex justify-center lg:justify-end">
            <video
              key={heroVideoWebmSrc}
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            >
              <source src={heroVideoWebmSrc} type="video/webm" />
              <source src={heroVideoMp4Src} type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
