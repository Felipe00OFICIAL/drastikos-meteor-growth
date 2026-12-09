import { useEffect, useRef, type ReactNode } from "react";
import { ArrowRight, ArrowDown, Star, Handshake, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl, trackCTAClick, trackWhatsAppClick } from "@/lib/tracking";

const waLink = (msg: string) => getWhatsAppUrl(msg);

const heroVideoWebmSrc = "/videos/hero.webm?v=20260707";
const heroVideoMp4Src = "/videos/hero.mp4?v=20260707";

const stats = [
  { value: "+ de 7", label: "anos de mercado", icon: Star },
  { value: "Atendimento", label: "em todo Brasil", icon: Handshake },
  { value: "+ 90%", label: "de satisfação", icon: Trophy },
];

interface NicheHeroProps {
  phrase?: ReactNode;
  specialty?: string;
  ctaLabel?: string;
  ctaMessage?: string;
  authorityText?: ReactNode;
  subtitle?: ReactNode;
  ctaTrackingLabel?: string;
  eyebrowLabel?: string;
  title?: ReactNode;
  helperText?: string;
  /** Caminho secundário: leva a uma seção da própria página (ex.: cases). */
  secondaryLabel?: string;
  secondaryAnchor?: string;
  highlights?: string[];
  /** Exibe a faixa de números (anos de mercado, satisfação etc.). Padrão: true. */
  showStats?: boolean;
  /** Faixa de imagem exibida acima do título (ex.: logos de escritórios). */
  aboveTitleImage?: string;
  aboveTitleImageAlt?: string;
  /** Texto exibido ao lado da faixa de imagem (ex.: número gerenciado). */
  aboveTitleSide?: ReactNode;
}


const NicheHero = ({
  phrase,
  specialty,
  ctaLabel = "Quero transformar meu negócio",
  ctaMessage = "Olá! Quero transformar meu negócio com a Drastikos.",
  authorityText,
  subtitle,
  ctaTrackingLabel,
  eyebrowLabel = "Marketing especialista para",
  title,
  helperText,
  secondaryLabel,
  secondaryAnchor,
  highlights,
  showStats = true,
  aboveTitleImage,
  aboveTitleImageAlt = "",
  aboveTitleSide,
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
    <section className="relative w-full bg-[#F3F4F2] overflow-hidden pt-24 lg:pt-20">
      {/* Mobile: badge fixo no canto superior esquerdo, sobre o vídeo */}
      {specialty && (
        <div className="lg:hidden absolute top-[84px] left-3 z-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/90 border border-[#C6A86A]/40 shadow-md backdrop-blur-sm">
            {eyebrowLabel && (
              <>
                <span className="text-xs uppercase tracking-[0.15em] text-white/80 font-medium">
                  {eyebrowLabel}
                </span>
                <span className="w-px h-3 bg-[#C6A86A]/60" aria-hidden />
              </>
            )}
            <span className="text-sm font-bold text-white">
              {specialty}
            </span>
          </div>
        </div>
      )}

      <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 xl:px-12 pt-8 pb-12 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[52fr_48fr] gap-8 lg:gap-10 items-center">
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
              className="block w-full h-auto max-w-[320px] sm:max-w-[440px] lg:max-w-none lg:w-[95%] max-h-[70vh] object-contain bg-transparent border-0 shadow-none [filter:brightness(0.976)]"
            >
              <source src={heroVideoWebmSrc} type="video/webm" />
              <source src={heroVideoMp4Src} type="video/mp4" />
            </video>
          </div>

          <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start gap-5 lg:gap-6 min-w-0">
            {aboveTitleImage && (
              <div className="flex flex-col items-center justify-center lg:items-start lg:justify-start gap-3 sm:gap-4 w-full">
                <img
                  src={aboveTitleImage}
                  alt={aboveTitleImageAlt}
                  width={1778}
                  height={295}
                  loading="eager"
                  decoding="async"
                  className="block h-10 sm:h-[52px] w-auto object-contain shrink-0"
                />
                {aboveTitleSide && (
                  <div className="min-w-0 text-center sm:text-left">{aboveTitleSide}</div>
                )}
              </div>
            )}

            <h1 style={{ fontSize: "clamp(52px, 5.6vw, 112px)", lineHeight: 0.95, letterSpacing: "-0.01em" }}
              className="font-heading font-extrabold text-black max-w-full text-center lg:text-left flex items-center flex-wrap justify-center lg:justify-start gap-x-2 gap-y-1">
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

            {subtitle && (
              <p className="text-lead text-black/70 max-w-[42ch] text-center lg:text-left">
                {subtitle}
              </p>
            )}

            {authorityText && (
              <p className="text-lg sm:text-xl lg:text-[clamp(22px,1.5vw,28px)] font-normal leading-snug text-black/70 max-w-[34ch] text-center lg:text-left">
                {authorityText}
              </p>
            )}



            {/* Desktop: mantém o badge inline */}
            {specialty && (
              <div className="hidden lg:inline-flex items-center gap-3 h-12 px-5 rounded-full bg-black border border-[#C6A86A]/40 shadow-md">
                {eyebrowLabel && (
                  <>
                    <span className="text-aux uppercase tracking-[0.2em] text-white/80 font-medium">
                      {eyebrowLabel}
                    </span>
                    <span className="w-px h-3.5 bg-[#C6A86A]/60" aria-hidden />
                  </>
                )}
                <span className="text-base font-bold text-white">
                  {specialty}
                </span>
              </div>
            )}

            {phrase && (
              <h3 className="font-heading text-h3 font-bold text-black max-w-2xl text-center lg:text-left">
                {phrase}
              </h3>
            )}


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
                  className="h-14 lg:h-[60px] px-8 rounded-full text-base lg:text-[17px] font-bold bg-gold-stripe text-charcoal hover:brightness-110 group shadow-lg"
                >
                  {ctaLabel}
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
            </div>

            {helperText && (
              <p className="text-aux leading-relaxed text-black/60 max-w-md text-center lg:text-left -mt-1">
                {helperText}
              </p>
            )}

            {secondaryLabel && secondaryAnchor && (
              <button
                type="button"
                onClick={() => {
                  trackCTAClick(
                    ctaTrackingLabel ? `${ctaTrackingLabel}_secundario` : "cta_secundario"
                  );
                  document
                    .getElementById(secondaryAnchor)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex items-center gap-2 text-body font-semibold text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                {secondaryLabel}
                <ArrowDown size={16} strokeWidth={2.5} aria-hidden />
              </button>
            )}

            {highlights && highlights.length > 0 && (
              <ul className="flex flex-wrap justify-center lg:justify-start gap-2 max-w-2xl">
                {highlights.map((h) => (
                  <li key={h} className="rounded-full border border-accent/40 px-3 py-1 text-aux font-semibold text-black/80">
                    {h}
                  </li>
                ))}
              </ul>
            )}

            {showStats && (
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 sm:gap-x-6 gap-y-3 pt-4 w-full max-w-xl lg:max-w-none mx-auto lg:mx-0">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="flex items-center justify-center gap-1.5 sm:gap-3 shrink-0">
                      <Icon className="w-4 h-4 sm:w-6 sm:h-6 text-accent shrink-0" strokeWidth={2.5} />
                      <div className="text-center leading-none min-w-0">
                        <div className="text-xl sm:text-3xl font-extrabold text-black whitespace-nowrap">
                          {stat.value}
                        </div>
                        <div className="mt-1 text-aux text-muted-foreground leading-tight whitespace-normal sm:whitespace-nowrap">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NicheHero;
