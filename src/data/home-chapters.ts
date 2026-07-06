export type ServiceChapter = {
  id: string;
  chapter: string; // "01" etc
  eyebrow: string;
  title: string; // serif headline
  problem: string;
  impact: string;
  solution: string;
  result: string;
};

export const services: ServiceChapter[] = [
  {
    id: "estrategia",
    chapter: "01",
    eyebrow: "Estratégia",
    title: "Antes de crescer, é preciso saber para onde.",
    problem: "A maioria das empresas investe em marketing sem uma tese. Testa canais, muda de agência, troca de rumo. E confunde movimento com direção.",
    impact: "Sem estratégia, cada real gasto ensina pouco. Cada campanha começa do zero. E o crescimento vira sorte disfarçada de esforço.",
    solution: "Construímos a tese estratégica que orienta cada decisão: posicionamento, público, oferta, canais, métricas. Um mapa antes da viagem.",
    result: "Decisões mais rápidas. Investimento com propósito. Uma marca que sabe por que existe — e para quem.",
  },
  {
    id: "branding",
    chapter: "02",
    eyebrow: "Branding",
    title: "Marcas que ninguém escolhe pelo preço.",
    problem: "Quando sua marca não comunica valor, o cliente compara você por planilha. E o critério passa a ser sempre o mesmo: quanto custa.",
    impact: "Descontos viram rotina. Margem some. A empresa cresce em faturamento e encolhe em relevância.",
    solution: "Desenhamos identidade, verbal e visual, para posicionar sua marca acima da média — antes mesmo do primeiro contato comercial.",
    result: "Clientes que chegam decididos. Preço deixa de ser objeção. Sua marca vira patrimônio.",
  },
  {
    id: "website",
    chapter: "03",
    eyebrow: "Website",
    title: "Seu site é sua vitrine — ou seu limite.",
    problem: "Um site amador transmite uma empresa amadora. Mesmo que por trás exista um trabalho impecável, é a percepção que decide.",
    impact: "Cada visitante que sai sem entender o que você faz é um cliente que nunca vai voltar. E o Google entende isso antes de você.",
    solution: "Construímos websites e landing pages editoriais, rápidos, semânticos, otimizados para SEO e desenhados para converter.",
    result: "Um ativo digital que trabalha 24 horas por dia. Credibilidade, autoridade e vendas em uma única página.",
  },
  {
    id: "seo",
    chapter: "04",
    eyebrow: "SEO",
    title: "Ser invisível no Google tem custo.",
    problem: "Enquanto seus concorrentes aparecem, você paga por cada clique. Enquanto eles constroem tráfego perpétuo, você aluga atenção.",
    impact: "Um mês sem SEO é um mês em que sua marca desaparece de todas as buscas relevantes do seu mercado.",
    solution: "Estratégia técnica e editorial de SEO: arquitetura, conteúdo, autoridade e performance — trabalhando em conjunto.",
    result: "Tráfego qualificado que não depende de anúncio. Um canal que capitaliza no tempo, em vez de derreter.",
  },
  {
    id: "ads",
    chapter: "05",
    eyebrow: "Google Ads · Meta Ads",
    title: "Depender de indicação é depender de sorte.",
    problem: "Enquanto o telefone toca, tudo bem. Quando para, a empresa inteira para junto. Crescimento sério não pode depender do acaso.",
    impact: "Sem tráfego pago estruturado, você entrega o crescimento da sua empresa nas mãos de terceiros — clientes, algoritmos, humor de mercado.",
    solution: "Planejamento, criação, segmentação, monitoramento e otimização contínua de campanhas em Google e Meta.",
    result: "Um fluxo previsível de oportunidades. Menos desperdício. Mais margem. Menos ansiedade.",
  },
  {
    id: "social",
    chapter: "06",
    eyebrow: "Social Media",
    title: "Presença sem estratégia é ruído.",
    problem: "Postar por postar não constrói autoridade. Constrói cansaço. E o público percebe a diferença entre marca ativa e marca desesperada.",
    impact: "A cada semana sem uma comunicação intencional, você perde relevância para quem entendeu que redes sociais são território de disputa.",
    solution: "Conteúdo estratégico, artes editoriais e narrativa alinhada ao posicionamento — para transformar seguidores em consideração de compra.",
    result: "Uma marca lembrada. Uma audiência engajada. E uma rede que gera reunião comercial, não apenas curtida.",
  },
  {
    id: "automacao",
    chapter: "07",
    eyebrow: "Automação",
    title: "Tempo perdido é margem perdida.",
    problem: "Times inteiros gastam horas por dia em tarefas repetitivas. Follow-up, agendamento, atendimento, relatório. Trabalho que não escala.",
    impact: "Cada processo manual é um teto invisível. A empresa cresce até onde a equipe consegue segurar — e para ali.",
    solution: "Automatizamos fluxos comerciais, de atendimento e operação, integrando CRM, WhatsApp, e-mail e IA de forma discreta.",
    result: "Escala sem inchar time. Atendimento mais rápido. E gestores livres para decidir, em vez de operar.",
  },
  {
    id: "analytics",
    chapter: "08",
    eyebrow: "Analytics",
    title: "Decisão no escuro custa caro.",
    problem: "Sem dados, tudo vira opinião. E, quando todos opinam sem números, ganha quem grita mais alto — raramente é quem tem razão.",
    impact: "Sem visibilidade real, o gestor investe onde acha, não onde converte. E o custo desse achismo é acumulativo.",
    solution: "Implementação de tracking, dashboards e relatórios estratégicos que transformam dado bruto em decisão de negócio.",
    result: "Clareza sobre o que funciona. Corte cirúrgico do que não funciona. E uma empresa que aprende mais rápido que o mercado.",
  },
  {
    id: "consultoria",
    chapter: "09",
    eyebrow: "Consultoria",
    title: "Nem toda empresa precisa de mais marketing.",
    problem: "Muitas vezes o problema não é anúncio. É oferta, precificação, funil ou operação. Investir em mídia sobre uma base frágil só acelera a queda.",
    impact: "Escalar o que não converte é caro. E frustrante. E, no fim, corrói a confiança do time em qualquer investimento futuro.",
    solution: "Consultoria estratégica ponta a ponta: diagnóstico, priorização e roadmap. Antes de mais tráfego, mais tese.",
    result: "Um plano executável. Uma direção clara. E crescimento sustentado, em vez de crescimento performático.",
  },
];

export const process = [
  { step: "I", title: "Imersão", body: "Mergulhamos no seu negócio, seu mercado e seus números antes de qualquer proposta." },
  { step: "II", title: "Tese", body: "Construímos o posicionamento, a oferta e a estratégia que vão orientar cada decisão." },
  { step: "III", title: "Construção", body: "Marca, site, funis, campanhas e conteúdo — executados com padrão editorial." },
  { step: "IV", title: "Operação", body: "Rodamos a máquina com rituais semanais, relatórios claros e otimização contínua." },
  { step: "V", title: "Escala", body: "Quando o modelo prova, ampliamos investimento com previsibilidade — não com fé." },
];

export const faq = [
  {
    q: "Quanto tempo até ver resultado?",
    a: "As primeiras oportunidades aparecem entre 15 e 45 dias, dependendo do canal e da maturidade da operação. Resultados estruturais — autoridade, SEO, previsibilidade — se consolidam entre 3 e 6 meses.",
  },
  {
    q: "Vocês trabalham com fidelidade?",
    a: "Não engessamos o cliente com contratos longos. Nosso compromisso é entregar resultado no primeiro trimestre — e continuar merecendo o próximo.",
  },
  {
    q: "Como é o time que atende?",
    a: "Cada projeto tem um núcleo dedicado: estrategista, gestor de tráfego, designer, copywriter e analista. Sem terceirização escondida.",
  },
  {
    q: "Vocês atendem qualquer segmento?",
    a: "Temos verticais fortes em saúde, direito, arquitetura, estética e serviços de alto valor. Fora dessas verticais, avaliamos caso a caso.",
  },
  {
    q: "Qual o investimento mínimo?",
    a: "Trabalhamos com projetos a partir de investimentos que fazem sentido para o retorno esperado. Conversamos com transparência já na primeira reunião.",
  },
];
