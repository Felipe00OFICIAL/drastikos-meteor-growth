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
    id: "exclusividade",
    q: "A Drastikos trabalha exclusivamente com advocacia?",
    a: "Sim. Nossa equipe é formada por profissionais graduados em Direito, o que nos permite compreender as particularidades do setor jurídico e oferecer um serviço de marketing especializado, preciso e alinhado às exigências da advocacia.",
  },
  {
    id: "contrato",
    q: "Como funciona a contratação?",
    a: "A primeira conversa serve para entender a realidade do seu escritório, seus objetivos e o momento da operação. A partir desse diagnóstico, definimos o escopo e o investimento da proposta. A contratação é formalizada em contrato formal de prestação de serviços, e a Nota Fiscal é emitida após a quitação total do investimento do projeto.",
  },
  {
    id: "avulsos",
    q: "Posso contratar somente um serviço?",
    a: "Sim. Atendemos tanto projetos completos quanto demandas específicas. Basta entrar em contato com a nossa equipe para desenharmos uma solução sob medida para a sua necessidade atual.",
  },
  {
    id: "servicos",
    q: "Quais serviços podem fazer parte da estratégia?",
    a: "Conforme o diagnóstico, a estratégia pode reunir site, conteúdo, anúncios pagos, social media, branding e automação de atendimento, com acompanhamento de indicadores. A combinação de serviços é definida na proposta, de acordo com os objetivos e as necessidades identificadas.",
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
    q: "Quanto preciso investir em marketing jurídico?",
    a: "O investimento varia conforme o escopo, os canais escolhidos e o momento do escritório. Depois do diagnóstico, apresentamos o plano de ação com o escopo e o investimento envolvido — assim você decide com clareza sobre o que será feito.",
  },
  {
    id: "prazo",
    q: "Quanto tempo leva para a entrega de um projeto?",
    a: "O prazo médio de entrega varia de 30 a 60 dias corridos para pagamentos à vista. Esse tempo pode oscilar de acordo com a complexidade do escopo e, principalmente, da agilidade na aprovação de cada etapa por parte do cliente.",
  },
  {
    id: "primeiros-resultados",
    q: "Em quanto tempo consigo avaliar os primeiros indicadores?",
    a: "Isso depende da estratégia adotada. Em ações de tráfego e captação, os primeiros leads qualificados costumam surgir entre 15 e 30 dias após o início das campanhas. Conforme acumulam-se dados e aplicamos otimizações, o volume e a qualidade tendem a crescer — o que permite uma análise mais consistente a partir desse primeiro período.",
  },
  {
    id: "tamanhos",
    q: "A Drastikos atende escritórios de diferentes tamanhos?",
    a: "Sim. O porte do escritório é um dos fatores considerados na definição do escopo, junto com os objetivos, a estrutura disponível e o momento da operação. Na primeira conversa, avaliamos a adequação dos serviços à sua necessidade.",
  },
  {
    id: "otimizacao",
    q: "Já tenho um site e anúncios. Posso contratar uma otimização?",
    a: "Sim. Quando já existem site e campanhas em operação, o primeiro passo é avaliar o que está no ar e identificar oportunidades de melhoria. Essa análise permite definir se o escopo deve contemplar ajustes pontuais, otimizações ou uma revisão mais ampla.",
  },
  // — Medição e acompanhamento
  {
    id: "medicao",
    q: "Como funciona o acompanhamento dos resultados?",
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
    q: "As estratégias consideram as normas éticas da OAB?",
    a: "Sim. Entendemos a responsabilidade que envolve o marketing para advogados e médicos. Por isso, todas as nossas estratégias de posicionamento, anúncios e conteúdo são construídas em conformidade com o Provimento nº 205/2021 da OAB e a Resolução CFM nº 2.336/2023 (publicidade médica).\n\nO objetivo é proteger a sua reputação e o seu registro profissional. Essa orientação não representa certificação nem garantia de ausência de questionamentos pelos órgãos competentes.",
  },
  {
    id: "dados",
    q: "Como as informações do meu escritório são protegidas?",
    a: "Seguimos a LGPD e tratamos as informações do escritório com confidencialidade em todas as etapas do projeto, do diagnóstico à execução. Antes de compartilhar dados, alinhamos quais informações serão utilizadas e quem precisará de acesso. Dados de clientes e informações sigilosas exigem atenção específica.",
  },
  {
    id: "aprovacao",
    q: "Quem aprova os conteúdos jurídicos?",
    a: "O fluxo de aprovação e o responsável pela revisão jurídica são definidos na contratação. A revisão pelo advogado responsável é importante para verificar a precisão técnica, o sigilo profissional e a adequação às normas éticas antes da publicação.",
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
      q: "As estratégias consideram as normas éticas da OAB?",
      a: "Sim. Todas as nossas estratégias de marketing e posicionamento são desenvolvidas em conformidade com o Provimento nº 205/2021 e as diretrizes éticas da OAB, protegendo a sua reputação e o seu registro profissional. Os conteúdos passam por revisão quanto à adequação ética antes da publicação.",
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

const advogadosFaqs: FAQItem[] = [
  { id: "advogados-exclusividade", q: "A Drastikos trabalha exclusivamente com advogados?", a: "Sim. A Drastikos direciona sua atuação a advogados e escritórios de advocacia, desenvolvendo estratégias de marketing adaptadas às particularidades desse mercado." },
  { id: "advogados-trafego", q: "O principal serviço da Drastikos é tráfego pago?", a: "Sim. A gestão estratégica de tráfego pago é nosso principal foco. Também oferecemos soluções complementares, como sites, branding, SEO, conteúdo e automação, conforme as necessidades de cada projeto." },
  { id: "advogados-crescimento", q: "O tráfego pago pode ajudar meu escritório a crescer?", a: "Uma estratégia de tráfego pago pode ampliar a visibilidade do escritório, gerar contatos e desenvolver oportunidades comerciais. Os resultados dependem de fatores como concorrência, investimento, segmentação, demanda e qualidade do atendimento." },
  { id: "advogados-garantias", q: "Vocês garantem novos clientes ou aumento de faturamento?", a: "Não garantimos números específicos de contratos ou faturamento. Trabalhamos com planejamento, acompanhamento de indicadores e otimização contínua para buscar melhores resultados e contribuir para o desenvolvimento comercial do escritório." },
  { id: "advogados-investimento", q: "Quanto preciso investir em tráfego pago?", a: "O investimento depende das áreas de atuação, região, concorrência e objetivos do escritório. A verba destinada aos anúncios e os custos de gestão são apresentados conforme a proposta comercial." },
  { id: "advogados-otimizacao", q: "Meu escritório já anuncia no Google. Vocês podem assumir ou otimizar a gestão?", a: "Podemos avaliar a estrutura atual das campanhas e identificar oportunidades de melhoria. A proposta dependerá do diagnóstico e das condições do projeto." },
  { id: "advogados-resultados", q: "Em quanto tempo posso começar a avaliar os resultados?", a: "Os primeiros indicadores podem ser acompanhados após o início das campanhas, mas não existe um prazo único para resultados comerciais. O período de análise varia conforme a estratégia, o mercado e o comportamento dos contatos." },
  { id: "advogados-site", q: "É necessário ter um site para investir em tráfego pago?", a: "Depende da estratégia e da estrutura disponível. Um site ou landing page bem desenvolvido pode contribuir para a credibilidade, apresentação das especialidades e experiência de contato." },
  { id: "advogados-oab", q: "O trabalho da Drastikos considera as normas da OAB?", a: "Sim. A estratégia deve considerar as normas profissionais aplicáveis, incluindo as regras de publicidade da advocacia. As peças e conteúdos jurídicos precisam ser submetidos à validação do advogado responsável, quando pertinente." },
  { id: "advogados-acompanhamento", q: "Como funciona o acompanhamento das campanhas?", a: "Acompanhamos os indicadores definidos para cada projeto e utilizamos os dados disponíveis para avaliar desempenho e oportunidades de melhoria. A rotina e os entregáveis são estabelecidos na proposta." },
  { id: "advogados-complementares", q: "A Drastikos também faz sites, identidade visual e automações?", a: "Sim. Esses serviços fazem parte das soluções complementares e podem apoiar o posicionamento digital, a experiência dos potenciais clientes e a organização dos processos do escritório." },
  { id: "advogados-proposta", q: "Como posso solicitar uma proposta?", a: "O primeiro passo é solicitar um diagnóstico estratégico e compartilhar algumas informações sobre seu escritório, seus objetivos e suas necessidades. A partir disso, avaliamos a possibilidade de desenvolver uma proposta adequada." },
];

function buildFaqs(niche: FAQNiche): FAQItem[] {
  if (niche === "advogados") {
    return [...advogadosFaqs, ...baseFaqs.filter((f) => ["contrato", "avulsos", "cnpj", "cancelamento", "prazo"].includes(f.id))];
  }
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
    <section className="bg-background section-pad">
      <div className="container-premium max-w-container-narrow">
        <div className="text-center mb-10 sm:mb-14">
          <p className="eyebrow-premium text-accent mb-3">
            FAQ
          </p>
          <h2 className="text-h2 font-bold text-foreground">
            Perguntas Frequentes
          </h2>
        </div>

        <div className="w-full space-y-4">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-border bg-muted/50 overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 card-pad text-left"
                >
                  <h3
                    className="text-body font-bold leading-snug"
                    style={{ color: GOLD }}
                  >
                    {item.q}
                  </h3>
                  <ChevronDown
                    className={`w-6 h-6 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    style={{ color: GOLD }}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-7 pb-5 sm:pb-6 animate-accordion-down">
                    <p className="text-foreground bg-background border border-border rounded-xl px-5 py-4 text-body leading-relaxed whitespace-pre-line">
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
