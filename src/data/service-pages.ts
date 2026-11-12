/**
 * Conteúdo das páginas comerciais de serviço (Etapa 5).
 *
 * Cada entrada é escrita para uma intenção comercial própria: o texto de um
 * serviço não é a cópia do outro com a palavra-chave trocada. Toda informação
 * aqui tem origem no material já publicado pela Drastikos (pilares, serviços,
 * metodologia, FAQ e cases). Nada de métricas, prazos ou promessas inventadas.
 */

export interface ServiceStep {
  title: string;
  text: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServicePage {
  slug: string;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keyword: string;
  intro: string;
  paraQuem: string[];
  problemas: string[];
  beneficios: string[];
  entregaveis: string[];
  metodologia: ServiceStep[];
  evidencia: string;
  avaliar: string[];
  limitacoes: string[];
  faq: ServiceFaq[];
  related: string[];
}

export const servicePages: ServicePage[] = [
  {
    slug: "/marketing-juridico",
    eyebrow: "Estratégia",
    h1: "Marketing jurídico: a estratégia por trás da presença do seu escritório",
    metaTitle: "Agência de Marketing Jurídico para Advogados | Drastikos",
    metaDescription:
      "Marketing jurídico é a estratégia que posiciona escritórios de advocacia no digital. Veja como a Drastikos organiza diagnóstico, canais, conteúdo e atendimento.",
    keyword: "marketing jurídico",
    intro:
      "Marketing jurídico é o trabalho de posicionar um escritório de advocacia diante das pessoas que procuram exatamente o que ele sabe fazer. Não é divulgar por divulgar: é definir o posicionamento, escolher os canais, produzir o conteúdo e organizar o atendimento de forma que tudo isso converse entre si — sempre dentro das normas de publicidade aplicáveis à advocacia, como o Provimento 205/2021 da OAB.\n\nA Drastikos trabalha essa estratégia em três pilares: posicionamento e autoridade, visibilidade e oportunidades, e inteligência e performance. O escopo é definido no diagnóstico, conforme a especialidade, a estrutura e o momento do escritório.",
    paraQuem: [
      "Escritórios que já têm reputação técnica, mas pouca presença digital.",
      "Bancas que dependem de indicação e querem previsibilidade na captação.",
      "Sócios que precisam decidir onde investir tempo e orçamento de marketing.",
      "Escritórios em processo de profissionalização da área comercial.",
    ],
    problemas: [
      "O escritório é reconhecido no boca a boca, mas quase não aparece no Google.",
      "As ações de marketing existem, porém soltas: site, redes e anúncios sem ligação.",
      "Não há clareza sobre quais indicadores mostram se o investimento faz sentido.",
      "O contato chega e o atendimento não acompanha a promessa da comunicação.",
    ],
    beneficios: [
      "Posicionamento definido antes de investir em canais",
      "Comunicação coerente entre site, conteúdo e campanhas",
      "Prioridades claras sobre onde começar e o que esperar",
      "Rotina de acompanhamento com dados, não com impressão",
    ],
    entregaveis: [
      "Diagnóstico da presença digital atual e das prioridades",
      "Definição de posicionamento e público",
      "Plano de canais, conteúdos e campanhas",
      "Estrutura de atendimento e acompanhamento de indicadores",
    ],
    metodologia: [
      {
        title: "Diagnóstico",
        text: "Entendemos a rotina do escritório, as especialidades que você deseja fortalecer e o que hoje limita a presença digital.",
      },
      {
        title: "Proposta",
        text: "Apresentamos o plano de ação, o escopo e o investimento envolvido. A resposta pode ser um não.",
      },
      {
        title: "Alinhamento",
        text: "Posicionamento, canais e conteúdos são desenhados para a sua especialidade e para o momento do mercado jurídico.",
      },
      {
        title: "Entrega e acompanhamento",
        text: "Colocamos em prática, acompanhamos os indicadores, ajustamos o necessário e projetamos os próximos passos.",
      },
    ],
    evidencia:
      "Os projetos em andamento reunem site, tráfego pago, branding, conteúdo e automação para escritórios e profissionais do direito, com indicadores acompanhados caso a caso.",
    avaliar: [
      "Visibilidade nas buscas pela sua especialidade e região",
      "Qualidade dos contatos recebidos, não apenas o volume",
      "Consistência entre o que a comunicação promete e o atendimento entrega",
      "Crescimento da autoridade ao longo do tempo",
    ],
    limitacoes: [
      "Não prometemos posição específica no Google nem volume de contatos.",
      "Resultados dependem do contexto do escritório, da região e da concorrência.",
      "Conteúdo jurídico passa pela revisão do advogado responsável antes de publicar.",
    ],
    faq: [
      {
        q: "O que diferencia marketing jurídico de marketing comum?",
        a: "A advocacia tem regras próprias de publicidade. O trabalho precisa comunicar competência sem prometer resultado de causa, e isso muda o tom, o conteúdo e a forma de anunciar.",
      },
      {
        q: "A Drastikos atende só advocacia?",
        a: "A especialização principal é marketing jurídico para escritórios e advogados. Também atendemos outros segmentos, como saúde e nutrição, com estratégia ajustada às normas de cada área.",
      },
      {
        q: "Começar por onde: site, anúncios ou conteúdo?",
        a: "Depende do momento do escritório. Quem ainda não tem uma base clara costuma começar por posicionamento e site; quem já tem base e precisa de demanda começa por campanhas. O diagnóstico define a ordem.",
      },
    ],
    related: [
      "/google-ads-para-advogados",
      "/sites-para-advogados",
      "/seo-para-advogados",
    ],
  },
  {
    slug: "/google-ads-para-advogados",
    eyebrow: "Visibilidade",
    h1: "Google Ads para advogados: demanda qualificada sem depender de indicação",
    metaTitle: "Google Ads para Advogados | Gestão de Tráfego Pago | Drastikos",
    metaDescription:
      "Campanhas de Google Ads para escritórios de advocacia: segmentação por área e região, investimento acompanhado por indicadores e comunicação dentro das normas da OAB.",
    keyword: "google ads para advogados",
    intro:
      "Google Ads coloca o seu escritório na frente de quem já está pesquisando por um serviço jurídico agora. Diferente do conteúdo, que constrói autoridade ao longo do tempo, a campanha responde a uma busca existente — e por isso exige critério: palavras-chave certas, página de destino adequada e acompanhamento do que o contato vale, não só do que ele custou.\n\nA gestão de tráfego pago na Drastikos parte do posicionamento do escritório. As campanhas são segmentadas por área de atuação e região, e o investimento é acompanhado por indicadores claros, com otimização contínua a partir dos dados.",
    paraQuem: [
      "Escritórios com especialidade definida e capacidade de atender nova demanda.",
      "Bancas que precisam de retorno mais rápido do que o orgânico costuma dar.",
      "Quem já investiu em anúncios e não sabe se o resultado foi bom.",
      "Sócios que querem entender o custo por contato antes de ampliar o orçamento.",
    ],
    problemas: [
      "Anúncios no automático, sem segmentação por área e região.",
      "Clique barato que não vira conversa: a página de destino não converte.",
      "Semana a semana sem saber quantos contatos a campanha gerou.",
      "Comunicação publicitária que esbarra nas normas de publicidade da advocacia.",
    ],
    beneficios: [
      "Aparecer para quem já procura o seu tipo de serviço",
      "Segmentação por área de atuação e região de interesse",
      "Investimento acompanhado por indicadores claros",
      "Otimização contínua a partir dos dados das campanhas",
    ],
    entregaveis: [
      "Estrutura de campanhas com palavras-chave e correspondências",
      "Segmentação por área de atuação e região",
      "Página ou seção de destino alinhada à promessa do anúncio",
      "Rotina de otimização e leitura de indicadores",
      "Comunicação revisada conforme as normas aplicáveis",
    ],
    metodologia: [
      {
        title: "Diagnóstico",
        text: "Avaliamos a especialidade, a região, a concorrência e o que já está no ar, se houver campanhas em operação.",
      },
      {
        title: "Proposta",
        text: "Definimos escopo, canais e investimento, com clareza sobre o que a campanha deve resolver.",
      },
      {
        title: "Alinhamento",
        text: "Estruturas campanhas, públicos, palavras-chave e destinos de forma que a promessa do anúncio se sustente na página.",
      },
      {
        title: "Entrega e acompanhamento",
        text: "Acompanhamos os indicadores, cortamos o que não serve e redirecionamos o que funciona.",
      },
    ],
    evidencia:
      "Campanhas de tráfego pago fazem parte dos projetos de escritórios e profissionais do direito atendidos pela Drastikos, quase sempre combinadas com site e conteúdo.",
    avaliar: [
      "Contatos qualificados recebidos, e não apenas cliques ou impressões",
      "Custo por contato em relação ao valor do serviço prestado",
      "Taxa de resposta e de conversão em atendimento",
      "Evolução das palavras e regiões que mais geram demanda",
    ],
    limitacoes: [
      "Não prometemos posição, custo por clique nem quantidade de contatos.",
      "O desempenho depende do orçamento, da concorrência e da página de destino.",
      "Anúncios da advocacia seguem as normas de publicidade da profissão.",
    ],
    faq: [
      {
        q: "Google Ads funciona para advogado?",
        a: "Funciona quando a especialidade e a região são claras e existe uma página que responda à busca. Sem isso, o clique chega e não se transforma em conversa.",
      },
      {
        q: "Preciso ter site para anunciar?",
        a: "Você precisa de um destino que sustente a promessa do anúncio: pode ser um site completo ou uma página focada na especialidade anunciada.",
      },
      {
        q: "Vocês gerenciam campanhas que já estão no ar?",
        a: "Sim. Quando já existem anúncios em operação, o primeiro passo é avaliar o que está no ar e identificar o que pode ser ajustado antes de ampliar investimento.",
      },
    ],
    related: [
      "/marketing-juridico",
      "/sites-para-advogados",
      "/automacao-juridica",
    ],
  },
  {
    slug: "/sites-para-advogados",
    eyebrow: "Posicionamento",
    h1: "Sites para advogados: a base que apresenta o escritório antes da primeira conversa",
    metaTitle: "Sites para Advogados: Criação de Sites Profissionais | Drastikos",
    metaDescription:
      "Criação de sites para advogados e escritórios de advocacia: estrutura por especialidade, carregamento rápido, preparo para busca e integração com WhatsApp.",
    keyword: "criação de sites para advogados",
    intro:
      "O site é, quase sempre, o primeiro contato de um futuro cliente com o escritório. Ele precisa apresentar as especialidades com clareza, transmitir credibilidade desde o primeiro acesso e facilitar o contato de quem já decidiu procurar ajuda.\n\nUm site para advogados bem construído não é um catálogo de páginas: é uma estrutura pensada por especialidade, com carregamento rápido em qualquer dispositivo, base técnica preparada para mecanismos de busca e integração direta com WhatsApp e redes sociais.",
    paraQuem: [
      "Advogados que ainda dependem de perfil em rede social como única vitrine.",
      "Escritórios com site antigo, desatualizado ou difícil de navegar.",
      "Bancas com mais de uma especialidade que precisam organizá-las no site.",
      "Quem vai investir em anúncios e precisa de um destino à altura da promessa.",
    ],
    problemas: [
      "O site não explica o que o escritório faz nem para quem.",
      "Páginas lentas ou mal ajustadas ao celular, onde a maioria das buscas acontece.",
      "Estrutura que dificulta o aparecimento nas buscas.",
      "O visitante quer falar e não encontra um caminho simples de contato.",
    ],
    beneficios: [
      "Especialidades apresentadas com clareza e hierarquia",
      "Credibilidade transmitida logo no primeiro acesso",
      "Carregamento rápido em qualquer dispositivo",
      "Estrutura técnica preparada para mecanismos de busca",
      "Contato facilitado por WhatsApp e redes sociais",
    ],
    entregaveis: [
      "Estrutura de páginas organizada por especialidade",
      "Conteúdo das páginas principais revisado com o escritório",
      "Layout responsivo, priorizando a experiência no celular",
      "Otimização de carregamento e de estrutura técnica",
      "Integração com WhatsApp, redes e formulários",
      "Preparo de base para SEO e para leitura por sistemas de busca",
    ],
    metodologia: [
      {
        title: "Diagnóstico",
        text: "Analisamos o site atual, as especialidades que precisam de destaque e os objetivos comerciais do escritório.",
      },
      {
        title: "Proposta",
        text: "Definimos escopo: quantidade de páginas, funcionalidades, prazo e investimento.",
      },
      {
        title: "Alinhamento",
        text: "Aprovamos juntos a estrutura, o conteúdo e o padrão visual antes de publicar.",
      },
      {
        title: "Entrega e acompanhamento",
        text: "Publicamos, ajustamos o desempenho e deixamos a base pronta para as próximas etapas.",
      },
    ],
    evidencia:
      "A criação de site faz parte da maioria dos projetos da Drastikos com escritórios e profissionais do direito, normalmente junto com tráfego pago e conteúdo.",
    avaliar: [
      "Tempo de carregamento e estabilidade ao rolar a página",
      "Páginas acessadas e tempo de permanência por especialidade",
      "Contatos iniciados pelo site, por WhatsApp e por formulário",
      "Aparecimento das páginas principais nas buscas",
    ],
    limitacoes: [
      "Não prometemos posição no Google: o site prepara a base, não garante ranking.",
      "Conteúdo jurídico é revisado pelo advogado responsável antes de publicar.",
      "O prazo de entrega depende do escopo aprovado na proposta.",
    ],
    faq: [
      {
        q: "Quanto tempo leva para ter um site profissional?",
        a: "Depende do escopo: quantidade de páginas, conteúdo a produzir e revisões necessárias. O prazo é definido na proposta, junto com o investimento.",
      },
      {
        q: "Vocês escrevem o conteúdo do site?",
        a: "Sim, a partir do que o escritório apresenta como especialidade e posicionamento. A revisão final do conteúdo jurídico é do advogado responsável.",
      },
      {
        q: "Já tenho um site. Preciso refazer?",
        a: "Nem sempre. Quando o site já existe, avaliamos o que está no ar: pode fazer sentido ajustar estrutura e conteúdo, e não começar do zero.",
      },
    ],
    related: [
      "/marketing-juridico",
      "/seo-para-advogados",
      "/branding-juridico",
    ],
  },
  {
    slug: "/seo-para-advogados",
    eyebrow: "Posicionamento",
    h1: "SEO para advogados: ser encontrado por quem procura a sua especialidade",
    metaTitle: "SEO para Advogados: Posicionamento Orgânico no Google | Drastikos",
    metaDescription:
      "SEO para escritórios de advocacia: estrutura técnica, conteúdo por especialidade e autoridade construída ao longo do tempo, dentro das normas da OAB.",
    keyword: "seo para advogados",
    intro:
      "SEO é o trabalho que faz o seu escritório aparecer nas buscas orgânicas — sem pagar por clique. Para advogados, ele combina três frentes: uma base técnica que permite a leitura das páginas, conteúdo que responde às dúvidas de quem procura orientação jurídica e autoridade construída de forma consistente.\n\nÉ a frente mais lenta do marketing digital e, por isso, a que mais se aproveita quando começa cedo. O conteúdo precisa ser informativo e respeitar as normas de publicidade da advocacia: informar, nunca prometer resultado de causa.",
    paraQuem: [
      "Escritórios que querem reduzir a dependência de indicação ao longo do tempo.",
      "Bancas com conteúdo produzido e espalhado, sem estratégia de busca.",
      "Quem investe em anúncios e quer construir a base orgânica em paralelo.",
      "Profissionais que escrevem sobre sua especialidade e querem que isso apareça.",
    ],
    problemas: [
      "Páginas que o Google não consegue ler direito: estrutura, velocidade e links internos fracos.",
      "Conteúdo publicado sem critério, que não responde a nenhuma dúvida real.",
      "Especialidades importantes ausentes do site.",
      "Investimento em anúncio sem construção de presença orgânica ao lado.",
    ],
    beneficios: [
      "Presença crescente nas buscas da sua especialidade",
      "Conteúdo que gera confiança antes da primeira conversa",
      "Autoridade construída de forma consistente",
      "Base que reduz a dependência de anúncio ao longo do tempo",
    ],
    entregaveis: [
      "Revisão técnica de estrutura, velocidade e indexação",
      "Definição de temas e palavras-chave por especialidade",
      "Calendário e produção de conteúdo",
      "Arquitetura de links internos com âncoras claras",
      "Acompanhamento de consultas, impressões e cliques",
    ],
    metodologia: [
      {
        title: "Diagnóstico",
        text: "Avaliamos o que já está indexado, o que o Google lê e onde há oportunidade por especialidade.",
      },
      {
        title: "Proposta",
        text: "Definimos escopo de otimização técnica e de conteúdo, com prioridades definidas.",
      },
      {
        title: "Alinhamento",
        text: "Organizamos temas, formatos e o fluxo de aprovação jurídica do conteúdo.",
      },
      {
        title: "Entrega e acompanhamento",
        text: "Publicamos, medimos consultas e cliques e ajustamos a rota conforme os dados.",
      },
    ],
    evidencia:
      "O trabalho de conteúdo e posicionamento orgânico faz parte dos projetos da Drastikos e é a base do blog jurídico publicado no site.",
    avaliar: [
      "Consultas que levam ao site e as páginas de entrada",
      "Impressões, cliques e posição média no Search Console",
      "Páginas indexadas e quantas ficam de fora",
      "Contatos iniciados a partir de páginas de conteúdo",
    ],
    limitacoes: [
      "SEO não promete posição: quem garante primeira posição está inventando.",
      "Os resultados aparecem ao longo dos meses, não nas primeiras semanas.",
      "Conteúdo jurídico exige revisão do advogado responsável antes de publicar.",
    ],
    faq: [
      {
        q: "SEO ou tráfego pago para escritório de advocacia?",
        a: "Não é uma escolha exclusiva. O anúncio traz demanda mais rápida; o orgânico constrói presença que continua rendendo. A ordem depende do momento e do orçamento do escritório.",
      },
      {
        q: "Quanto tempo até o SEO aparecer?",
        a: "Depende da base atual e da concorrência do termo. Por isso trabalhamos com leitura de consultas e impressões, e não com previsão de posição.",
      },
      {
        q: "Posso publicar conteúdo sobre casos que ganhei?",
        a: "A publicidade da advocacia tem limites próprios. O conteúdo é construído para informar e demonstrar especialidade, com a revisão do advogado responsável sobre o que pode ser divulgado.",
      },
    ],
    related: [
      "/marketing-juridico",
      "/sites-para-advogados",
      "/google-ads-para-advogados",
    ],
  },
  {
    slug: "/branding-juridico",
    eyebrow: "Identidade",
    h1: "Branding jurídico: a identidade que sustenta a reputação do escritório",
    metaTitle: "Branding Jurídico: Identidade Visual para Advocacia | Drastikos",
    metaDescription:
      "Identidade visual e posicionamento para escritórios de advocacia: marca consistente em site, redes e materiais, alinhada à reputação da banca.",
    keyword: "branding jurídico",
    intro:
      "Branding jurídico é o trabalho de tornar o escritório reconhecível e coerente em todos os pontos de contato: nome, marca, cores, tipografia, tom de comunicação e a forma como site, redes e materiais se apresentam.\n\nEm advocacia, isso pesa mais do que em outros setores: o cliente está confiando uma questão sensível a pessoas cuja reputação ele precisa reconhecer. Uma identidade consistente comunica padrão profissional antes de qualquer conversa — e evita o desgaste de cada canal parecer um escritório diferente.",
    paraQuem: [
      "Bancas que cresceram e têm comunicação fragmentada entre canais.",
      "Sócios que vão lançar uma nova especialidade ou marca.",
      "Escritórios com marca datada, que não representa o momento atual.",
      "Profissionais que estão saindo de um grande escritório e abrindo banca própria.",
    ],
    problemas: [
      "Cada canal comunica de um jeito: o escritório parece menor do que é.",
      "Material produzido sem padrão: cores, fontes e formatos diferentes.",
      "A marca não representa a especialidade nem o público que se quer atrair.",
      "Reposicionamento sem continuidade: muda a marca, a estratégia não muda.",
    ],
    beneficios: [
      "Reconhecimento imediato em todos os canais",
      "Identidade consistente com a reputação da banca",
      "Comunicação alinhada ao posicionamento profissional",
      "Padrão visual aplicado em site, redes e materiais",
      "Diferenciação sustentável no mercado jurídico",
    ],
    entregaveis: [
      "Definição de posicionamento e território de marca",
      "Identidade visual: logotipo, paleta e tipografia",
      "Padrões de aplicação para site, redes e materiais",
      "Diretrizes de tom de comunicação",
      "Arquivos organizados para uso do time e de fornecedores",
    ],
    metodologia: [
      {
        title: "Diagnóstico",
        text: "Ouvimos sócios e time sobre como o escritório é percebido hoje e como quer ser percebido.",
      },
      {
        title: "Proposta",
        text: "Definimos o alcance do trabalho de marca: reposicionamento, nova identidade ou apenas padrões de aplicação.",
      },
      {
        title: "Alinhamento",
        text: "Apresentamos caminhos de identidade e ajustamos com o escritório até chegar à versão aprovada.",
      },
      {
        title: "Entrega e acompanhamento",
        text: "Entregamos os arquivos e as diretrizes, e acompanhamos a aplicação nos canais.",
      },
    ],
    evidencia:
      "O trabalho de identidade visual e posicionamento faz parte dos projetos da Drastikos com escritórios e profissionais do direito.",
    avaliar: [
      "Consistência visual entre site, redes, apresentação e materiais",
      "Reconhecimento da marca pelo público que se quer atrair",
      "Clareza da especialidade comunicada pela marca",
      "Facilidade do time em aplicar os padrões no dia a dia",
    ],
    limitacoes: [
      "Identidade não gera demanda sozinha: precisa de canais e conteúdo.",
      "Não prometemos reconhecimento imediato nem preferência de mercado.",
      "A decisão final sobre o uso da marca é do escritório, incluindo critérios éticos.",
    ],
    faq: [
      {
        q: "Branding é só criar um logotipo?",
        a: "Não. O logotipo é uma parte. O trabalho inclui posicionamento, território de marca, padrões de aplicação e tom de comunicação.",
      },
      {
        q: "Preciso trocar minha marca?",
        a: "Nem sempre. Muitas vezes o problema não é a marca, e sim a falta de padrão entre os canais. O diagnóstico mostra se o caso é de ajuste ou de reposicionamento.",
      },
      {
        q: "A identidade vale para todos os canais?",
        a: "Vale e precisa funcionar em todos: site, redes sociais, apresentações, materiais impressos e comunicações internas.",
      },
    ],
    related: [
      "/marketing-juridico",
      "/sites-para-advogados",
      "/seo-para-advogados",
    ],
  },
  {
    slug: "/automacao-juridica",
    eyebrow: "Operação",
    h1: "Automação jurídica: atendimento e processos que não deixam contato parado",
    metaTitle: "Automação para Escritórios de Advocacia | Drastikos",
    metaDescription:
      "Automação de atendimento e processos para escritórios de advocacia: organização de contatos, respostas mais rápidas, CRM e indicadores de operação.",
    keyword: "automação para escritórios de advocacia",
    intro:
      "De nada adianta atrair atenção se o contato esfria enquanto ninguém responde. Automação jurídica é a organização do caminho entre a pessoa que procurou o escritório e a conversa que pode virar atendimento: registro do contato, resposta inicial rápida, distribuição para a pessoa certa e histórico acompanhável.\n\nO trabalho reúne automação de atendimento, CRM e processos, uso de inteligência artificial quando ela ajuda de fato, integração entre sistemas e acompanhamento de indicadores. A adoção de tecnologia é feita com critério de segurança e sigilo profissional.",
    paraQuem: [
      "Escritórios que recebem contatos por WhatsApp, site e redes sem registro unificado.",
      "Times em que a resposta depende de uma pessoa específica.",
      "Bancas que querem saber de onde veio cada atendimento.",
      "Sócios que precisam de indicadores comerciais sem planilha manual.",
    ],
    problemas: [
      "Contatos dispersos entre WhatsApp, e-mail e redes, sem histórico.",
      "Resposta que demora e perde a oportunidade da conversa.",
      "Ninguém sabe quantos contatos chegaram nem o que aconteceu com eles.",
      "Tarefas repetitivas consumindo o tempo do time administrativo.",
    ],
    beneficios: [
      "Resposta mais rápida a quem procura o escritório",
      "Organização de informações e redução de tarefas repetitivas",
      "Menos falhas operacionais e contatos perdidos",
      "Integração entre sistemas e equipes",
      "Acompanhamento de oportunidades com indicadores",
    ],
    entregaveis: [
      "Mapeamento do fluxo de atendimento atual",
      "Estrutura de registro e roteamento de contatos",
      "Respostas e automações de primeira resposta",
      "Integração entre canais, site e CRM",
      "Painel de indicadores comerciais e operacionais",
    ],
    metodologia: [
      {
        title: "Diagnóstico",
        text: "Mapeamos como um contato chega hoje, quem responde, quanto tempo leva e onde se perde.",
      },
      {
        title: "Proposta",
        text: "Definimos o escopo de automação, os sistemas envolvidos e o que fica de fora por questão de sigilo.",
      },
      {
        title: "Alinhamento",
        text: "Configuramos fluxos, permissões e responsáveis junto com o time do escritório.",
      },
      {
        title: "Entrega e acompanhamento",
        text: "Acompanhamos os indicadores de atendimento e ajustamos os fluxos conforme o uso real.",
      },
    ],
    evidencia:
      "Automação de atendimento e organização de processos aparecem em projetos da Drastikos com escritórios que já investem em captação.",
    avaliar: [
      "Tempo médio até a primeira resposta",
      "Contatos registrados e o que aconteceu com cada um",
      "Tarefas administrativas eliminadas ou reduzidas",
      "Conversão de contato em atendimento agendado",
    ],
    limitacoes: [
      "Automação não substitui o julgamento profissional: ela organiza o caminho.",
      "Dados de clientes seguem sigilo profissional e as exigências da LGPD.",
      "Não prometemos redução de custo ou aumento de atendimento sem medir o processo atual.",
    ],
    faq: [
      {
        q: "Automação de atendimento é segura para um escritório de advocacia?",
        a: "Pode ser, desde que o escopo respeite sigilo profissional e tratamento de dados. Por isso o primeiro passo é mapear o fluxo e definir o que pode ser automatizado e o que exige pessoa.",
      },
      {
        q: "Preciso comprar um CRM?",
        a: "Depende do que você já usa. Há casos em que o escritório tem ferramentas suficientes e falta configuração; outros pedem uma estrutura nova.",
      },
      {
        q: "Isso serve para escritórios pequenos?",
        a: "Sim. Em estruturas enxutas o ganho costuma aparecer rápido, porque a resposta inicial e o registro do contato dependem de poucos processos.",
      },
    ],
    related: [
      "/marketing-juridico",
      "/google-ads-para-advogados",
      "/sites-para-advogados",
    ],
  },
];

export const findServicePage = (slug: string) =>
  servicePages.find((p) => p.slug === slug);
