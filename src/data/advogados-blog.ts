import primeirosClientesImg from "@/assets/advogados/blog/primeiros-clientes.jpg";
import altoTicketImg from "@/assets/advogados/blog/alto-ticket.jpg";
import softwareJuridicoImg from "@/assets/advogados/blog/software-juridico.jpg";

export type BlogSection =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  image: string;
  content: BlogSection[];
}

export const advogadosPosts: BlogPost[] = [
  {
    slug: "como-conseguir-primeiros-clientes-advocacia",
    title: "Como Conseguir os Primeiros Clientes na Advocacia",
    h1: "Como Conseguir os Primeiros Clientes na Advocacia: Um Guia Estratégico para o Advogado Iniciante",
    metaTitle: "Como Conseguir os Primeiros Clientes na Advocacia | Drastikos",
    metaDescription:
      "Descubra estratégias éticas e eficazes para captar seus primeiros clientes na advocacia, com dicas de marketing jurídico e posicionamento digital.",
    summary:
      "Quatro pilares estratégicos para transformar conhecimento técnico em uma carteira de clientes sólida — dentro do Provimento 205/2021 da OAB.",
    image: primeirosClientesImg,
    content: [
      { type: "p", text: "Iniciar a carreira jurídica é, sem dúvida, um dos momentos mais desafiadores da vida de um advogado. Após anos de dedicação aos estudos e à aprovação no Exame de Ordem, surge a pergunta que verdadeiramente define o sucesso profissional: como transformar conhecimento técnico em uma carteira de clientes sólida e recorrente?" },
      { type: "p", text: "Ao contrário do que muitos colegas acreditam, esperar passivamente por indicações de amigos e familiares não é uma estratégia sustentável de crescimento. O mercado jurídico brasileiro é competitivo, e os profissionais que conquistam os primeiros honorários com mais consistência são aqueles que adotam uma postura ativa e estratégica de prospecção — sempre dentro dos limites éticos estabelecidos pela OAB." },
      { type: "p", text: "A seguir, apresentamos quatro pilares fundamentais para estruturar essa jornada com segurança e profissionalismo." },
      { type: "h2", text: "1. Marketing de Conteúdo com Propósito" },
      { type: "p", text: "O cliente que busca um advogado, na maioria das vezes, não sabe exatamente que precisa de um. Ele busca a solução para um problema concreto: \"como reduzir o valor de uma pensão alimentícia\", \"como solicitar a revisão do FGTS\" ou \"o que fazer diante de uma negativação indevida\". Produzir conteúdo educativo e acessível é a forma mais eficaz de posicionar seu escritório como referência antes mesmo do primeiro contato." },
      { type: "h2", text: "2. Presença Ativa no Google" },
      { type: "p", text: "O Google é, hoje, o principal ambiente de busca ativa por serviços jurídicos. Diferentemente das redes sociais, onde o usuário é impactado passivamente, no Google ele já está em busca de uma solução. Investir em uma presença qualificada — seja por meio de conteúdo orgânico bem estruturado, seja por campanhas de Google Ads devidamente adequadas às normas de publicidade da advocacia — é determinante para captar esse público no momento exato da decisão." },
      { type: "h2", text: "3. Google Meu Negócio: A Vitrine Local" },
      { type: "p", text: "Para escritórios que atendem clientes de forma presencial, configurar corretamente o perfil no Google Meu Negócio é indispensável. O fator proximidade costuma ser decisivo na escolha do profissional, especialmente em áreas como Direito de Família, Trabalhista e Previdenciário, nas quais o atendimento presencial ainda gera maior confiança." },
      { type: "h2", text: "4. Networking Estratégico e Complementar" },
      { type: "p", text: "Por fim, mapear parceiros que atuam em áreas complementares — e não concorrentes — amplia consideravelmente as possibilidades de indicação qualificada. Contadores costumam ser excelentes parceiros para tributaristas; corretores de imóveis, para especialistas em Direito Imobiliário; e profissionais de RH, para advogados trabalhistas." },
      { type: "h2", text: "Da Teoria à Prática: O Papel de uma Estratégia Profissional" },
      { type: "p", text: "O mercado jurídico está, de fato, saturado de profissionais tecnicamente competentes, mas ainda carece de especialistas que saibam comunicar seu valor de forma clara e ética. A diferença entre um escritório que depende da sorte das indicações e um escritório com previsibilidade de novos contratos mensais está, quase sempre, na qualidade da estratégia de posicionamento adotada." },
      { type: "p", text: "É justamente nesse ponto que a Drastikos atua: transformando conhecimento jurídico em autoridade digital, com estratégias de marketing desenvolvidas especificamente para o universo da advocacia, respeitando integralmente as normas do Provimento 205/2021 da OAB." },
      { type: "p", text: "Quer conhecer, na prática, o caminho para conquistar seus primeiros contratos particulares? Preparamos um guia gratuito e completo com o passo a passo para estruturar sua estratégia de captação de clientes de forma ética e profissional." },
    ],
  },
  {
    slug: "como-atrair-clientes-alto-ticket-advocacia",
    title: "Como Atrair Clientes de Alto Ticket na Advocacia Particular",
    h1: "Como Atrair Clientes de Alto Ticket na Advocacia Particular",
    metaTitle: "Como Atrair Clientes de Alto Ticket na Advocacia | Drastikos",
    metaDescription:
      "Aprenda a se posicionar como especialista e atrair clientes particulares de alto padrão dispostos a pagar honorários compatíveis com sua expertise.",
    summary:
      "Três pilares para deixar de ser visto como commodity e passar a atrair o cliente particular de alto poder aquisitivo — com ética e autoridade.",
    image: altoTicketImg,
    content: [
      { type: "p", text: "Um dos principais desafios enfrentados por escritórios de advocacia consolidados não é a falta de conhecimento técnico, mas sim a dificuldade em atrair clientes dispostos a remunerar adequadamente esse conhecimento. Muitos advogados excelentes permanecem presos a um volume elevado de atendimentos com honorários reduzidos, quando poderiam concentrar seus esforços em um número menor de casos, porém com maior rentabilidade e qualidade de vida." },
      { type: "p", text: "Atrair o cliente particular de alto poder aquisitivo exige uma mudança de mentalidade e de posicionamento. A seguir, apresentamos os três pilares essenciais para essa transição." },
      { type: "h2", text: "1. Especialização Extrema: O Nicho do Nicho" },
      { type: "p", text: "O advogado generalista — aquele que atua \"de tudo um pouco\" — é frequentemente percebido pelo mercado como uma commodity, facilmente substituível e comparável apenas pelo preço. Por outro lado, o especialista em um problema complexo e específico é reconhecido como uma autoridade rara e, consequentemente, valorizado de forma proporcional. Definir um nicho de atuação bem delimitado é o primeiro passo para se diferenciar da concorrência." },
      { type: "h2", text: "2. Autoridade Visual e Narrativa Consistente" },
      { type: "p", text: "A comunicação do escritório — seja no site, seja nas redes sociais — deve refletir o nível de rigor técnico e a seriedade que o público de alto padrão espera encontrar. Trata-se de um tipo de autoridade silenciosa, construída por meio de competência demonstrada, clareza na comunicação e sobriedade visual, sempre em conformidade com o Código de Ética da OAB." },
      { type: "h2", text: "3. Experiência de Atendimento Diferenciada" },
      { type: "p", text: "O cliente de alto ticket não está adquirindo apenas um serviço jurídico; ele busca, sobretudo, tempo, conveniência e acesso facilitado. Cada etapa do relacionamento — desde o primeiro contato até o agendamento da consulta — deve transmitir organização, exclusividade e cuidado. Pequenos detalhes no processo de atendimento costumam ser determinantes na decisão de contratação." },
      { type: "h2", text: "O Verdadeiro Diferencial Está na Estratégia" },
      { type: "p", text: "É importante destacar: o segredo para o crescimento sustentável de um escritório não está em trabalhar mais horas, mas sim em ser remunerado de forma justa por cada hora efetivamente dedicada. Enquanto o advogado se dedica à excelência técnica, cabe à estratégia de marketing construir a narrativa de autoridade que justifica honorários mais elevados e atrai um público que não questiona o valor cobrado." },
      { type: "p", text: "A Drastikos atua exatamente nesse ponto, desenvolvendo estratégias de posicionamento digital e branding jurídico que aproximam o escritório do público que realmente valoriza especialização e resultado." },
      { type: "p", text: "Deseja transitar para um atendimento 100% particular, com honorários compatíveis com sua expertise? Preparamos um guia gratuito com estratégias práticas para elevar o posicionamento do seu escritório e atrair clientes de alto ticket de forma ética e consistente." },
    ],
  },
  {
    slug: "software-juridico-automacao-prazos-intimacoes",
    title: "Software Jurídico com Automação de Prazos e Intimações",
    h1: "Software Jurídico com Automação de Prazos e Intimações: Segurança e Eficiência para o Seu Escritório",
    metaTitle: "Software Jurídico com Automação de Prazos | Drastikos",
    metaDescription:
      "Entenda como a automação de prazos e intimações protege seu escritório de erros processuais e libera tempo para o crescimento do seu negócio.",
    summary:
      "Os quatro estágios de uma automação jurídica robusta — da captura de publicações à auditoria de protocolo — e por que ela é hoje uma necessidade estrutural.",
    image: softwareJuridicoImg,
    content: [
      { type: "p", text: "A gestão de prazos processuais é, historicamente, uma das principais fontes de risco na advocacia. Um único equívoco na contagem de um prazo pode comprometer meses — ou até anos — de trabalho dedicado a uma causa, além de gerar consequências éticas e financeiras significativas para o profissional. Diante desse cenário, a automação deixou de ser um diferencial e passou a ser uma necessidade estrutural para escritórios de todos os portes." },
      { type: "p", text: "A seguir, explicamos os quatro estágios que uma solução de automação verdadeiramente robusta deve contemplar." },
      { type: "h2", text: "1. Captura de Publicações" },
      { type: "p", text: "O sistema deve realizar a varredura completa dos Diários de Justiça e dos Tribunais Superiores, identificando automaticamente publicações vinculadas ao nome do advogado ou ao seu número de inscrição na OAB, eliminando a necessidade de conferência manual diária." },
      { type: "h2", text: "2. Cálculo Automático de Prazos" },
      { type: "p", text: "É fundamental que o software identifique corretamente se o prazo deve ser contado em dias úteis ou corridos, conforme determina o Código de Processo Civil, considerando ainda feriados nacionais, estaduais e municipais específicos de cada comarca." },
      { type: "h2", text: "3. Distribuição Organizada de Tarefas" },
      { type: "p", text: "Assim que uma intimação é recebida, o sistema deve gerar automaticamente uma tarefa vinculada ao advogado responsável, assegurando que nenhuma demanda fique sem atribuição clara dentro da equipe." },
      { type: "h2", text: "4. Confirmação e Auditoria de Protocolo" },
      { type: "p", text: "Por fim, uma boa integração permite anexar o comprovante de peticionamento diretamente à movimentação processual correspondente, fechando o ciclo de segurança e possibilitando auditorias internas sempre que necessário." },
      { type: "h2", text: "Tecnologia Como Base — Não Como Destino" },
      { type: "p", text: "É importante reconhecer que resolver questões operacionais, embora necessário, não deve ser o foco central da atuação de um escritório de advocacia. A tecnologia deve funcionar como uma base de segurança que permite ao advogado direcionar sua energia para o que realmente gera crescimento: a captação de novos casos e o fortalecimento da marca do escritório perante o mercado." },
      { type: "p", text: "De nada adianta uma operação tecnologicamente impecável se a agenda de novos contratos permanece vazia. É nesse ponto que a estratégia de marketing jurídico se torna complementar à automação: enquanto o software cuida do relógio processual, a Drastikos cuida do motor de crescimento do escritório, atraindo os casos que justificam o investimento em tecnologia." },
      { type: "p", text: "Sua operação está protegida, mas sua agenda de novos clientes ainda não acompanha esse nível de eficiência? Preparamos um guia gratuito com orientações práticas para unir tecnologia e estratégia de marketing, elevando a performance do seu escritório de ponta a ponta." },
    ],
  },
];

export const getPostBySlug = (slug: string) =>
  advogadosPosts.find((p) => p.slug === slug);
