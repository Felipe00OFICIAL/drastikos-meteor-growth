import { useState } from "react";
import { ChevronDown } from "lucide-react";

const GOLD = "#C89B3C";

export type FAQNiche =
  | "default"
  | "advogados"
  | "medicos"
  | "dentistas"
  | "nutricionistas"
  | "estetica"
  | "arquitetos";

type FAQItem = { id: string; q: string; a: string };

/**
 * Perguntas agrupadas por tema comercial:
 * contratação → investimento e prazo → medição → serviços e acompanhamento
 * → normas éticas e segurança de dados.
 */
const baseFaqs: FAQItem[] = [
  // — Contratação
  {
    id: "contrato",
    q: "Vocês têm contrato e emitem Nota Fiscal?",
    a: "Sim, com certeza. Prezamos pela transparência e segurança jurídica de ambas as partes. Trabalhamos com contrato formal de prestação de serviços e a Nota Fiscal é emitida após a quitação total do investimento do projeto.",
  },
  {
    id: "avulsos",
    q: "Vocês realizam serviços avulsos ou demandas pontuais?",
    a: "Sim! Atendemos tanto projetos completos quanto demandas específicas. Basta entrar em contato com a nossa equipe para desenharmos uma solução sob medida para a sua necessidade atual.",
  },
  {
    id: "cnpj",
    q: "Preciso ter faturamento mínimo ou CNPJ para contratar a Drastikos?",
    a: "Não exigimos faturamento mínimo. Recomendamos apenas que você tenha um CNPJ ativo para otimizar o projeto.\n\nEstá prestes a se formar? Podemos estruturar todo o seu projeto antecipadamente e disponibilizar os acessos, documentos e códigos para que você ative tudo assim que estiver com a OAB em mãos.",
  },
  {
    id: "cancelamento",
    q: "Posso cancelar a contratação do serviço?",
    a: "Sim. Entendemos que imprevistos acontecem. Todas as regras, prazos e condições para rescisão ou cancelamento estão descritas de forma clara e objetiva em nosso contrato.",
  },
  // — Investimento, prazo e participação
  {
    id: "investimento",
    q: "Como sei quanto investir no meu escritório?",
    a: "O investimento varia conforme o escopo, os canais escolhidos e o momento do escritório. Depois do diagnóstico, apresentamos o plano de ação com o escopo e o investimento envolvido — assim você decide com clareza sobre o que será feito.",
  },
  {
    id: "prazo",
    q: "Quanto tempo leva para a entrega de um projeto?",
    a: "O prazo médio de entrega varia de 30 a 60 dias corridos para pagamentos à vista. Esse tempo pode oscilar de acordo com a complexidade do escopo e, principalmente, da agilidade na aprovação de cada etapa por parte do cliente.",
  },
  {
    id: "primeiros-resultados",
    q: "Em quanto tempo começo a ver os primeiros resultados?",
    a: "Isso depende da estratégia adotada. No entanto, em ações de tráfego e captação, os primeiros leads qualificados costumam surgir entre 15 e 30 dias após o início das campanhas. Conforme acumulam-se dados e aplicamos otimizações, o volume e a qualidade tendem a crescer.",
  },
  // — Medição e acompanhamento
  {
    id: "medicao",
    q: "Como a Drastikos acompanha o desempenho?",
    a: "Os indicadores definidos no escopo do projeto são acompanhados durante a execução e revisados na etapa de Entrega e Acompanhamento da nossa metodologia. É a partir desses dados que ajustamos a estratégia e projetamos os próximos passos.",
  },
  // — Serviços e áreas de atuação
  {
    id: "garantias",
    q: "Vocês garantem resultados?",
    a: "Não prometemos resultados garantidos, porque o desempenho depende de variáveis de mercado e do próprio modelo do negócio. O que garantimos é a aplicação de metodologias e processos validados, com escopo documentado e acompanhamento de indicadores. Nosso compromisso é entregar a máxima qualidade técnica e estratégica para impulsionar os seus números.",
  },
  {
    id: "areas",
    q: "A Drastikos atende qualquer área do Direito e da Medicina?",
    a: "Sim. Possuímos expertise para atuar com as mais diversas especialidades jurídicas e médicas.\n\nPara garantir a máxima precisão, contamos com equipes segmentadas e profissionais parceiros atuantes em cada setor. Eles nos trazem os bastidores, as dores reais dos pacientes/clientes e as novidades de cada mercado. Assim, desenvolvemos projetos de altíssima qualidade, perfeitamente alinhados à realidade do seu segmento e respeitando rigorosamente as normas dos órgãos reguladores.",
  },
  // — Normas éticas e segurança de dados
  {
    id: "etica",
    q: "O trabalho da Drastikos respeita o Código de Ética e as normas da OAB e do CFM?",
    a: "Sim, rigorosamente. Entendemos a responsabilidade que envolve o marketing para advogados e médicos. Por isso, todas as nossas estratégias de posicionamento, anúncios e conteúdo são construídas em estrita conformidade com o Provimento nº 205/2021 da OAB e a Resolução CFM nº 2.336/2023 (nova resolução de publicidade médica).\n\nGarantimos um crescimento expressivo e elegante, protegendo sempre a sua reputação e o seu registro profissional.",
  },
  {
    id: "dados",
    q: "Como a Drastikos cuida da segurança dos dados do meu escritório?",
    a: "Seguimos a LGPD e tratamos as informações do escritório com confidencialidade em todas as etapas do projeto, do diagnóstico à execução.",
  },
];

const overrides: Record<
  Exclude<FAQNiche, "default">,
  Partial<Record<string, FAQItem>>
> = {
  advogados: {
    areas: {
      id: "areas",
      q: "A Drastikos atende qualquer área do Direito?",
      a: "Sim. Temos expertise para atuar com diversas especialidades jurídicas, como: Direito Previdenciário, Criminal, de Família, Tributário, Trabalhista, Cível, Empresarial, Saúde Suplementar, ESG, entre outras.",
    },
    etica: {
      id: "etica",
      q: "O trabalho da Drastikos respeita o Código de Ética e as normas da OAB?",
      a: "Sim, rigorosamente. Todas as nossas estratégias de marketing e posicionamento são desenvolvidas em conformidade com o Provimento nº 205/2021 e as diretrizes éticas da OAB, protegendo a sua reputação e o seu registro profissional.",
    },
  },
  medicos: {
    cnpj: {
      id: "cnpj",
      q: "Preciso ter faturamento mínimo ou CNPJ para contratar a Drastikos?",
      a: "Não exigimos faturamento mínimo. Recomendamos apenas que você tenha um CNPJ ativo para otimizar o projeto.\n\nEstá prestes a se formar? Podemos estruturar todo o seu projeto antecipadamente e disponibilizar os acessos, documentos e códigos para que você ative tudo assim que estiver com o CRM em mãos.",
    },
    areas: {
      id: "areas",
      q: "A Drastikos atende qualquer especialidade médica?",
      a: "Sim. Temos expertise para atuar com diversas especialidades médicas, como: Cardiologia, Dermatologia, Endocrinologia, Ginecologia e Obstetrícia, Ortopedia, Pediatria, Psiquiatria, Oftalmologia, Urologia, Nutrologia, Cirurgia Plástica, entre outras.",
    },
    etica: {
      id: "etica",
      q: "O trabalho da Drastikos respeita o Código de Ética Médica e as normas do CFM?",
      a: "Sim, rigorosamente. Todas as nossas estratégias de marketing e posicionamento são desenvolvidas em conformidade com a Resolução CFM nº 2.336/2023 (publicidade médica), o Código de Ética Médica (Resolução CFM nº 2.217/2018) e o Manual de Publicidade Médica, garantindo um crescimento seguro e sem riscos ao seu CRM.",
    },
  },
  dentistas: {
    cnpj: {
      id: "cnpj",
      q: "Preciso ter faturamento mínimo ou CNPJ para contratar a Drastikos?",
      a: "Não exigimos faturamento mínimo. Recomendamos apenas que você tenha um CNPJ ativo para otimizar o projeto.\n\nEstá prestes a se formar? Podemos estruturar todo o seu projeto antecipadamente e disponibilizar os acessos, documentos e códigos para que você ative tudo assim que estiver com o CRO em mãos.",
    },
    areas: {
      id: "areas",
      q: "A Drastikos atende qualquer especialidade da Odontologia?",
      a: "Sim. Temos expertise para atuar com diversas especialidades odontológicas, como: Implantodontia, Ortodontia, Odontopediatria, Endodontia, Periodontia, Prótese Dentária, Harmonização Orofacial, Odontologia Estética e Reabilitação Oral, entre outras.",
    },
    etica: {
      id: "etica",
      q: "O trabalho da Drastikos respeita o Código de Ética Odontológica e as normas do CFO?",
      a: "Sim, rigorosamente. Todas as nossas estratégias de marketing e posicionamento seguem a Resolução CFO nº 196/2019 (publicidade e propaganda) e o Código de Ética Odontológica (Resolução CFO nº 118/2012), garantindo um crescimento seguro e sem riscos ao seu registro no CRO.",
    },
  },
  nutricionistas: {
    cnpj: {
      id: "cnpj",
      q: "Preciso ter faturamento mínimo ou CNPJ para contratar a Drastikos?",
      a: "Não exigimos faturamento mínimo. Recomendamos apenas que você tenha um CNPJ ativo para otimizar o projeto.\n\nEstá prestes a se formar? Podemos estruturar todo o seu projeto antecipadamente e disponibilizar os acessos, documentos e códigos para que você ative tudo assim que estiver com o CRN em mãos.",
    },
    areas: {
      id: "areas",
      q: "A Drastikos atende qualquer área da Nutrição?",
      a: "Sim. Temos expertise para atuar com diversas áreas da nutrição, como: Nutrição Clínica, Esportiva, Estética, Materno-Infantil, Comportamental, Funcional, Oncológica, Vegetariana/Vegana e Nutrição para Emagrecimento, entre outras.",
    },
    etica: {
      id: "etica",
      q: "O trabalho da Drastikos respeita o Código de Ética e as normas do CFN?",
      a: "Sim, rigorosamente. Todas as nossas estratégias de marketing e posicionamento seguem a Resolução CFN nº 599/2018 (Código de Ética e de Conduta do Nutricionista) e a Resolução CFN nº 646/2020 (publicidade e divulgação profissional), garantindo um crescimento seguro e sem riscos ao seu registro no CRN.",
    },
  },
  estetica: {
    cnpj: {
      id: "cnpj",
      q: "Preciso ter faturamento mínimo ou CNPJ para contratar a Drastikos?",
      a: "Não exigimos faturamento mínimo. Recomendamos apenas que você tenha um CNPJ ativo para otimizar o projeto.\n\nEstá prestes a se formar ou abrir sua clínica? Podemos estruturar todo o seu projeto antecipadamente e disponibilizar os acessos, documentos e códigos para que você ative tudo assim que estiver com o seu registro profissional em mãos.",
    },
    areas: {
      id: "areas",
      q: "A Drastikos atende qualquer área da Estética?",
      a: "Sim. Temos expertise para atuar com diversas frentes da estética, como: Harmonização Facial, Bioestimuladores, Toxina Botulínica, Preenchimentos, Estética Corporal, Tratamentos a Laser, Skincare Avançado, Pós-operatório e Estética Íntima, entre outras — respeitando a habilitação de cada profissional (biomédico esteta, farmacêutico esteta, enfermeiro, dentista esteta, médico esteta ou esteticista).",
    },
    etica: {
      id: "etica",
      q: "O trabalho da Drastikos respeita as normas do conselho de classe e da ANVISA?",
      a: "Sim, rigorosamente. Adaptamos a estratégia ao conselho que rege cada profissional — CFBM (Resolução CFBM nº 200/2018, para biomédicos esteta), CFF (para farmacêuticos), COFEN (para enfermeiros), CFO (para dentistas esteta) ou CFM (para médicos esteta) — além das normas da ANVISA para procedimentos e produtos, garantindo um crescimento seguro e sem riscos ao seu registro profissional.",
    },
  },
  arquitetos: {
    cnpj: {
      id: "cnpj",
      q: "Preciso ter faturamento mínimo ou CNPJ para contratar a Drastikos?",
      a: "Não exigimos faturamento mínimo. Recomendamos apenas que você tenha um CNPJ ativo para otimizar o projeto.\n\nEstá prestes a se formar? Podemos estruturar todo o seu projeto antecipadamente e disponibilizar os acessos, documentos e códigos para que você ative tudo assim que estiver com o registro no CAU em mãos.",
    },
    areas: {
      id: "areas",
      q: "A Drastikos atende qualquer área da Arquitetura?",
      a: "Sim. Temos expertise para atuar com diversas áreas, como: Arquitetura Residencial de Alto Padrão, Comercial, Corporativa, Design de Interiores, Retrofit, Arquitetura Hospitalar, Urbanismo, Paisagismo e Projetos Sustentáveis, entre outras.",
    },
    etica: {
      id: "etica",
      q: "O trabalho da Drastikos respeita o Código de Ética e as normas do CAU?",
      a: "Sim, rigorosamente. Todas as nossas estratégias de marketing e posicionamento seguem a Resolução CAU/BR nº 52/2013 (publicidade e concorrência) e o Código de Ética e Disciplina do CAU/BR, garantindo um crescimento seguro e sem riscos ao seu registro no CAU.",
    },
  },
};

function buildFaqs(niche: FAQNiche): FAQItem[] {
  if (niche === "default") return baseFaqs;
  const map = overrides[niche];
  return baseFaqs.map((item) => map[item.id] ?? item);
}

interface Props {
  niche?: FAQNiche;
}

const FAQSection = ({ niche = "default" }: Props) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqs = buildFaqs(niche);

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
                key={item.id}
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
