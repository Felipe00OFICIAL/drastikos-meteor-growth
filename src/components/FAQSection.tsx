import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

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

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((item, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="rounded-2xl border border-white/[0.12] bg-white/[0.06] backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)] px-5 sm:px-7 overflow-hidden transition-all duration-300 hover:bg-white/[0.09] hover:border-white/[0.18] hover:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)]"
            >
              <AccordionTrigger className="text-left text-white hover:no-underline hover:text-accent py-5 sm:py-6 text-[12px] sm:text-base md:text-lg font-semibold [&[data-state=open]]:text-accent [&>svg]:text-accent [&>svg]:w-5 [&>svg]:h-5">
                <span className="whitespace-normal pr-4 leading-snug">{item.q}</span>
              </AccordionTrigger>
              <AccordionContent className="text-white/85 text-sm sm:text-base leading-relaxed whitespace-pre-line pb-6">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
