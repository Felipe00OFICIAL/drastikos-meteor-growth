import type { ReactNode } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import meteoroVidro from "@/assets/meteoro-vidro.webp";
import { getWhatsAppUrl, trackCTAClick, trackWhatsAppClick } from "@/lib/tracking";

const waLink = (msg: string) => getWhatsAppUrl(msg);

const stats = [
  { value: "+7", label: "anos de mercado" },
  { value: "Brasil", label: "atendimento em todo o país" },
  { value: "+90%", label: "de satisfação" },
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
  /** Linha discreta abaixo do subtítulo (ex.: "Atendimento | Comercial | ..."). */
  pipelineLine?: string;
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
  pipelineLine,
}: NicheHeroProps) => {

  return (
    <>
    <section className="hero-glow relative w-full overflow-hidden pt-24 lg:pt-28">
      {/* Meteoro de vidro iridescente: sangra pela borda direita no desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-[-6%] top-1/2 -translate-y-[46%] w-[min(54vw,820px)]"
      >
        <img
          src={meteoroVidro}
          alt=""
          width={1254}
          height={1254}
          decoding="async"
          {...({ fetchpriority: "high" } as Record<string, string>)}
          className="glass-float w-full h-auto mix-blend-multiply dark:mix-blend-screen dark:opacity-80 [mask-image:radial-gradient(closest-side,#000_72%,transparent)]"
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 pt-10 pb-14 lg:pt-20 lg:pb-28 lg:min-h-[640px] flex items-center">
        <div className="w-full lg:max-w-[680px] flex flex-col items-start gap-5 lg:gap-6 min-w-0">
          {(specialty || eyebrowLabel) && (
            <p className="eyebrow-premium text-foreground">
              <Sparkles className="w-3.5 h-3.5" strokeWidth={2} aria-hidden />
              {eyebrowLabel && <span className="text-foreground/60">{eyebrowLabel}</span>}
              {specialty && <span>{specialty}</span>}
            </p>
          )}

          <h1
            style={{ fontSize: "clamp(42px, 4.6vw, 76px)", lineHeight: 1.03, letterSpacing: "-0.04em" }}
            className="font-heading font-medium text-foreground max-w-full"
          >
            {title ?? "Estratégia, inovação e resultado."}
          </h1>

          {subtitle && (
            <p className="text-[17px] leading-relaxed text-muted-foreground max-w-[44ch]">
              {subtitle}
            </p>
          )}

          {pipelineLine && (
            <p className="eyebrow-premium text-muted-foreground">{pipelineLine}</p>
          )}

          {authorityText && (
            <p className="text-[17px] leading-relaxed text-muted-foreground max-w-[44ch]">
              {authorityText}
            </p>
          )}

          {phrase && (
            <h2 className="font-heading text-h3 text-foreground max-w-2xl">
              {phrase}
            </h2>
          )}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3 w-full sm:w-auto">
            <a
              href={waLink(ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium group whitespace-normal text-center"
              onClick={() => {
                if (ctaTrackingLabel) trackWhatsAppClick(ctaTrackingLabel);
              }}
            >
              {ctaLabel}
              <ArrowUpRight className="btn-arrow w-4 h-4 shrink-0" aria-hidden />
            </a>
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
                className="btn-outline-premium"
              >
                {secondaryLabel}
              </button>
            )}
          </div>

          {helperText && (
            <p className="font-mono text-[12px] uppercase tracking-[0.05em] text-muted-foreground max-w-md">
              {helperText}
            </p>
          )}

          {highlights && highlights.length > 0 && (
            <ul className="flex flex-wrap gap-2 max-w-2xl">
              {highlights.map((h) => (
                <li key={h} className="rounded-full border border-border bg-background/70 px-3 py-1 text-aux text-foreground/80">
                  {h}
                </li>
              ))}
            </ul>
          )}

          {showStats && (
            <div className="flex flex-wrap gap-x-12 gap-y-6 pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-heading text-[32px] sm:text-[40px] font-normal leading-none tracking-[-0.04em] text-foreground whitespace-nowrap">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[13px] text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Mobile: o meteoro aparece abaixo do texto */}
          <img
            src={meteoroVidro}
            alt=""
            aria-hidden="true"
            width={1254}
            height={1254}
            decoding="async"
            className="lg:hidden glass-float mt-2 w-[88%] max-w-[420px] self-center h-auto mix-blend-multiply dark:mix-blend-screen [mask-image:radial-gradient(closest-side,#000_72%,transparent)]"
          />
        </div>
      </div>
    </section>

    {/* Faixa "quem confia": logo abaixo do hero, como cartão branco */}
    {aboveTitleImage && (
      <div className="relative bg-background">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 py-7 sm:py-8 flex flex-col sm:flex-row items-center gap-5 sm:gap-10 border-b border-border">
          {aboveTitleSide && <div className="shrink-0 text-center sm:text-left">{aboveTitleSide}</div>}
          <img
            src={aboveTitleImage}
            alt={aboveTitleImageAlt}
            width={1778}
            height={295}
            loading="lazy"
            decoding="async"
            className="block h-10 sm:h-12 w-auto max-w-full object-contain grayscale opacity-70"
          />
        </div>
      </div>
    )}
    </>
  );
};

export default NicheHero;
