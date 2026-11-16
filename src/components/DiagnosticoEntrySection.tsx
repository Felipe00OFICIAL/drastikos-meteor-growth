import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openLeadForm } from "@/lib/lead-form-modal";
import { trackCTAClick } from "@/lib/tracking";

/** Contexto que conduz ao formulário de 11 etapas (pop-up existente). */
const DiagnosticoEntrySection = () => (
  <section className="relative bg-background section-pad">
    <div className="container-premium max-w-container text-center mx-auto max-w-3xl">
      <p className="eyebrow-premium text-accent mb-4">Vamos falar de crescimento?</p>
      <h2 className="text-h2 font-bold text-foreground">Até onde seu escritório pode chegar com a estratégia certa?</h2>
      <p className="mt-5 text-lead text-muted-foreground">
        Conte-nos sobre seu momento. Vamos avaliar oportunidades para sua operação.
      </p>
      <p className="mt-4 text-body text-muted-foreground">
        Uma conversa estratégica. Sem promessas irreais.
      </p>
      <div className="mt-8 flex justify-center">
        <Button
          size="lg"
          className="bg-gold-stripe text-primary-foreground hover:brightness-110 group shadow-lg"
          onClick={() => {
            trackCTAClick("cta_diagnostico_crescimento");
            openLeadForm();
          }}
        >
          Solicitar diagnóstico de crescimento
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  </section>
);

export default DiagnosticoEntrySection;
