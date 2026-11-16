import { openLeadForm } from "@/lib/lead-form-modal";
import { ArrowRight } from "lucide-react";
import { trackCTAClick } from "@/lib/tracking";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

/**
 * Conversão final: último bloco da página, antes do rodapé.
 */
const FinalCTASection = () => {
  const anim = useScrollAnimation(0.2);

  return (
    <section className="relative bg-background section-pad">
      <div className="container-premium max-w-container-narrow">
        <div
          ref={anim.ref}
          className={cn(
            "relative overflow-hidden rounded-3xl border border-border bg-card card-pad text-center transition-all duration-700 ease-out",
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

          <p className="relative eyebrow-premium text-accent mb-5">
            O próximo passo
          </p>
          <h2 className="relative text-h2 font-bold text-foreground">
            O crescimento do seu escritório merece mais do que{" "}
            <span className="text-gold-stripe">campanhas isoladas</span>.
          </h2>
          <p className="relative mt-5 mx-auto max-w-2xl text-lead text-muted-foreground">
            Uma estratégia de marketing precisa conectar investimento, posicionamento e
            oportunidades. Se o seu escritório busca uma gestão mais estruturada de tráfego pago,
            a Drastikos pode ajudar a avaliar os caminhos para desenvolver sua presença digital e
            sua aquisição de contatos.
          </p>

          <div className="relative mt-8 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={() => {
                trackCTAClick("cta_final_form");
                openLeadForm();
              }}
              className={cn(
                "group relative btn-premium max-w-full",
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

            <button
              type="button"
              onClick={() => {
                trackCTAClick("cta_final_resultados");
                document.getElementById("cases")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="text-body font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Conhecer nossos resultados
            </button>

          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
