import { ArrowRight, Phone } from "lucide-react";
import { openWhatsApp } from "@/lib/tracking";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

/**
 * Conversão final: último bloco da página, antes do rodapé.
 */
const FinalCTASection = () => {
  const anim = useScrollAnimation(0.2);

  return (
    <section className="relative bg-background py-16 sm:py-24 px-4 sm:px-6">
      <div className="container mx-auto max-w-4xl">
        <div
          ref={anim.ref}
          className={cn(
            "relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-12 sm:px-12 sm:py-16 text-center transition-all duration-700 ease-out",
            anim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[120%] -translate-x-1/2 opacity-25"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(232,162,60,0.55) 0%, rgba(232,162,60,0) 70%)",
            }}
          />

          <p className="relative text-accent uppercase tracking-[0.25em] text-xs sm:text-sm font-semibold mb-5">
            Próxima etapa
          </p>
          <h2 className="relative text-2xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Sua próxima etapa começa com uma{" "}
            <span className="text-gold-stripe">estratégia</span>.
          </h2>
          <p className="relative mt-5 mx-auto max-w-2xl text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed">
            Conte-nos sobre seu escritório, seus desafios e seus objetivos.
            Vamos entender como a Drastikos pode contribuir para o seu
            posicionamento digital.
          </p>

          <div className="relative mt-8 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={() =>
                openWhatsApp(
                  "Olá! Quero conversar sobre o marketing digital do meu escritório.",
                  "cta_final"
                )
              }
              className={cn(
                "group relative inline-flex items-center gap-2 rounded-full px-7 py-3.5",
                "text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-black",
                "shadow-[0_10px_28px_-10px_rgba(200,155,60,0.75)]",
                "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgba(200,155,60,0.9)]",
                "focus:outline-none focus:ring-2 focus:ring-accent/60 focus:ring-offset-2 focus:ring-offset-card"
              )}
              style={{
                background:
                  "linear-gradient(135deg, #F3D98A 0%, #D4A63E 45%, #C89B3C 100%)",
              }}
            >
              Conversar sobre meu escritório
              <ArrowRight
                size={16}
                strokeWidth={2.5}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <a
              href="https://wa.me/5511965439284"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Phone size={14} className="text-accent" />
              +55 (11) 9 6543-9284
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
