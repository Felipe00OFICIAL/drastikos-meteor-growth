import { useState } from "react";
import { ChevronDown } from "lucide-react";

const GOLD = "#C89B3C";

const faqs = [
  {
    q: "Vocês têm contrato e emitem Nota Fiscal?",
    a: "Sim, com certeza. Prezamos pela transparência e segurança jurídica de ambas as partes. Trabalhamos com contrato formal de prestação de serviços e a Nota Fiscal é emitida após a quitação total do investimento do projeto.",
  },
  {
    q: "Quanto tempo leva para a entrega de um projeto?",
    a: "O prazo médio de entrega varia de 30 a 60 dias corridos para pagamentos à vista. Esse tempo pode oscilar de acordo com a complexidade do escopo e, principalmente, da agilidade na aprovação de cada etapa por parte do cliente.",
  },
  {
    q: "Vocês garantem resultados?",
    a: "Seria irresponsável prometer resultados garantidos, pois o sucesso depende de variáveis de mercado e do próprio modelo do escritório. O que garantimos é a aplicação de metodologias e processos validados, utilizados por grandes corporações do setor. Nosso compromisso é entregar a máxima qualidade técnica e estratégica para impulsionar os seus números.",
  },
  {
    q: "Vocês realizam serviços avulsos ou demandas pontuais?",
    a: "Sim! Atendemos tanto projetos completos quanto demandas específicas. Basta entrar em contato com a nossa equipe para desenharmos uma solução sob medida para a sua necessidade atual.",
  },
  {
    q: "Posso cancelar a contratação do serviço?",
    a: "Sim. Entendemos que imprevistos acontecem. Todas as regras, prazos e condições para rescisão ou cancelamento estão descritos de forma clara e objetiva em nosso contrato.",
  },
  {
    q: "Preciso ter faturamento mínimo ou CNPJ para contratar a Drastikos?",
    a: "Não exigimos faturamento mínimo. Recomendamos apenas que você tenha um CNPJ ativo para otimizar o projeto.\n\nEstá prestes a se formar? Podemos estruturar todo o seu projeto antecipadamente e disponibilizar os acessos, documentos e códigos para que você ative tudo assim que estiver com a OAB em mãos.",
  },
  {
    q: "Em quanto tempo começo a ver os primeiros resultados?",
    a: "Isso depende da estratégia adotada. No entanto, em ações de tráfego e captação, os primeiros leads qualificados costumam surgir entre 15 e 30 dias após o início das campanhas. Conforme acumulam-se dados e aplicamos otimizações, o volume e a qualidade tendem a crescer.",
  },
  {
    q: "A Drastikos atende qualquer área do Direito?",
    a: "Sim. Temos expertise para atuar com diversas especialidades jurídicas, como: Direito Previdenciário, Criminal, de Família, Tributário, Trabalhista, Cível, Empresarial, Saúde Suplementar, ESG, entre outras.",
  },
  {
    q: "O trabalho da Drastikos respeita o Código de Ética e as normas da OAB?",
    a: "Sim, rigorosamente. Todas as nossas estratégias de marketing e posicionamento são desenvolvidas em conformidade com o Provimento nº 205/2021 e as diretrizes éticas da OAB, garantindo um crescimento seguro e sem riscos ao seu registro profissional.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-background py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-accent uppercase tracking-[0.2em] text-xs sm:text-sm font-semibold mb-3">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Perguntas Frequentes
          </h2>
        </div>

        <div className="w-full space-y-4">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="rounded-2xl border border-white/[0.12] bg-white/[0.06] backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)] overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 px-5 sm:px-7 py-5 sm:py-6 text-left"
                >
                  <h3
                    className="text-[13px] sm:text-base md:text-lg font-semibold leading-snug"
                    style={{ color: GOLD }}
                  >
                    {item.q}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    style={{ color: GOLD }}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-7 pb-5 sm:pb-6 animate-accordion-down">
                    <p className="text-black bg-white/90 rounded-xl px-4 py-3 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
