import { useState } from "react";
import { ChevronRight, CircleHelp } from "lucide-react";
import { advogadosFaqs } from "@/components/FAQSection";
import SectionCTA from "@/components/SectionCTA";

/**
 * Redesign 03: FAQ em duas colunas. Título fixo à esquerda (sticky no desktop),
 * accordion à direita. O item aberto ganha o quadrado preto com a seta.
 */
const FundadoresSection = () => {
  const [open, setOpen] = useState<string | null>(advogadosFaqs[0]?.id ?? null);

  return (
    <section className="section-pad bg-background" aria-labelledby="faq-title">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16">
        <div className="lg:sticky lg:top-28 self-start flex flex-col items-start gap-4">
          <p className="eyebrow-premium text-foreground">
            <CircleHelp className="w-3.5 h-3.5" strokeWidth={2} aria-hidden />
            FAQ
          </p>
          <h2 id="faq-title" className="text-h2 text-foreground max-w-[12ch]">
            Perguntas frequentes
          </h2>
          <p className="text-body text-muted-foreground max-w-[38ch]">
            Ficou alguma dúvida? Fale com a gente e receba um diagnóstico do seu escritório.
          </p>
          <SectionCTA
            className="justify-start mt-2 sm:mt-4"
            label="Falar com a Drastikos"
            message="Olá! Tenho uma dúvida sobre a automação para o meu escritório."
            trackLabel="faq_cta"
          />
        </div>

        <ul className="divide-y divide-border border-y border-border">
          {advogadosFaqs.map((item) => {
            const isOpen = open === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <li key={item.id}>
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full flex items-center gap-4 py-5 text-left group"
                  >
                    <span
                      className={`grid place-items-center w-7 h-7 shrink-0 rounded-[6px] transition-colors duration-300 ${
                        isOpen ? "bg-[image:var(--gradient-iris)] text-white shadow-[var(--shadow-iris)]" : "text-foreground/60 group-hover:text-foreground"
                      }`}
                      aria-hidden
                    >
                      <ChevronRight
                        className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`}
                        strokeWidth={2}
                      />
                    </span>
                    <span className="text-[17px] sm:text-[18px] font-medium tracking-[-0.02em] text-foreground">
                      {item.q}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pl-11 pr-2 pb-6 text-[15px] leading-relaxed text-muted-foreground whitespace-pre-line max-w-[64ch]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FundadoresSection;
