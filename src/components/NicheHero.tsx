import { useEffect, useRef, type ReactNode } from "react";
import { ArrowRight, Star, Handshake, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl, trackWhatsAppClick } from "@/lib/tracking";

const waLink = (msg: string) => getWhatsAppUrl(msg);

const heroVideoWebmSrc = "/videos/hero.webm?v=20260707";
const heroVideoMp4Src = "/videos/hero.mp4?v=20260707";

const stats = [
  { value: "+ de 7", label: "anos de mercado", icon: Star },
  { value: "Atendimento", label: "em todo Brasil", icon: Handshake },
  { value: "+ 90%", label: "de satisfação", icon: Trophy },
];

interface NicheHeroProps {
  phrase: ReactNode;
  specialty?: string;
  ctaLabel?: string;
  ctaMessage?: string;
  authorityText?: ReactNode;
  ctaTrackingLabel?: string;
  eyebrowLabel?: string;
  title?: ReactNode;
  helperText?: string;
}


const NicheHero = ({
  phrase,
  specialty,
  ctaLabel = "Quero transformar meu negócio",
  ctaMessage = "Olá! Quero transformar meu negócio com a Drastikos.",
  authorityText,
  ctaTrackingLabel,
  eyebrowLabel = "Marketing especialista para",
  title,
  helperText,
}: NicheHeroProps) => {

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const tryPlay = () => {
      if (!video.paused) return;
      video.play().catch(() => {});
    };
    tryPlay();
    document.addEventListener("visibilitychange", tryPlay);
    return () => document.removeEventListener("visibilitychange", tryPlay);
  }, []);

  return (
    <section className="relative w-full bg-[#F9FAF8] overflow-hidden pt-16 lg:pt-20">
      {/* Mobile: badge fixo no canto superior esquerdo, sobre o vídeo */}
      {specialty && (
        <div className="lg:hidden absolute top-[68px] left-3 z-20">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/90 border border-[#C6A86A]/40 shadow-md backdrop-blur-sm">
            <span className="text-[10px] uppercase tracking-[0.15em] text-white/80 font-medium">
              {eyebrowLabel}
            </span>
            <span className="w-px h-2.5 bg-[#C6A86A]/60" aria-hidden />
            <span className="text-xs font-bold text-[#C6A86A]">
              {specialty}
            </span>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center min-h-[60vh] lg:min-h-[75vh]">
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

          <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start gap-4 lg:gap-7">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-black leading-[1.05] max-w-2xl text-center lg:text-left flex items-center flex-wrap justify-center lg:justify-start gap-x-2 gap-y-1">
              {title ?? (
                <>
                  <span>Estratégia</span>
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C6A86A]" aria-hidden />
                  <span>Inovação</span>
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C6A86A]" aria-hidden />
                  <span>Resultado</span>
                </>
              )}
            </h1>

            {authorityText && (
              <p className="text-base lg:text-xl font-medium text-black/70 leading-relaxed max-w-xl text-center lg:text-left -mt-2">
                {authorityText}
              </p>
            )}



            {/* Desktop: mantém o badge inline */}
            {specialty && (
              <div className="hidden lg:inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-black border border-[#C6A86A]/40 shadow-md -mt-1">
                <span className="text-xs uppercase tracking-[0.2em] text-white/80 font-medium">
                  {eyebrowLabel}
                </span>
                <span className="w-px h-3 bg-[#C6A86A]/60" aria-hidden />
                <span className="text-sm font-bold text-[#C6A86A]">
                  {specialty}
                </span>
              </div>
            )}

            <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-black leading-tight max-w-xl text-center lg:text-left">
              {phrase}
            </h3>


            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href={waLink(ctaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (ctaTrackingLabel) trackWhatsAppClick(ctaTrackingLabel);
                }}
              >
                <Button
                  size="lg"
                  className="rounded-full bg-gold-stripe text-white hover:brightness-110 px-7 py-6 sm:px-10 sm:py-8 text-base sm:text-lg font-semibold group shadow-lg whitespace-nowrap"
                >
                  {ctaLabel}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
            </div>

            {helperText && (
              <p className="text-xs sm:text-sm leading-relaxed text-black/60 max-w-sm text-center lg:text-left -mt-1">
                {helperText}
              </p>
            )}

            <div className="grid grid-cols-3 gap-x-1 sm:gap-x-4 gap-y-3 pt-2 w-full max-w-md lg:max-w-none mx-auto lg:mx-0">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center justify-center gap-1 sm:gap-2">
                    <Icon className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-accent shrink-0" strokeWidth={2.5} />
                    <div className="text-center leading-none">
                      <div className="text-xs sm:text-base md:text-xl font-extrabold text-black whitespace-nowrap">
                        {stat.value}
                      </div>
                      <div className="text-[10px] sm:text-xs md:text-sm text-muted-foreground whitespace-nowrap">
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

export default NicheHero;
