import { useEffect, useRef, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
const WHATSAPP_BASE = "https://wa.me/5511965439284";
const waLink = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;

const heroVideoWebmSrc = "/videos/hero.webm?v=20260707";
const heroVideoMp4Src = "/videos/hero.mp4?v=20260707";

const stats = [
  { value: "+ de 7", label: "anos de mercado" },
  { value: "Atendimento", label: "em todo Brasil" },
  { value: "+ 90%", label: "de satisfação" },
];

interface NicheHeroProps {
  phrase: ReactNode;
  specialty?: string;
  ctaLabel?: string;
  ctaMessage?: string;
}

const NicheHero = ({
  phrase,
  specialty,
  ctaLabel = "Quero transformar meu negócio",
  ctaMessage = "Olá! Quero transformar meu negócio com a Drastikos.",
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
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[60vh] lg:min-h-[75vh]">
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

          <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start gap-5 lg:gap-7">
            <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-normal text-black leading-tight max-w-md text-center lg:text-left">
              Drastikos — Agência de Marketing Digital
            </h1>

            {specialty && (
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-black border border-[#C6A86A]/40 shadow-md -mt-1">
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/80 font-medium">
                  Marketing especialista para
                </span>
                <span className="w-px h-3 bg-[#C6A86A]/60" aria-hidden />
                <span className="text-[13px] sm:text-sm font-bold text-[#C6A86A]">
                  {specialty}
                </span>
              </div>
            )}

            <h3 className="font-heading text-base sm:text-lg lg:text-xl font-normal text-black/80 leading-snug max-w-md text-center lg:text-left -mt-1">
              {phrase}
            </h3>


            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a href={waLink(ctaMessage)} target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="rounded-full bg-gold-stripe text-white hover:brightness-110 px-6 py-6 text-sm sm:text-base font-semibold group shadow-lg"
                >
                  {ctaLabel}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-x-2 sm:gap-x-6 gap-y-4 pt-2 w-full">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-[10px] sm:text-base font-bold text-black leading-tight whitespace-nowrap">
                    {stat.value}
                  </div>
                  <div className="text-[9px] sm:text-sm text-muted-foreground leading-tight whitespace-nowrap">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NicheHero;
